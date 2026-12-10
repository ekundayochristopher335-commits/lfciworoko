-- Run ONLY in the existing project whose URL is
-- https://gqkfwqfjzkzbqbviqhfy.supabase.co
-- Review existing policies first. This script preserves content and users.

create or replace function public.current_role() returns text
language sql stable security definer as $$
  select coalesce((select role from public.profiles
                   where id = (select auth.uid()) and is_active = true), '')
$$;

drop policy if exists "media_insert_admin" on storage.objects;
create policy "media_insert_admin" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'church-media' and public.can_edit_content());

drop policy if exists "media_update_admin" on storage.objects;
create policy "media_update_admin" on storage.objects
  for update to authenticated
  using (bucket_id = 'church-media' and public.can_edit_content())
  with check (bucket_id = 'church-media' and public.can_edit_content());

drop policy if exists "media_delete_admin" on storage.objects;
create policy "media_delete_admin" on storage.objects
  for delete to authenticated
  using (bucket_id = 'church-media' and public.can_edit_content());
