-- Run only on a test database as the database owner after the series migration.
-- All allocations and reservations made by the test are rolled back.
begin;

do $test$
declare
  test_year integer;
begin
  select max(reference_year) + 1 into test_year
  from private.proposal_series_reference_counters;
  test_year := coalesce(test_year, extract(year from current_timestamp at time zone 'UTC')::integer + 1);

  assert private.allocate_proposal_series_reference('sales', test_year) = format('MWW-%s-0001', test_year),
    'Sales starts at 0001 in a fresh year';
  assert private.allocate_proposal_series_reference('sales', test_year) = format('MWW-%s-0002', test_year),
    'Sales advances independently';
  assert private.allocate_proposal_series_reference('account', test_year) = format('MWW-%s-0001', test_year),
    'Account starts at 0001 even after Sales has advanced';

  insert into private.proposal_series_reference_reservations(series, commercial_reference)
  values ('account', format('MWW-%s-0002', test_year));
  assert private.allocate_proposal_series_reference('account', test_year) = format('MWW-%s-0003', test_year),
    'Existing references are skipped within the same series';
  assert private.allocate_proposal_series_reference('sales', test_year) = format('MWW-%s-0003', test_year),
    'Another series can use the same visible number';

  assert not has_function_privilege('authenticated', 'private.allocate_proposal_series_reference(text,integer)', 'execute'),
    'Authenticated users cannot allocate numbers directly';
  assert not has_function_privilege('anon', 'private.allocate_proposal_series_reference(text,integer)', 'execute'),
    'Anonymous users cannot allocate numbers directly';
end
$test$;

rollback;
