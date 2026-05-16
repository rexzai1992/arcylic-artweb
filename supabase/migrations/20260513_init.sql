-- Artful Mirrors MVP schema

create extension if not exists "pgcrypto";

create table if not exists "AdminUsers" (
  id text primary key default gen_random_uuid()::text,
  email text unique not null,
  password_hash text not null,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

create table if not exists "Categories" (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  slug text unique not null,
  description text not null default '',
  image_url text not null default '',
  is_active boolean not null default true,
  sort_order integer not null default 1
);

create table if not exists "Products" (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  slug text unique not null,
  price numeric(10,2) not null default 0,
  price_label text not null default '',
  description text not null default '',
  category_id text references "Categories"(id) on delete set null,
  occasion text not null default '',
  sizes text[] not null default '{}',
  customization_options text[] not null default '{}',
  production_time text not null default '',
  is_featured boolean not null default false,
  is_bestseller boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists "ProductImages" (
  id text primary key default gen_random_uuid()::text,
  product_id text not null references "Products"(id) on delete cascade,
  image_url text not null,
  sort_order integer not null default 1,
  is_main boolean not null default false
);

create table if not exists "GalleryImages" (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  category text not null default 'Custom Design',
  description text not null default '',
  image_url text not null,
  sort_order integer not null default 1,
  is_active boolean not null default true
);

create table if not exists "WebsiteContent" (
  id text primary key default gen_random_uuid()::text,
  key text unique not null,
  value text not null default ''
);

create table if not exists "BrandingSettings" (
  id text primary key default 'brand-1',
  brand_name text not null default 'Artful Mirrors',
  tagline text not null default 'Colorful Custom Acrylic Art Gifts',
  logo_url text not null default '',
  favicon_url text not null default '',
  primary_color text not null default '#F75C9C',
  secondary_color text not null default '#7CCBFF',
  accent_color text not null default '#FFD166',
  font_heading text not null default 'Pacifico',
  font_body text not null default 'Nunito',
  instagram_url text not null default '',
  tiktok_url text not null default '',
  facebook_url text not null default ''
);

create table if not exists "WhatsAppSettings" (
  id text primary key default 'whatsapp-1',
  phone_number text not null default '',
  product_message_template text not null default '',
  custom_order_message_template text not null default '',
  floating_button_enabled boolean not null default true,
  floating_button_text text not null default 'Custom Order on WhatsApp'
);

insert into "BrandingSettings" (
  id,
  brand_name,
  tagline,
  primary_color,
  secondary_color,
  accent_color,
  font_heading,
  font_body
)
values (
  'brand-1',
  'Artful Mirrors',
  'Colorful Custom Acrylic Art Gifts',
  '#F75C9C',
  '#7CCBFF',
  '#FFD166',
  'Pacifico',
  'Nunito'
)
on conflict (id) do nothing;

insert into "WhatsAppSettings" (
  id,
  phone_number,
  product_message_template,
  custom_order_message_template,
  floating_button_enabled,
  floating_button_text
)
values (
  'whatsapp-1',
  '60123456789',
  'Hi, I''m interested in this product:',
  'Hi, I want to make a custom acrylic mirror art.',
  true,
  'Custom Order on WhatsApp'
)
on conflict (id) do nothing;

insert into "WebsiteContent" (key, value)
values
  ('hero_headline', 'Colorful Custom Acrylic Art Gifts'),
  ('hero_subtitle', 'Personalized, handmade with love. Perfect for Teachers, Birthdays, Weddings, Anniversaries, and every special moment.'),
  ('hero_background_image', 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=2000&q=80'),
  ('hero_product_image', 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1200&q=80'),
  ('featured_title', 'Featured Picks'),
  ('featured_subtitle', 'Handpicked bestsellers made to make you smile!'),
  ('about_text', 'Artful Mirrors creates colorful handmade acrylic mirror gifts designed to celebrate people and memories in the most personal way.'),
  ('how_it_works', 'Choose design, personalize it, review preview, confirm via WhatsApp, then we produce and deliver.'),
  ('why_choose_us', 'Handmade with love, premium acrylic material, colorful design, and WhatsApp-friendly ordering.'),
  ('contact_text', 'Chat with us to personalize your acrylic mirror gift. We reply quickly and help from concept to delivery.'),
  ('footer_text', 'Colorful handmade acrylic mirror art and custom gift boards crafted to celebrate your special moments.')
on conflict (key) do nothing;

alter table "Products" enable row level security;
alter table "ProductImages" enable row level security;
alter table "Categories" enable row level security;
alter table "GalleryImages" enable row level security;
alter table "WebsiteContent" enable row level security;
alter table "BrandingSettings" enable row level security;
alter table "WhatsAppSettings" enable row level security;
alter table "AdminUsers" enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where tablename = 'Products' and policyname = 'Public read products'
  ) then
    create policy "Public read products" on "Products"
      for select using (is_active = true);
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where tablename = 'ProductImages' and policyname = 'Public read product images'
  ) then
    create policy "Public read product images" on "ProductImages"
      for select using (true);
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where tablename = 'Categories' and policyname = 'Public read categories'
  ) then
    create policy "Public read categories" on "Categories"
      for select using (is_active = true);
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where tablename = 'GalleryImages' and policyname = 'Public read gallery'
  ) then
    create policy "Public read gallery" on "GalleryImages"
      for select using (is_active = true);
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where tablename = 'WebsiteContent' and policyname = 'Public read website content'
  ) then
    create policy "Public read website content" on "WebsiteContent"
      for select using (true);
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where tablename = 'BrandingSettings' and policyname = 'Public read branding settings'
  ) then
    create policy "Public read branding settings" on "BrandingSettings"
      for select using (true);
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where tablename = 'WhatsAppSettings' and policyname = 'Public read whatsapp settings'
  ) then
    create policy "Public read whatsapp settings" on "WhatsAppSettings"
      for select using (true);
  end if;
end
$$;

-- Create storage buckets in Supabase dashboard:
-- product-images, category-images, gallery-images, branding-assets
