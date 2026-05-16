create table if not exists "WhatsAppClicks" (
  id text primary key default gen_random_uuid()::text,
  product_id text references "Products"(id) on delete set null,
  product_name text not null default '',
  source text not null default 'unknown',
  page_path text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_whatsapp_clicks_created_at on "WhatsAppClicks"(created_at desc);
create index if not exists idx_whatsapp_clicks_product_id on "WhatsAppClicks"(product_id);
