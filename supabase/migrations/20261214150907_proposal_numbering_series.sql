-- Preserve every existing commercial reference while starting independent annual series.
lock table public.proposals in access exclusive mode;

alter table public.proposals
  drop constraint proposals_commercial_reference_revision_key;
create unique index proposals_commercial_series_reference_revision_idx
  on public.proposals (
    (case when source_type in ('client','renewal') then 'account' else 'sales' end),
    commercial_reference, commercial_revision
  );

create table private.proposal_series_reference_counters (
  series text not null check (series in ('account','sales')),
  reference_year integer not null check (reference_year between 1000 and 9999),
  last_value bigint not null check (last_value > 0),
  primary key (series, reference_year)
);

-- Keep numbers reserved, even if a draft is later deleted. A number may be
-- shared across series, but it may identify only one proposal family per series.
create table private.proposal_series_reference_reservations (
  series text not null check (series in ('account','sales')),
  commercial_reference text not null,
  primary key (series, commercial_reference)
);

alter table private.proposal_series_reference_counters enable row level security;
alter table private.proposal_series_reference_reservations enable row level security;
revoke all on private.proposal_series_reference_counters,
  private.proposal_series_reference_reservations from public, anon, authenticated;

insert into private.proposal_series_reference_reservations(series, commercial_reference)
select distinct case when source_type in ('client','renewal') then 'account' else 'sales' end,
  commercial_reference
from public.proposals;

-- Count distinct proposal families, including numbered drafts. Revisions never
-- consume a new number. Existing references in each series are skipped on allocation.
insert into private.proposal_series_reference_counters(series, reference_year, last_value)
select series, reference_year, count(distinct commercial_root_id)
from (
  select case when source_type in ('client','renewal') then 'account' else 'sales' end as series,
    split_part(commercial_reference, '-', 2)::integer as reference_year, commercial_root_id
  from public.proposals
) as numbered
group by series, reference_year;

create function private.allocate_proposal_series_reference(_series text, _reference_year integer)
returns text language plpgsql set search_path = '' as $allocate$
declare
  candidate_number bigint;
  candidate_reference text;
begin
  -- This upsert holds the row lock until the proposal transaction finishes,
  -- serialising allocation within this series and year.
  insert into private.proposal_series_reference_counters as c (series, reference_year, last_value)
  values (_series, _reference_year, 1)
  on conflict (series, reference_year) do update set last_value = c.last_value + 1
  returning last_value into candidate_number;

  loop
    candidate_reference := 'MWW-' || _reference_year || '-' ||
      lpad(candidate_number::text, greatest(4, length(candidate_number::text)), '0');
    insert into private.proposal_series_reference_reservations(series, commercial_reference)
    values (_series, candidate_reference)
    on conflict do nothing;
    if found then
      update private.proposal_series_reference_counters set last_value = candidate_number
      where series = _series and reference_year = _reference_year
        and last_value <> candidate_number;
      return candidate_reference;
    end if;
    candidate_number := candidate_number + 1;
  end loop;
end
$allocate$;
revoke all on function private.allocate_proposal_series_reference(text,integer) from public, anon, authenticated;

create or replace function private.assign_proposal_commercial_reference()
returns trigger language plpgsql security definer set search_path = '' as $numbering$
declare
  parent_hint text;
  parent_row public.proposals%rowtype;
  proposal_series text := case when new.source_type in ('client','renewal') then 'account' else 'sales' end;
begin
  if tg_op = 'UPDATE' then
    if (case when old.source_type in ('client','renewal') then 'account' else 'sales' end) <> proposal_series then
      raise exception 'INVALID_PROPOSAL_ORIGIN: A numbered proposal cannot move to another numbering series'
        using errcode = '22023';
    end if;
    new.commercial_reference := old.commercial_reference;
    new.commercial_revision := old.commercial_revision;
    new.commercial_root_id := old.commercial_root_id;
    new.legacy_reference := old.legacy_reference;
    return new;
  end if;

  parent_hint := coalesce(nullif(new.business_config#>>'{commercial_journey,revisionOf}',''),new.parent_proposal_id::text);
  if parent_hint is null and nullif(new.business_config#>>'{commercial_journey,rootId}','') is not null
     and new.business_config#>>'{commercial_journey,rootId}' <> new.id::text then
    parent_hint := new.business_config#>>'{commercial_journey,rootId}';
  end if;

  if parent_hint is not null then
    if parent_hint !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
      raise exception 'INVALID_REVISION: invalid source proposal' using errcode = '22023';
    end if;
    select * into parent_row from public.proposals where id = parent_hint::uuid;
    if not found or parent_row.id = new.id
       or parent_row.source_type is distinct from new.source_type
       or (new.source_type = 'client' and parent_row.client_id is distinct from new.client_id)
       or (new.source_type = 'deal' and parent_row.deal_id is distinct from new.deal_id)
       or (new.source_type = 'renewal' and parent_row.renewal_id is distinct from new.renewal_id) then
      raise exception 'INVALID_REVISION: source must belong to the same client, opportunity or renewal'
        using errcode = '22023';
    end if;
    perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('proposal-reference:'||parent_row.commercial_root_id::text,0));
    new.commercial_reference := parent_row.commercial_reference;
    new.commercial_root_id := parent_row.commercial_root_id;
    select coalesce(max(p.commercial_revision),0) + 1 into new.commercial_revision
    from public.proposals p where p.commercial_root_id = new.commercial_root_id;
  else
    new.commercial_reference := private.allocate_proposal_series_reference(
      proposal_series, extract(year from current_timestamp at time zone 'UTC')::integer);
    new.commercial_revision := 1;
    new.commercial_root_id := new.id;
  end if;
  new.legacy_reference := null;
  return new;
end
$numbering$;

comment on column public.proposals.commercial_reference is
  'Immutable annual proposal reference. Deal proposals use the Sales series, client and renewal proposals use Account. The same visible reference may exist in both series.';
