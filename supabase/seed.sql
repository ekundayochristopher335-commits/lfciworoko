-- ============================================================
--  LIVING FAITH CHURCH IWOROKO — SEED DATA
--  Run AFTER schema.sql. Safe to re-run (idempotent).
-- ============================================================

/* ---------------- First administrator ----------------
   IMPORTANT: sign in at /admin and CHANGE THIS PASSWORD
   immediately after setup. Better: delete this user and
   create your own from the Supabase Auth dashboard, then
   set the role in Admin → Admin Users.                */

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  invited_at, confirmation_token, recovery_token, email_change_token_new,
  email_change, created_at, updated_at, raw_app_meta_data, raw_user_meta_data
) values (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-1111-1111-111111111111',
  'authenticated', 'authenticated',
  'admin@lfciworoko.org',
  crypt('ChangeThisPassw0rd!', gen_salt('bf', 10)),
  now(), now(), '', '', '', '', now(), now(),
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Church Admin"}'
)
on conflict (id) do nothing;

insert into public.profiles (id, full_name, role) values (
  '11111111-1111-1111-1111-111111111111', 'Church Admin', 'super_admin')
on conflict (id) do update set role = excluded.role;

/* -------------------- SITE SETTINGS -------------------- */

insert into public.site_settings (
  id, name, full_name, branch, network, tagline, description,
  location, location_short, phone_display, phone_raw, email, whatsapp_number,
  map_url, copyright_text, seo_title, seo_description, og_image
) values (
  1,
  'Living Faith Church',
  'Living Faith Church (Winners Chapel) Iworoko',
  'Iworoko',
  'Winners Chapel',
  'Come and experience God like never before',
  'A faith-based, word-driven commission dedicated to the liberation of mankind through the preaching of the word of faith.',
  'M67Q+R33, Ado - Iworoko - Ifaki Rd, Ado Ekiti 360102, Ekiti State, Nigeria',
  'Ado Ekiti, Ekiti State',
  '+234 812 937 4001',
  '2348129374001',
  'info@winnersiworoko.org',
  '2348129374001',
  'https://www.google.com/maps?q=M67Q+R33,+Ado+-+Iworoko+-+Ifaki+Rd,+Ado+Ekiti+360102,+Ekiti&output=embed',
  'Winners Chapel · Ado Ekiti, Nigeria',
  'Living Faith Church Iworoko — Winners Chapel | Ado Ekiti, Nigeria',
  'Living Faith Church (Winners Chapel) Iworoko is a family of faith on the Ado–Iworoko–Ifaki road, Ado Ekiti. Join us on Sundays at 7:30 AM & 9:30 AM for Spirit-filled worship, the Word of faith, and prayer.',
  '/images/logo.png'
)
on conflict (id) do nothing;

update public.site_settings set
  giving = jsonb_build_object(
    'verse', '“Give, and it shall be given unto you; good measure, pressed down, and shaken together” — Luke 6:38',
    'options', jsonb_build_array(
      jsonb_build_object('title','Tithes','icon','gem','text','Honour the Lord with your substance and the first fruits of all your increase.'),
      jsonb_build_object('title','Offerings','icon','sprout','text','Sow generously and reap bountifully. Your seed is your future harvest.'),
      jsonb_build_object('title','Special Seed','icon','flame','text','Targeted giving for specific breakthroughs and covenant blessings.')
    ),
    'bank', jsonb_build_array(
      jsonb_build_object('label','Bank','value','Zenith Bank'),
      jsonb_build_object('label','Account Name','value','Living Faith Church Iworoko'),
      jsonb_build_object('label','Account Number','value','1014880673')
    )
  ),
  im_new_steps = jsonb_build_array(
    jsonb_build_object('title','Welcome Home','icon','home','text','We''re thrilled you''re considering visiting us! At Winners Chapel Iworoko, you''ll find a warm, loving community eager to welcome you.'),
    jsonb_build_object('title','What to Expect','icon','sparkles','text','A church where you never fail in anything you do — powerful praise, life-changing sermons rooted in God''s word, and an atmosphere of faith that ignites your spirit.'),
    jsonb_build_object('title','Service Times','icon','clock','text','Sunday Worship — 1st Service: 7:30 AM, 2nd Service: 9:30 AM. Covenant Hour of Prayer — Mondays to Fridays: 5:30 – 6:30 AM. Midweek Service — Wednesdays: 5:30 – 7:00 PM.'),
    jsonb_build_object('title','Get Connected','icon','users','text','Join a department, attend our Bible study groups, connect with a cell fellowship, and become part of the Winners family.'),
    jsonb_build_object('title','Grow With Us','icon','sprout','text','We believe in your destiny! From Foundation School to leadership training, we''ll walk with you every step of the way.')
  ),
  live_stream = jsonb_build_object(
    'youtubeHref','https://youtu.be/02BpQ-bB30s',
    'embedId','02BpQ-bB30s',
    'cover','https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1600&q=85'
  ),
  stats = jsonb_build_array(
    jsonb_build_object('value','1981','label','Founded'),
    jsonb_build_object('value','Global','label','Reach'),
    jsonb_build_object('value','40+','label','Years of Faith')
  ),
  alumni = jsonb_build_object(
    'intro','As a church in a school area, Living Faith serves many students and graduates. We welcome alumni who want to keep investing in the next generation, receive encouragement after college, and stay part of our shared spiritual family.',
    'highlights', jsonb_build_array(
      jsonb_build_object('title','Graduate Fellowship','text','A space for students who have graduated to stay connected with friends, mentors, and weekly prayer support.'),
      jsonb_build_object('title','Campus Mentor Teams','text','Alumni return to help student leaders, small groups, and campus ministries grow stronger every semester.'),
      jsonb_build_object('title','Life After School','text','Practical teachings, career encouragement, and faith support for graduates stepping into new jobs and communities.')
    ),
    'invite','If you graduated from school nearby or recently left campus life, we invite you to keep connecting here. Your experience makes this church stronger, and there are always students who need your encouragement.'
  ),
  footer = jsonb_build_object(
    'description','A faith-based, word-driven commission dedicated to the liberation of mankind through the preaching of the word of faith.'
  )
where id = 1;
/* --------------------- SOCIAL LINKS --------------------- */

insert into public.social_links (platform, url, icon, sort, visible) values
  ('WhatsApp', 'https://wa.me/2348129374001', 'whatsapp', 1, true),
  ('Instagram', 'https://instagram.com/livingfaithchurch', 'instagram', 2, true),
  ('TikTok', 'https://tiktok.com/@livingfaithchurch', 'music', 3, true),
  ('YouTube', 'https://youtube.com/@livingfaithchurch', 'youtube', 4, true)
on conflict (platform) do update set url = excluded.url, icon = excluded.icon,
  sort = excluded.sort, visible = excluded.visible;

/* ---------------------- NAVIGATION ---------------------- */

insert into public.nav_items (label, path, sort, enabled, is_system) values
  ('Home', '/', 1, true, true),
  ('About', '/about', 2, true, false),
  ('Ministries', '/ministries', 3, true, false),
  ('Sermons', '/sermons', 4, true, false),
  ('Events', '/events', 5, true, false),
  ('Gallery', '/gallery', 6, true, false),
  ('Give', '/give', 7, true, false),
  ('Contact', '/contact', 8, true, false)
on conflict do nothing;

/* ------------------- HOMEPAGE SECTIONS ------------------- */

insert into public.homepage_sections (key, title, enabled, sort, settings) values
  ('hero', 'Hero', true, 1, jsonb_build_object(
    'kicker','LIVING FAITH CHURCH · WINNERS CHAPEL · IWOROKO',
    'heading','Living Faith|Iworoko',
    'tagline','Come and experience God like never before.',
    'copy','A faith-based, word-driven commission dedicated to the liberation of mankind through the preaching of the word of faith.',
    'image','https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=2200&q=90',
    'ctaPrimary','Plan Your Visit',
    'ctaPrimaryTo','/contact',
    'ctaSecondary','Watch a Message',
    'ctaSecondaryTo','/sermons'
  )),
  ('services', 'Service Times', true, 2, jsonb_build_object(
    'eyebrow','Service Times','title','Join Us|This Week',
    'text','Powerful praise, life-changing sermons rooted in God''s word, and an atmosphere of faith. Come as you are.'
  )),
  ('about', 'About / Welcome', true, 3, jsonb_build_object(
    'heading','A Commission|Of Faith',
    'copy','We are a faith-based, word-driven commission dedicated to the liberation of mankind through the preaching of the word of faith. Living Faith Church (Winners Chapel) Iworoko is a vibrant community where lives are transformed through the power of God''s word.',
    'image','/images/church/church-image.png',
    'cta','Learn More About Us',
    'ctaTo','/about'
  )),
  ('live', 'Live Stream', true, 4, jsonb_build_object(
    'eyebrow','Live','title','Join The|Live Service',
    'text','Worship with us in real time from anywhere in the world. Our Sunday services stream live on YouTube.'
  )),
  ('leadership', 'Leadership', true, 5, jsonb_build_object(
    'eyebrow','Our Leadership','title','Meet Our Leaders',
    'text','Led by devoted ministers who serve the congregation with passion and advance the church''s vision of faith, hope, and liberation.'
  )),
  ('departments', 'Departments', true, 6, jsonb_build_object(
    'eyebrow','Get Involved','title','Our Departments',
    'text','Every believer has a place to serve. Tap a department to let us know you''re interested — we''ll get you connected.'
  )),
  ('word', 'The Word', true, 7, jsonb_build_object(
    'eyebrow','The Word','title','Latest Sermon',
    'text','Be inspired, challenged and equipped for everyday life.'
  )),
  ('events', 'Events', true, 8, jsonb_build_object(
    'eyebrow','Upcoming Events','title','Events & Programs',
    'text','Stay connected with the heartbeat of the church — from weekly worship to conventions and power nights.'
  )),
  ('testimonies', 'Testimonies', true, 9, jsonb_build_object(
    'eyebrow','God Did It','title','Altar of Testimony',
    'text','Lives transformed, destinies restored, miracles manifested. Real stories from our congregation.'
  )),
  ('gallery', 'Gallery', true, 10, jsonb_build_object(
    'eyebrow','Moments','title','Church Life',
    'text','Worship, fellowship and celebration — glimpse life in our family.'
  )),
  ('giving', 'Giving', true, 11, jsonb_build_object(
    'eyebrow','Partner With Us','title','Giving &|Donations'
  )),
  ('im_new', 'I''m New', true, 12, jsonb_build_object(
    'eyebrow','First Time?','title','New Here?',
    'text','Your journey of a thousand breakthroughs begins with a single step. We''re here to guide you.',
    'cta','I''m New — Register'
  )),
  ('visit_cta', 'Visit CTA', true, 13, jsonb_build_object(
    'eyebrow','Your Next Step Matters','title','We''ll See You|At Iworoko.',
    'text','You''re always welcome. Plan your visit, send a prayer request, or simply say hello — we would love to meet you.'
  ))
on conflict (key) do nothing;

insert into public.services (name, title, day, times, location, icon, highlight, sort, published) values
  ('Sunday', 'Covenant Day of Open Doors', 'Sunday',
   '["1st Service — 7:30 AM","2nd Service — 9:30 AM"]', 'Iworoko', 'sun', true, 1, true),
  ('Monday — Friday', 'Covenant Hour of Prayer', 'Monday — Friday',
   '["5:30 AM — 6:30 AM"]', 'Iworoko', 'handPrayer', false, 2, true),
  ('Wednesday', 'Midweek Service', 'Wednesday',
   '["5:30 PM — 7:00 PM"]', 'Iworoko', 'book', false, 3, true)
on conflict do nothing;

/* ------------------------- EVENTS ------------------------- */

insert into public.events (
  slug, title, subtitle, description, image, start_time, location, category,
  recurrence, featured, status, published_at
) values
  ('shiloh', 'Shiloh', 'Annual International Convention',
   'The largest gathering of faith — the annual convocation of Winners Chapel worldwide, held each December at the international headquarters. A time of prophetic declarations, supernatural encounters, and divine turnaround.',
   'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1400&q=85',
   'Official dates announced annually', 'Canaanland, Ota & All Branches', 'Convention',
   'yearly_december', true, 'published', now()),
  ('night-of-encounter', 'Night of Encounter', 'Monthly Power Night · Last Friday',
   'A night of deep worship, intense prayer, and prophetic ministration for breakthrough. Holds every last Friday of the month.',
   '/images/events/night-of-encounter.jpg',
   '10:00 PM', 'Iworoko', 'Monthly',
   'last_friday_monthly', false, 'published', now()),
  ('covenant-day-of-exemption', 'Covenant Day of Exemption', 'Special Sunday Service',
   'A day of divine exemption from every evil agenda. Come expecting your miracle!',
   '/images/events/covenant-day-of-exemption.jpg',
   '7:30 AM & 9:30 AM', 'Iworoko', 'Monthly',
   'first_sunday_monthly', false, 'published', now()),
  ('youth-alive-congress', 'Youth Alive Congress', 'Youth Ministry Congress',
   'Empowering young people to take charge and dominate in every sphere of life. The annual congress gathers the youth of Winners Chapel together in a fresh wave of kingdom impact.',
   '/images/events/youth-alive-congress.jpg',
   'As announced', 'Iworoko', 'Convention',
   'yearly_january', false, 'published', now())
on conflict (slug) do nothing;

/* ------------------------ SERMONS ------------------------- */

insert into public.sermons (
  slug, title, speaker, category, description, image, duration, youtube_url, youtube_id, featured, status, published_at
) values
  ('the-power-of-faith', 'The Power of Faith', 'Bishop David Oyedepo', 'Faith',
   'A message about trusting God and walking confidently in faith.',
   'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1400&q=85',
   'Watch on YouTube', 'https://youtu.be/02BpQ-bB30s', '02BpQ-bB30s', true, 'published', now()),
  ('walking-in-prosperity', 'Walking in Prosperity', 'Bishop David Oyedepo', 'Prosperity',
   'Discovering the covenant of prosperity and taking faithful steps toward it.',
   'https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=1000&q=85',
   'Watch on YouTube', 'https://youtu.be/yj02x6LxUBQ', 'yj02x6LxUBQ', false, 'published', now()),
  ('divine-health-is-your-right', 'Divine Health is Your Right', 'Bishop David Oyedepo', 'Healing',
   'Understanding divine health as the foundation of our redemption in Christ.',
   'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85',
   'Watch on YouTube', 'https://youtu.be/UE4mEm8DcBY', 'UE4mEm8DcBY', false, 'published', now()),
  ('dominion-through-the-word', 'Dominion Through the Word', 'Bishop David Oyedepo', 'Faith',
   'Learning to respond to every situation with the word of faith instead of fear.',
   'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=85',
   'Watch on YouTube', 'https://youtu.be/3AK5CZ8kJGo', '3AK5CZ8kJGo', false, 'published', now())
on conflict (slug) do nothing;

insert into public.ministries (title, subtitle, icon, description, image, sort, published) values
  ('Choir / Music', 'Worship & Lead', 'music',
   'Leading worship through powerful praise and adoration.',
   'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85', 1, true),
  ('Ushering', 'Welcome & Serve', 'handshake',
   'Welcoming and guiding worshippers with grace.',
   'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85', 2, true),
  ('Children''s Church', 'Learn & Grow', 'baby',
   'Nurturing the next generation in faith.',
   'https://images.unsplash.com/photo-1494386346843-e12284507169?auto=format&fit=crop&w=900&q=85', 3, true),
  ('Media / Tech', 'Amplify & Create', 'video',
   'Amplifying the gospel through technology.',
   'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85', 4, true),
  ('Protocol', 'Order & Excellence', 'shield',
   'Ensuring decorum and orderliness in service.',
   'https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=900&q=85', 5, true),
  ('Prayer Band', 'Seek God', 'handPrayer',
   'Interceding for the church and nations.',
   'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=900&q=85', 6, true),
  ('Youth Ministry', 'Make an Impact', 'zap',
   'Empowering young people for kingdom impact.',
   'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85', 7, true),
  ('Welfare', 'Care & Support', 'heart',
   'Caring for the needs of the congregation.',
   'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=85', 8, true)
on conflict do nothing;

/* ----------------------- LEADERSHIP ----------------------- */

insert into public.leadership (name, role, bio, image, sort, active) values
  ('Bishop David O. Oyedepo', 'General Overseer — Living Faith Church Worldwide',
   'A man of uncommon faith, Bishop Oyedepo is the visionary behind Winners Chapel, a global ministry impacting millions across nations. His prophetic mandate has birthed a movement of prosperity, healing, and kingdom advancement.',
   '/images/leadership/bishop-david-oyedepo.jpg', 1, true),
  ('Pastor Micheal', 'Resident Pastor',
   'Shepherding the flock at Winners Chapel Iworoko with passion and dedication to the mandate of liberation.',
   '/images/leadership/pastor-micheal.jpg', 2, true)
on conflict do nothing;

/* ---------------------- TESTIMONIES ---------------------- */

insert into public.testimonies (name, role, text, date, category, featured, status, published_at) values
  ('Sister Grace', 'Miracle Baby',
   'God did it for me! After 7 years of waiting, I received my miracle baby. The covenant of fruitfulness is real!',
   '2026-09-01', 'Miracle', true, 'published', now()),
  ('Brother Emmanuel', 'Divine Healing',
   'I was diagnosed with a terminal illness, but through the prophetic word, I received total healing. My doctors were amazed!',
   '2026-09-01', 'Healing', false, 'published', now()),
  ('Sister Faith', 'Financial Breakthrough',
   'From owing millions in debt to financial freedom in just 3 months. The covenant of prosperity works!',
   '2026-09-01', 'Financial', false, 'published', now()),
  ('Brother Daniel', 'Career Breakthrough',
   'I got my dream job after 2 years of unemployment. The seed I sowed at Shiloh broke the barrier!',
   '2026-09-01', 'Career', false, 'published', now()),
  ('Sister Blessing', 'Restoration',
   'My marriage was restored miraculously. What God has joined, no man can put asunder!',
   '2026-09-01', 'Restoration', false, 'published', now())
on conflict do nothing;

insert into public.gallery_albums (id, title, description, cover_image, status, published_at) values
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1', 'Church Moments',
   'Worship moments, student fellowship, graduate celebrations, and community outreach from across the year.',
   '/images/gallery/gallery-1.png', 'published', now())
on conflict (id) do nothing;

insert into public.gallery_images (album_id, src, alt, sort)
select 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1',
       '/images/gallery/gallery-' || i || '.png',
       'Church moment ' || i || ' — Living Faith Church Iworoko',
       i
from generate_series(1, 20) as i
on conflict do nothing;

/* ---------------------- SITE CONTENT ---------------------- */

insert into public.site_content (key, title, body) values
  ('about_page', 'About Us', jsonb_build_object(
    'story','Living Faith Church (Winners Chapel) Iworoko is a branch of Living Faith Church Worldwide, founded in 1981 under the visionary leadership of Bishop David O. Oyedepo. We are a vibrant community where lives are transformed through the power of God''s word. We believe in the covenant of prosperity, divine health, and supernatural breakthroughs. As a church in a school area, our family is made up of students, young alumni, and school-area families — and every service is an encounter with the living God.',
    'alumni','Iworoko is a school area, and graduates are a vital part of our family. From Graduate Fellowship to Campus Mentor Teams, our alumni stay connected, mentor students, and keep the campus church thriving beyond graduation.'
  )),
  ('alumni_page', 'Alumni & Graduates', jsonb_build_object(
    'intro','As a church in a school area, Living Faith serves many students and graduates. We welcome alumni who want to keep investing in the next generation, receive encouragement after college, and stay part of our shared spiritual family.',
    'highlights', jsonb_build_array(
      jsonb_build_object('title','Graduate Fellowship','text','A space for students who have graduated to stay connected with friends, mentors, and weekly prayer support.'),
      jsonb_build_object('title','Campus Mentor Teams','text','Alumni return to help student leaders, small groups, and campus ministries grow stronger every semester.'),
      jsonb_build_object('title','Life After School','text','Practical teachings, career encouragement, and faith support for graduates stepping into new jobs and communities.')
    ),
    'invite','If you graduated from school nearby or recently left campus life, we invite you to keep connecting here. Your experience makes this church stronger, and there are always students who need your encouragement.'
  )),
  ('give_page', 'Giving', jsonb_build_object(
    'intro','Honour the Lord with your substance, sow into the work of the kingdom, and help create room for ministry and community impact.',
    'verse','“Give, and it shall be given unto you; good measure, pressed down, and shaken together” — Luke 6:38',
    'note','Every gift — tithe, offering, or special seed — is received with thanksgiving and applied faithfully to the work of God in Iworoko and beyond.'
  ))
on conflict (key) do nothing;
/* ------------------------ SERVICES ------------------------ */