-- Catalogue values are per sale unit. Quoted item values are line totals.
ALTER TABLE public.pricing_rules
  ADD COLUMN consultancy_hours numeric(8,2) CHECK (consultancy_hours >= 0),
  ADD COLUMN backoffice_hours numeric(8,2) CHECK (backoffice_hours >= 0);

ALTER TABLE public.proposal_items
  ADD COLUMN consultancy_hours numeric(8,2) CHECK (consultancy_hours >= 0),
  ADD COLUMN backoffice_hours numeric(8,2) CHECK (backoffice_hours >= 0);

-- Price List 2023, p.6. Match the production catalogue identities and prices.
UPDATE public.pricing_rules AS r
SET consultancy_hours = terms.consultancy_hours, backoffice_hours = terms.backoffice_hours
FROM (VALUES
  ('BUS_RCI_BASE', 2975, 20, 20),
  ('BUS_RCI_STOCK', 390, 2, 4),
  ('BUS_RCI_REQUESTS', 390, 2, 4),
  ('BUS_RCI_PURCHASING', 390, 2, 4),
  ('BUS_RCI_WEB', 495, 2, 4),
  ('BUS_RCI_PLUGIN_IMPORT', 240, 1, 3),
  ('BUS_RCI_PLUGIN_WORKFLOW', 240, 1, 3),
  ('BUS_RCI_PLUGIN_ADVANCED_REPORTS', 240, 1, 3),
  ('BUS_RCI_PLUGIN_SLA', 240, 1, 3),
  ('BUS_RCI_ALL_MODULES', 5600, 32, 48)
) AS terms(code, price, consultancy_hours, backoffice_hours)
WHERE r.active AND r.code = terms.code AND r.unit_price = terms.price;

-- Follow the active catalogue label: one Live Session of 2 h.
-- The catalogue does not state its backoffice duration.
UPDATE public.pricing_rules SET consultancy_hours = 2
WHERE active AND code = 'BUS_RCI_LIVE_SESSION' AND label = 'RCI Business — 1 Live Session (2h)';

-- Parse only known, explicit durations in the current Professional catalogue.
-- Leave ranges, descriptions without hours and backoffice effort unspecified.
UPDATE public.pricing_rules
SET consultancy_hours = substring(trim(notes) FROM '^[0-9]+')::numeric
WHERE active AND code IN (
  'impl_online_p1', 'impl_online_p2', 'impl_online_p3',
  'impl_light_p1', 'impl_light_p2', 'impl_light_p3', 'impl_requests'
) AND trim(notes) ~* '^[0-9]+ (standard |light )?hours?$';

-- Omit null scope keys from the fingerprint, preserving every legacy hash.
CREATE OR REPLACE FUNCTION private.proposal_commercial_fingerprint(_id uuid, _p jsonb)
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT md5(
    jsonb_build_object(
      'plan', _p->'plan', 'hosting', _p->'hosting', 'product_family', _p->'product_family',
      'license_model', _p->'license_model', 'proposal_mode', _p->'proposal_mode', 'deployment', _p->'deployment',
      'business_config', coalesce(_p->'business_config','null'::jsonb),
      'include_requests_module', _p->'include_requests_module', 'web_users', _p->'web_users',
      'service_days', round(coalesce((_p->>'service_days')::numeric,0),2),
      'service_hours', round(coalesce((_p->>'service_hours')::numeric,0),2),
      'implementation_type', _p->'implementation_type',
      'discount_pct', round(coalesce((_p->>'discount_pct')::numeric,0),2), 'discount_scope', _p->'discount_scope',
      'software_discount_pct', round(coalesce((_p->>'software_discount_pct')::numeric,0),2),
      'services_discount_pct', round(coalesce((_p->>'services_discount_pct')::numeric,0),2),
      'software_subtotal', round(coalesce((_p->>'software_subtotal')::numeric,0),2),
      'services_subtotal', round(coalesce((_p->>'services_subtotal')::numeric,0),2),
      'discount_amount', round(coalesce((_p->>'discount_amount')::numeric,0),2),
      'total_year_1', round(coalesce((_p->>'total_year_1')::numeric,0),2),
      'total_recurring', round(coalesce((_p->>'total_recurring')::numeric,0),2),
      'payment_terms', _p->'payment_terms',
      'renewal_change_mode', _p->'renewal_change_mode', 'source_plan', _p->'source_plan', 'target_plan', _p->'target_plan',
      'target_product_family', _p->'target_product_family', 'entitlements', coalesce(_p->'entitlements','null'::jsonb),
      'implementation_source', _p->'implementation_source',
      'implementation_transition_rule_code', _p->'implementation_transition_rule_code',
      'implementation_hours', round(coalesce((_p->>'implementation_hours')::numeric,0),2),
      'implementation_hourly_rate', round(coalesce((_p->>'implementation_hourly_rate')::numeric,0),2),
      'implementation_gross', round(coalesce((_p->>'implementation_gross')::numeric,0),2),
      'implementation_discount_amount', round(coalesce((_p->>'implementation_discount_amount')::numeric,0),2),
      'implementation_net', round(coalesce((_p->>'implementation_net')::numeric,0),2),
      'items', coalesce((
        SELECT jsonb_agg(x ORDER BY x::text) FROM (
          SELECT jsonb_build_object(
            'category', i.category, 'item_code', i.item_code, 'item_name', i.item_name,
            'qty', round(coalesce(i.qty,0)::numeric,4), 'unit_price', round(coalesce(i.unit_price,0)::numeric,2),
            'frequency', i.frequency, 'total', round(coalesce(i.total,0)::numeric,2),
            'is_override', i.is_override, 'is_recurring', i.is_recurring,
            'discount_type', i.discount_type, 'discount_value', round(coalesce(i.discount_value,0)::numeric,2),
            'gross_total', round(coalesce(i.gross_total,0)::numeric,2),
            'discount_amount', round(coalesce(i.discount_amount,0)::numeric,2),
            'net_total', round(coalesce(i.net_total,0)::numeric,2),
            'apply_discount_to_renewal', i.apply_discount_to_renewal,
            'source_plan', i.source_plan, 'target_plan', i.target_plan, 'line_type', i.line_type,
            'change_kind', i.change_kind, 'gross_delta', round(coalesce(i.gross_delta,0)::numeric,2),
            'access_type', i.access_type, 'total_licensed_qty', i.total_licensed_qty,
            'included_qty', i.included_qty, 'billable_qty', i.billable_qty,
            'implementation_source', i.implementation_source,
            'implementation_hours', round(coalesce(i.implementation_hours,0)::numeric,2),
            'implementation_hourly_rate', round(coalesce(i.implementation_hourly_rate,0)::numeric,2))
            || jsonb_strip_nulls(jsonb_build_object(
              'consultancy_hours', round(i.consultancy_hours,2),
              'backoffice_hours', round(i.backoffice_hours,2))) AS x
          FROM public.proposal_items i WHERE i.proposal_id = _id) s), '[]'::jsonb)
    )::text);
$function$;
