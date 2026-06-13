export interface Service {
  id: number;
  name: string;
  description: string;
  category_id: number;
  base_price: number;
  image_url?: string;
  is_active: boolean;
}

export interface ServiceCategory {
  id: number;
  name: string;
  icon?: string;
}
