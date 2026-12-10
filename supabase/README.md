# Supabase CMS setup — Living Faith Church Iworoko

The production site uses the Supabase project `gqkfwqfjzkzbqbviqhfy`. Check the
project URL in the Supabase dashboard before changing a database. Never run these
files against another project.

## Existing production project

Do not rerun `schema.sql` or `seed.sql` on production. The schema contains policies
and triggers that may already exist, and seed data may overwrite edited content.
Apply only the reviewed migration in `migrations/20261210_admin_access.sql` after
confirming the project URL. That migration adjusts active admin access and Storage
policies. Check the SQL Editor result for errors.

Create an administrator with your own email in Authentication > Users. After the
profile trigger creates the corresponding `public.profiles` row, promote that row
to `super_admin` in the Table Editor or SQL Editor. Use the user's actual UUID,
not an email or a fixed example UUID. Sign in at `/admin/login` and confirm the
dashboard opens. Never share or commit the password.

The original seed file included a publicly known starter credential. Delete that
starter user in Authentication > Users after confirming your personal admin works.
If the starter account must remain temporarily, reset its password to a unique
secret immediately and verify its profile is active only as needed. The credential
remains in Git history even though it was removed from the current seed file.

## New project only

1. Run `schema.sql`, then `seed.sql`, then `storage.sql` in SQL Editor.
2. Create a personal account in Authentication > Users and promote its profile.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Production
   environment variables. The anon key is public; never use a service role key
   in a `VITE_` variable. Redeploy after changing environment variables.

Media uploads use the public `church-media` bucket. The app's existing images in
`public/images/` remain in the repository.
