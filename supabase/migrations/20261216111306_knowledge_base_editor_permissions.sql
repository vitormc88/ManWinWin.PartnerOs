-- Resource editing for HQ users with the Knowledge Base module permission.
-- Leave the existing role policies and editorial/category rules in place.
create policy documents_insert_hq_editor on public.documents
  for insert to authenticated
  with check (
    (select public.is_hq_user(auth.uid()))
    and (select public.has_module_access('knowledge_base', 'edit'))
    and uploaded_by = (select auth.uid())
    and is_active
  );

create policy documents_update_hq_editor on public.documents
  for update to authenticated
  using (
    (select public.is_hq_user(auth.uid()))
    and (select public.has_module_access('knowledge_base', 'edit'))
    and is_active
  )
  with check (
    (select public.is_hq_user(auth.uid()))
    and (select public.has_module_access('knowledge_base', 'edit'))
    and is_active
  );

-- An edit to the resource body does not grant control over an existing
-- resource's audience, ownership, or active status.
create function private.guard_knowledge_base_resource_metadata() returns trigger
language plpgsql set search_path = '' as $$
begin
  if row(new.id, new.uploaded_by, new.created_at, new.is_active, new.visibility_scope, new.partner_id)
      is distinct from row(old.id, old.uploaded_by, old.created_at, old.is_active, old.visibility_scope, old.partner_id)
    and auth.uid() is not null
    and not public.has_role(auth.uid(), 'hq_admin'::public.app_role)
    and not public.has_role(auth.uid(), 'partner_manager'::public.app_role)
  then
    raise exception 'Changing resource access or ownership requires a Knowledge Base administrator.'
      using errcode = '42501';
  end if;
  return new;
end;
$$;
revoke all on function private.guard_knowledge_base_resource_metadata() from public, anon, authenticated;

create trigger guard_knowledge_base_resource_metadata
  before update on public.documents
  for each row execute function private.guard_knowledge_base_resource_metadata();

-- The editor uploads a new object for a new or replacement file. Other
-- folders in the shared bucket keep their existing storage permissions.
alter policy hq_upload_documents on storage.objects
  with check (
    bucket_id = 'documents'
    and (select public.is_hq_user(auth.uid()))
    and (
      name not like 'kb/%'
      or (select public.has_role(auth.uid(), 'hq_admin'::public.app_role))
      or (select public.has_module_access('knowledge_base', 'edit'))
    )
  );

alter policy hq_update_documents on storage.objects
  using (
    bucket_id = 'documents'
    and (select public.is_hq_user(auth.uid()))
    and (name not like 'kb/%' or (select public.has_role(auth.uid(), 'hq_admin'::public.app_role)))
  )
  with check (
    bucket_id = 'documents'
    and (select public.is_hq_user(auth.uid()))
    and (name not like 'kb/%' or (select public.has_role(auth.uid(), 'hq_admin'::public.app_role)))
  );

alter policy hq_delete_documents on storage.objects
  using (
    bucket_id = 'documents'
    and (select public.is_hq_user(auth.uid()))
    and (name not like 'kb/%' or (select public.has_role(auth.uid(), 'hq_admin'::public.app_role)))
  );
