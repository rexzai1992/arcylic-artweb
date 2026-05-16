export type ProductImage = {
  id: string;
  product_id: string;
  image_url: string;
  sort_order: number;
  is_main: boolean;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  is_active: boolean;
  sort_order: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  price_label: string;
  description: string;
  category_id: string | null;
  occasion: string;
  sizes: string[];
  customization_options: string[];
  production_time: string;
  is_featured: boolean;
  is_bestseller: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  images?: ProductImage[];
  category?: Category | null;
};

export type GalleryImage = {
  id: string;
  title: string;
  category: string;
  description: string;
  image_url: string;
  sort_order: number;
  is_active: boolean;
};

export type WebsiteContentItem = {
  id: string;
  key: string;
  value: string;
};

export type BrandingSettings = {
  id: string;
  brand_name: string;
  tagline: string;
  logo_url: string;
  favicon_url: string;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  font_heading: string;
  font_body: string;
  instagram_url: string;
  tiktok_url: string;
  facebook_url: string;
};

export type WhatsAppSettings = {
  id: string;
  phone_number: string;
  product_message_template: string;
  custom_order_message_template: string;
  floating_button_enabled: boolean;
  floating_button_text: string;
};

export type DashboardStats = {
  totalProducts: number;
  totalCategories: number;
  totalGalleryImages: number;
  featuredProducts: number;
  activeBanners: number;
  totalWhatsAppClicks: number;
  todayWhatsAppClicks: number;
};

export type SiteSettings = {
  branding: BrandingSettings;
  whatsapp: WhatsAppSettings;
  content: Record<string, string>;
};
