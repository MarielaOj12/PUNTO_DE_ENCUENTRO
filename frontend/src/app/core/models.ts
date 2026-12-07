export interface Category { id: number; name: string; slug: string; description: string; sort_order: number; active: number; }
export interface Product { id: number; category_id: number; name: string; slug: string; description: string; ingredients: string; price: number | null; photo_url: string; badge: string; featured: number; active: number; sort_order: number; category_name?: string; }
export interface Promotion { id: number; title: string; subtitle: string; description: string; image_url: string; cta_label: string; cta_link: string; starts_at: string|null; ends_at: string|null; active: number; sort_order: number; is_demo: number; }
export interface GalleryItem { id: number; title: string; caption: string; image_url: string; sort_order: number; active: number; }
export interface RestaurantLocation { id: number; name: string; address: string; phone: string; maps_url: string; hours_note: string; sort_order: number; active: number; }
export type Settings = Record<string,string>;
export interface SiteContent { categories: Category[]; products: Product[]; promotions: Promotion[]; gallery: GalleryItem[]; locations: RestaurantLocation[]; settings: Settings; demo?: boolean; }
export interface SessionUser { id: number; display_name: string; username: string; }
export type CollectionName = 'products'|'categories'|'promotions'|'gallery'|'locations';
