The database for this site lives in the Supabase project "ambre-coffee" (already created and seeded).
Tables: menu_items, site_settings, gallery, orders, reservations, admins. Storage bucket: menu-images (public).
Row Level Security: everyone can read the menu/settings/gallery and place orders/bookings;
only emails listed in the "admins" table can edit the menu or read orders.
To add another admin, run in the Supabase SQL editor:
  insert into public.admins (email) values ('someone@example.com');

New project? Run supabase/schema.sql in the SQL Editor (creates tables, security rules, image bucket, admin email and the starter menu),
then put the new Project URL and anon key in js/config.js (supabase:{url,key}).
