-- Preserve the Year 1 amount on each contract line; a different renewal
-- amount is needed only for a recurring discount that expires.
-- Some TEST schemas already have this nullable column.
ALTER TABLE public.contract_lines ADD COLUMN IF NOT EXISTS renewal_amount numeric;

CREATE OR REPLACE FUNCTION private.sync_contract_line_renewal_amount()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $function$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF NEW.source_item_id IS NOT DISTINCT FROM OLD.source_item_id
      AND NEW.source IS NOT DISTINCT FROM OLD.source
      AND NEW.contract_id IS NOT DISTINCT FROM OLD.contract_id
      AND NEW.billing_frequency IS NOT DISTINCT FROM OLD.billing_frequency
      AND NEW.amount IS NOT DISTINCT FROM OLD.amount THEN
      NEW.renewal_amount := OLD.renewal_amount;
      RETURN NEW;
    END IF;
  END IF;

  NEW.renewal_amount := NULL;
  IF NEW.source NOT IN ('proposal', 'renewal') OR NEW.source_item_id IS NULL
    OR lower(coalesce(NEW.billing_frequency, '')) NOT IN ('annual', 'yearly') THEN
    RETURN NEW;
  END IF;

  SELECT pi.gross_total INTO NEW.renewal_amount
  FROM public.proposal_items pi
  JOIN public.proposals p ON p.id = pi.proposal_id
  JOIN public.contracts ct ON ct.id = NEW.contract_id
  WHERE pi.id = NEW.source_item_id
    AND ((p.source_type = 'deal' AND p.product_family = 'Business' AND ct.source_proposal_id = p.id)
      OR (p.source_type = 'renewal' AND p.renewal_id IS NOT NULL AND EXISTS (
        SELECT 1 FROM public.renewals r WHERE r.id = p.renewal_id AND r.contract_id = ct.id
      )))
    AND pi.is_recurring AND pi.apply_discount_to_renewal IS FALSE
    AND pi.net_total = NEW.amount AND pi.gross_total > pi.net_total;
  RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION private.sync_contract_line_renewal_amount() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER trg_contract_lines_renewal_amount
BEFORE INSERT OR UPDATE OF source_item_id, source, contract_id, billing_frequency, amount, renewal_amount
ON public.contract_lines
FOR EACH ROW EXECUTE FUNCTION private.sync_contract_line_renewal_amount();

CREATE OR REPLACE FUNCTION public.award_deal_proposal(_deal_id uuid, _proposal_id uuid, _existing_client_id uuid, _license jsonb, _contract_lines jsonb, _start_date date DEFAULT CURRENT_DATE, _notice_days integer DEFAULT 90)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  d public.deals%ROWTYPE;
  p public.proposals%ROWTYPE;
  c public.clients%ROWTYPE;
  l public.licenses%ROWTYPE;
  ct public.contracts%ROWTYPE;
  r public.renewals%ROWTYPE;
  _other uuid;
  _partner uuid;
  _end_date date;
  _initial numeric;
  _recurring numeric;
  _line_sum numeric := 0;
  _line jsonb;
  _module text;
  _mode text;
  _family text;
  _license_type text;
  _license_model text;
  _hosting text;
  _bo integer;
  _web integer;
  _included_bo integer;
  _included_web integer;
  _additional_bo integer;
  _additional_web integer;
  _keepit boolean;
  _sat_active boolean;
  _stored_recurring numeric;
  _source_item_id uuid;
  _item_code text;
  _line_type text;
  _frequency text;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.has_module_access('clients', 'edit')
     OR NOT public.can_manage_deal(_deal_id) THEN
    RAISE EXCEPTION 'AWARD_NOT_AUTHORIZED' USING ERRCODE = '42501';
  END IF;
  SELECT * INTO d FROM public.deals WHERE id = _deal_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'DEAL_NOT_FOUND'; END IF;
  SELECT * INTO p FROM public.proposals WHERE id = _proposal_id FOR UPDATE;
  IF NOT FOUND OR p.source_type <> 'deal' OR p.deal_id IS DISTINCT FROM d.id THEN
    RAISE EXCEPTION 'PROPOSAL_NOT_FROM_DEAL';
  END IF;
  IF p.status NOT IN ('Ready', 'Sent', 'Accepted', 'Won') THEN
    RAISE EXCEPTION 'PROPOSAL_NOT_ELIGIBLE: mark the awarded proposal Ready before conversion';
  END IF;
  IF d.stage = 'Lost' THEN RAISE EXCEPTION 'DEAL_IS_LOST'; END IF;
  SELECT id INTO _other FROM public.proposals
   WHERE deal_id = d.id AND status = 'Won' AND id <> p.id LIMIT 1;
  IF _other IS NOT NULL THEN RAISE EXCEPTION 'ANOTHER_PROPOSAL_ALREADY_AWARDED'; END IF;
  SELECT * INTO l FROM public.licenses
   WHERE is_draft = false
     AND (deal_id = d.id OR source_proposal_id IN
       (SELECT id FROM public.proposals WHERE deal_id = d.id))
   ORDER BY created_at LIMIT 1 FOR UPDATE;
  IF FOUND THEN
    IF l.source_proposal_id = p.id AND l.contract_id IS NOT NULL AND d.stage = 'Won' THEN
      SELECT * INTO ct FROM public.contracts WHERE id = l.contract_id;
      SELECT * INTO r FROM public.renewals WHERE license_id = l.id AND contract_id = ct.id
        ORDER BY created_at LIMIT 1;
      RETURN jsonb_build_object('already_awarded', true, 'client_id', l.client_id,
        'license_id', l.id, 'contract_id', ct.id, 'renewal_id', r.id);
    END IF;
    RAISE EXCEPTION 'DEAL_ALREADY_OPERATIONALIZED';
  END IF;
  IF d.partner_id IS NOT NULL THEN
    IF d.partner_id !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN
      RAISE EXCEPTION 'DEAL_PARTNER_UNRESOLVED';
    END IF;
    _partner := d.partner_id::uuid;
  END IF;
  IF d.client_id IS NOT NULL AND _existing_client_id IS DISTINCT FROM d.client_id THEN
    RAISE EXCEPTION 'DEAL_CLIENT_MISMATCH';
  END IF;
  IF _existing_client_id IS NOT NULL THEN
    SELECT * INTO c FROM public.clients WHERE id = _existing_client_id FOR UPDATE;
    IF NOT FOUND OR NOT public.can_manage_client(c.id)
       OR c.partner_uuid IS DISTINCT FROM _partner THEN
      RAISE EXCEPTION 'CLIENT_NOT_IN_DEAL_SCOPE' USING ERRCODE = '42501';
    END IF;
  ELSE
    IF d.client_id IS NOT NULL THEN RAISE EXCEPTION 'DEAL_CLIENT_REQUIRED'; END IF;
    INSERT INTO public.clients (client_code, commercial_name, short_name, country,
      partner_uuid, source_deal_id, source_proposal_id, status)
    VALUES (
      upper(left(coalesce(d.country, 'XX'), 2)) || '-' ||
        upper(left(regexp_replace(d.company_name, '[^A-Za-z0-9]', '', 'g'), 3)) || '-' ||
        upper(left(replace(gen_random_uuid()::text, '-', ''), 8)),
      d.company_name, left(d.company_name, 32), d.country, _partner, d.id, p.id, 'Active'
    ) RETURNING * INTO c;
  END IF;
  _family := _license->>'product_family';
  _mode := _license->>'proposal_mode';
  _license_type := _license->>'license_type';
  _license_model := _license->>'license_model';
  _hosting := _license->>'hosting';
  _initial := (_license->>'initial_contract_value')::numeric;
  _recurring := (_license->>'recurring_contract_value')::numeric;
  IF _family IS DISTINCT FROM p.product_family OR _initial IS NULL OR _initial <= 0
     OR _recurring IS NULL OR _recurring < 0 OR _license_type IS NULL
     OR _license_model NOT IN ('SaaS', 'Perpetual')
     OR _hosting NOT IN ('SaaS', 'On-Premise') THEN
    RAISE EXCEPTION 'INVALID_AWARDED_LICENSE';
  END IF;
  IF p.proposal_mode = 'compare_keepit_useit' THEN
    IF _mode NOT IN ('KeepIT', 'UseIT') THEN RAISE EXCEPTION 'AWARDED_MODE_REQUIRED'; END IF;
  ELSIF abs(_initial - coalesce(p.total_year_1, 0)) > 0.01
     OR abs(_recurring - coalesce(p.total_recurring, 0)) > 0.01 THEN
    RAISE EXCEPTION 'AWARDED_VALUE_DIFFERS_FROM_PROPOSAL';
  END IF;
  IF _family = 'Business' AND (
      _mode IS NULL OR _mode NOT IN ('KeepIT', 'UseIT')
      OR (p.proposal_mode = 'keepit_only' AND _mode <> 'KeepIT')
      OR (p.proposal_mode = 'useit_only' AND _mode <> 'UseIT')
      OR _license_type <> 'Business ' || _mode
      OR _license_model IS DISTINCT FROM CASE WHEN _mode = 'KeepIT' THEN 'Perpetual' ELSE 'SaaS' END
  ) THEN
    RAISE EXCEPTION 'INVALID_BUSINESS_AWARD';
  END IF;
  IF _start_date IS NULL OR _notice_days NOT BETWEEN 0 AND 365 THEN
    RAISE EXCEPTION 'INVALID_CONTRACT_PERIOD';
  END IF;
  _end_date := (_start_date + interval '1 year')::date;
  IF jsonb_typeof(_contract_lines) IS DISTINCT FROM 'array'
     OR jsonb_array_length(_contract_lines) = 0 THEN
    RAISE EXCEPTION 'CONTRACT_LINES_REQUIRED';
  END IF;
  FOR _line IN SELECT value FROM jsonb_array_elements(_contract_lines) LOOP
    IF coalesce(_line->>'description', '') = '' OR (_line->>'amount')::numeric IS NULL THEN
      RAISE EXCEPTION 'INVALID_CONTRACT_LINE';
    END IF;
    _line_sum := _line_sum + (_line->>'amount')::numeric;
  END LOOP;
  IF abs(_line_sum - _initial) > 0.01 THEN
    RAISE EXCEPTION 'CONTRACT_TOTAL_MUST_MATCH_AWARDED_VALUE';
  END IF;
  _keepit := _family = 'Business' AND _mode = 'KeepIT';
  _included_bo := coalesce((_license->>'included_backoffice')::integer, 0);
  _included_web := coalesce((_license->>'included_web')::integer, 0);
  _additional_bo := coalesce((_license->>'additional_backoffice')::integer, 0);
  _additional_web := coalesce((_license->>'additional_web')::integer, 0);
  _bo := _included_bo + _additional_bo;
  _web := _included_web + _additional_web;
  INSERT INTO public.licenses (client_id, deal_id, proposal_id, source_proposal_id,
    license_model, product, license_start_date, license_end_date, periodicity,
    billing_frequency, contract_value, initial_contract_value, recurring_contract_value,
    num_users, backoffice_users, backoffice_employee_users, web_accesses, mobile_users,
    api_access, sat_active, sat_end_date, notes, is_draft, database_type,
    included_backoffice_users, billable_backoffice_users, included_web_accesses, billable_web_accesses)
  VALUES (c.id, d.id, p.id, p.id, _license_model, _license_type, _start_date,
    CASE WHEN NOT _keepit THEN _end_date END, 'Annual', 'Annual', _initial, _initial, _recurring,
    _bo + _web, _bo, _included_bo, _web, _additional_web,
    coalesce((_license->>'api_enabled')::boolean, false),
    _family = 'Professional', CASE WHEN _family = 'Professional' THEN _end_date END,
    _license->>'notes', false, _hosting,
    CASE WHEN _family = 'Business' THEN _included_bo END,
    CASE WHEN _family = 'Business' THEN _additional_bo END,
    CASE WHEN _family = 'Business' THEN _included_web END,
    CASE WHEN _family = 'Business' THEN _additional_web END)
  RETURNING * INTO l;
  IF jsonb_typeof(_license->'modules') = 'array' THEN
    FOR _module IN SELECT value FROM jsonb_array_elements_text(_license->'modules') LOOP
      INSERT INTO public.licensed_modules (license_id, module_name, enabled, license_type)
      VALUES (l.id, _module, true, _license_type);
    END LOOP;
  END IF;
  INSERT INTO public.contracts (client_id, source_proposal_id, is_imported,
    contract_start_date, contract_end_date, notice_period_days, currency, observations)
  VALUES (c.id, p.id, false, _start_date, _end_date, _notice_days, 'EUR',
    'Auto-generated from awarded Proposal v' || p.version::text)
  RETURNING * INTO ct;
  FOR _line IN SELECT value FROM jsonb_array_elements(_contract_lines) LOOP
    _source_item_id := nullif(_line->>'source_item_id', '')::uuid;
    _line_type := coalesce(_line->>'line_type', 'other');
    _frequency := coalesce(_line->>'billing_frequency', 'Annual');
    IF _family = 'Business' AND _source_item_id IS NOT NULL THEN
      SELECT item_code INTO _item_code FROM public.proposal_items
        WHERE id = _source_item_id AND proposal_id = p.id;
      IF NOT FOUND THEN RAISE EXCEPTION 'CONTRACT_LINE_NOT_FROM_AWARDED_PROPOSAL'; END IF;
      _line_type := CASE
        WHEN _item_code = 'BUS_WEB_MOBILE_USER' THEN 'mww_web'
        WHEN _item_code IN ('BUS_KEEPIT_SAT', 'BUS_USEIT_SAT') THEN 'sat'
        WHEN _item_code = 'BUS_API' THEN 'plugin'
        WHEN starts_with(_item_code, 'BUS_SAAS_HOSTING_') THEN 'hosting'
        ELSE _line_type END;
    END IF;
    INSERT INTO public.contract_lines (contract_id, client_id, line_type, description,
      amount, currency, billing_frequency, related_license_id, source, source_item_id,
      start_date, end_date)
    VALUES (ct.id, c.id, _line_type, _line->>'description',
      (_line->>'amount')::numeric, 'EUR', _frequency,
      l.id, 'proposal', _source_item_id, _start_date, _end_date);
  END LOOP;

  -- Check what the renewal will actually inherit, in addition to the Year 1 total.
  -- Dual-option proposals currently use a separate award-option breakdown.
  IF _family = 'Business' AND p.proposal_mode IN ('keepit_only', 'useit_only') THEN
    SELECT coalesce(sum(coalesce(renewal_amount, amount)), 0)
      INTO _stored_recurring
      FROM public.contract_lines
      WHERE contract_id = ct.id AND billing_frequency = 'Annual'
        AND line_type IN ('license', 'mww_web', 'hosting', 'sat', 'module', 'plugin', 'discount');
    IF round(_stored_recurring, 2) IS DISTINCT FROM round(_recurring, 2) THEN
      RAISE EXCEPTION 'CONTRACT_RECURRING_MUST_MATCH_AWARDED_VALUE';
    END IF;
  END IF;

  UPDATE public.licenses SET contract_id = ct.id WHERE id = l.id;
  IF _keepit THEN
    SELECT EXISTS (
      SELECT 1 FROM public.contract_lines cl
      LEFT JOIN public.proposal_items pi ON pi.id = cl.source_item_id AND pi.proposal_id = p.id
      WHERE cl.contract_id = ct.id AND cl.line_type = 'sat' AND cl.billing_frequency = 'Annual'
        AND (cl.amount > 0 OR (pi.item_code = 'BUS_KEEPIT_SAT' AND pi.is_recurring AND pi.gross_total > 0))
    ) INTO _sat_active;
    UPDATE public.licenses SET sat_active = _sat_active,
      sat_start_date = CASE WHEN _sat_active THEN _start_date END,
      sat_end_date = CASE WHEN _sat_active THEN _end_date END
      WHERE id = l.id;
  END IF;
  IF _family <> 'Express' THEN
    INSERT INTO public.renewals (client_id, partner_uuid, contract_id, license_id,
      target_type, target_id, renewal_type, renewal_date, notice_period_days,
      alert_window_days, estimated_value, billing_frequency, status, source_proposal_id)
    VALUES (c.id, _partner, ct.id, l.id, 'contract', ct.id,
      CASE WHEN _family = 'Business' THEN 'Business ' || _mode || ' Renewal'
           WHEN _family = 'Professional' THEN _license_type || ' Annual Renewal'
           ELSE _family || ' Renewal' END,
      _end_date, _notice_days, _notice_days, _recurring, 'Annual', 'Upcoming', p.id)
    RETURNING * INTO r;
  END IF;
  UPDATE public.clients SET license_type = _license_type,
    cloud_onpremise = CASE WHEN _hosting = 'On-Premise' THEN 'On-premise' ELSE 'SaaS' END
    WHERE id = c.id;
  UPDATE public.deals SET client_id = c.id, stage = 'Won', status = 'Won',
    probability = 100, stage_entered_at = now(), expected_value = _initial,
    total_value = _initial WHERE id = d.id;
  UPDATE public.proposals SET status = 'Won', client_id = c.id,
    license_id = l.id, contract_id = ct.id, updated_at = now() WHERE id = p.id;
  INSERT INTO public.lifecycle_events (client_id, event_type, event_title,
    event_description, actor_id, source_proposal_id, source_license_id,
    source_contract_id, source_renewal_id, metadata)
  VALUES (c.id, 'proposal_won', 'Proposal awarded and operationalized',
    'Deal ' || d.company_name || ' awarded to Proposal v' || p.version::text,
    auth.uid(), p.id, l.id, ct.id, r.id,
    jsonb_build_object('deal_id', d.id, 'awarded_value', _initial,
      'recurring_value', _recurring, 'mode', _mode));
  RETURN jsonb_build_object('already_awarded', false, 'client_id', c.id,
    'license_id', l.id, 'contract_id', ct.id, 'renewal_id', r.id);
END;
$function$;

REVOKE ALL ON FUNCTION public.award_deal_proposal(uuid, uuid, uuid, jsonb, jsonb, date, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.award_deal_proposal(uuid, uuid, uuid, jsonb, jsonb, date, integer) TO authenticated;
