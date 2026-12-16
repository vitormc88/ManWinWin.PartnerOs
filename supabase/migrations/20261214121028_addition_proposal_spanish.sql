-- Allow Spanish on commercial additions with the same validation and save permissions.
do $migration$
declare
 definition text := pg_get_functiondef('private.check_addition_detailed_terms(jsonb,boolean)'::regprocedure);
 needle text := $needle$coalesce(c->>'language','') not in ('PT','EN')$needle$;
 replacement text := $replacement$coalesce(c->>'language','') not in ('PT','EN','ES')$replacement$;
begin
 if position(replacement in definition) > 0 then return; end if;
 if position(needle in definition) = 0 then
  raise exception 'Unexpected addition language validation implementation';
 end if;
 execute replace(definition, needle, replacement);
end $migration$;

-- The save RPC compares this output byte-for-byte with additionPaymentText.
CREATE OR REPLACE FUNCTION private.addition_payment_text(c jsonb)
 RETURNS text
 LANGUAGE plpgsql
 IMMUTABLE
 SET search_path TO 'pg_catalog'
AS $payment$
declare p jsonb:=c->'payment';pt boolean:=c->>'language'='PT';a text;b text;invoice text;activation text;reference text;
begin
 if c->>'language' = 'ES' then
  if coalesce(p->>'invoice','') not in ('award','split')
    or coalesce(p->>'activation','') not in ('full_payment','award_payment','on_award') then
   return 'Condiciones de pago y activación pendientes de acordar.';
  end if;
  a := case when (p->>'awardDueDays')::int = 0 then 'pago inmediato'
    else 'pago en un plazo de ' || (p->>'awardDueDays') || ' días' end;
  if p->>'invoice' = 'split' then
   b := case when (p->>'installationDueDays')::int = 0 then 'pago inmediato'
     else 'pago en un plazo de ' || (p->>'installationDueDays') || ' días' end;
   invoice := 'Facturación del ' || replace(p->>'awardPercent', '.', ',') || '% en la adjudicación, ' || a || '.' || chr(10)
     || 'Facturación del ' || replace(trim_scale(round(100 - (p->>'awardPercent')::numeric, 2))::text, '.', ',') || '% restante en la instalación, ' || b || '.';
  else
   invoice := 'Facturación del 100% en la adjudicación, ' || a || '.';
  end if;
  activation := case p->>'activation'
    when 'full_payment' then 'Activación tras confirmar el pago íntegro.'
    when 'award_payment' then 'Activación tras confirmar el pago de la factura de adjudicación.'
    else 'Activación tras la adjudicación y la autorización de las condiciones de crédito por la central, sin pago anticipado.'
  end;
  reference := case when p->>'reference' in ('Proposed conditions in this proposal','Proposed terms: 100% upfront; activation after full payment')
    then 'Condiciones propuestas en este documento, sujetas a aceptación.'
    else 'Referencia comercial: ' || (p->>'reference')
  end;
  return invoice || chr(10) || activation || chr(10) || reference;
 end if;
 if coalesce(p->>'invoice','') not in ('award','split') or coalesce(p->>'activation','') not in ('full_payment','award_payment','on_award') then return case when pt then 'Condições de pagamento e ativação por definir.' else 'Payment and activation conditions have not been agreed yet.' end;end if;
 a:=case when (p->>'awardDueDays')::int=0 then case when pt then 'pronto pagamento' else 'due immediately' end else case when pt then 'pagamento a '||(p->>'awardDueDays')||' dias' else 'payment within '||(p->>'awardDueDays')||' days' end end;
 b:=case when (p->>'installationDueDays')::int=0 then case when pt then 'pronto pagamento' else 'due immediately' end else case when pt then 'pagamento a '||(p->>'installationDueDays')||' dias' else 'payment within '||(p->>'installationDueDays')||' days' end end;
 if p->>'invoice'='split' then
  invoice:=case when pt then 'Fatura de '||(p->>'awardPercent')||'% na adjudicação, '||a||'.'||chr(10)||'Fatura dos restantes '||(100-(p->>'awardPercent')::numeric)::text||'% na instalação, '||b||'.' else (p->>'awardPercent')||'% invoiced on award, '||a||'.'||chr(10)||'Remaining '||(100-(p->>'awardPercent')::numeric)::text||'% invoiced on installation, '||b||'.' end;
 else invoice:=case when pt then 'Fatura de 100% na adjudicação, '||a||'.' else '100% invoiced on award, '||a||'.' end;end if;
 activation:=case p->>'activation'
 when 'full_payment' then case when pt then 'Ativação após confirmação do pagamento integral.' else 'Activation after confirmation of full payment.' end
 when 'award_payment' then case when pt then 'Ativação após confirmação do pagamento da fatura de adjudicação.' else 'Activation after confirmation of the award invoice payment.' end
 else case when pt then 'Ativação após adjudicação e autorização das condições de crédito por HQ; sem exigir pagamento antecipado.' else 'Activation following award and HQ authorization of credit terms; advance payment is not required.' end end;
 reference:=case when p->>'reference' in ('Proposed conditions in this proposal','Proposed terms: 100% upfront; activation after full payment') then case when pt then 'Condições propostas neste documento, sujeitas a aceitação.' else 'Conditions proposed in this document, subject to acceptance.' end else (case when pt then 'Referência comercial' else 'Commercial reference' end)||': '||(p->>'reference') end;
 return invoice||chr(10)||activation||chr(10)||reference;
end $payment$;

create or replace function private.addition_service_payment_text(c jsonb) returns text
language sql immutable set search_path=pg_catalog,private as $service$
 select case c->>'language'
  when 'ES' then regexp_replace(private.addition_payment_text(c),'(^|\n)Activación ','\1Inicio de los servicios ','g')
  else regexp_replace(regexp_replace(private.addition_payment_text(c),'(^|\n)Ativação ','\1Início dos serviços ','g'),
    '(^|\n)Activation ','\1Service commencement ','g')
 end
$service$;
