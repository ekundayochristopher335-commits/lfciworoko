-- ============================================================
--  STORAGE — run AFTER schema.sql + seed.sql
--  Creates buckets and access policies.
--  Existing public images in /images/ are served from the repo,
--  so they are NOT duplicated here.
-- ============================================================

-- Public bucket for church media uploaded via the admin dashboard
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'church-media',
  'church-media',
  true,
  20971520, -- 20 MB per file
  array['image/png','image/jpeg','image/webp','image/gif','audio/mpeg','audio/mp3','audio/wav','video/mp4','application/pdf']
)
on conflict (id) do nothing;

-- Anyone can read public media
create policy "media_read_public" on storage.objects
  for select using (bucket_id = 'church-media');

-- Only active content admins can upload/update/delete
create policy "media_insert_admin" on storage.objects
  for insert to authenticated with check (bucket_id = 'church-media' and public.can_edit_content());

create policy "media_update_admin" on storage.objects
  for update to authenticated using (bucket_id = 'church-media' and public.can_edit_content()) with check (bucket_id = 'church-media' and public.can_edit_content());

create policy "media_delete_admin" on storage.objects
  for delete to authenticated using (bucket_id = 'church-media' and public.can_edit_content());
