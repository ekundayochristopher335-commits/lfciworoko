# Supabase CMS setup — Living Faith Church Iworoko

Public site + admin dashboard are powered by Supabase (Postgres + Auth + Storage).
Without these steps the site still works: every page falls back to the
built-in content in `src/data/church.js`.

## 1. Create a Supabase project
https://supabase.com → New project (free tier is enough).

## 2. Run the SQL files in this order (Supabase → SQL Editor)
1. `supabase/schema.sql` — tables, row-level security, triggers
2. `supabase/seed.sql` — current website content + first admin user
3. `supabase/storage.sql` — `church-media` bucket + policies

Re-running the files is safe (they use `if not exists` / `on conflict`).

## 3. Configure the app
Copy `.env.example` to `.env` and fill in:
- `VITE_SUPABASE_URL` — Project Settings → API → Project URL
- `VITE_SUPABASE_ANON_KEY` — Project Settings → API → anon public key

Restart the dev server after creating `.env`.

## 4. First sign-in
- Open `/admin` → sign in with the seeded admin (see top of `seed.sql`)
- **Change the password immediately** (Supabase → Authentication → Users),
  or delete it and create your own admin user, then set the role to
  `super_admin` in Admin → Admin Users.

## Notes
- All content writes are enforced by Postgres RLS; roles live in `public.profiles`.
- Media uploads go to the `church-media` storage bucket (never the git repo).
- The images already shipped in `public/images/` stay in the repo as web assets.