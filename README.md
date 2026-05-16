# Artful Mirrors MVP

Colorful handmade acrylic mirror gift catalog website with WhatsApp-first ordering and a lightweight admin dashboard.

## Tech Stack

- Next.js (App Router)
- React
- Tailwind CSS
- Supabase (Auth, Postgres, Storage)

## Core MVP Scope

- Customer-facing pages:
  - Home
  - Products
  - Product Detail
  - Custom Order
  - Gallery
  - About
  - FAQ
  - Contact
- Admin pages:
  - Login
  - Dashboard
  - Products
  - Categories
  - Gallery
  - Homepage Content
  - Branding Settings
  - WhatsApp Settings
- WhatsApp-only order flow:
  - No cart
  - No checkout
  - No payment gateway
  - No customer accounts

## Environment Variables

Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
```

## Supabase Setup

1. Run SQL migration:
   - `supabase/migrations/20260513_init.sql`
2. Create storage buckets:
   - `product-images`
   - `category-images`
   - `gallery-images`
   - `branding-assets`
3. Create an admin login user in Supabase Auth (email + password).
4. Insert matching email into `"AdminUsers"` with role `admin` or `owner`.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Notes

- If Supabase is not configured, storefront uses mock seed data and admin runs with in-memory fallback data.
- WhatsApp link format:
  - `https://wa.me/[phone_number]?text=[encoded_message]`
