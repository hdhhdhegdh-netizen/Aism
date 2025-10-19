export interface Product {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  price: number;
  category: string;
  icon?: string;
  featured: boolean;
  active: boolean;
  metadata?: {
    duration?: string;
    features?: string[];
    [key: string]: any;
  };
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name_ar: string;
  name_en: string;
  slug: string;
  icon?: string;
  order_index: number;
  active: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  product_id: string;
  customer_email: string;
  customer_phone?: string;
  transaction_id: string;
  payment_proof?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  total_amount: number;
  notes?: string;
  confirmed_at?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderWithProduct extends Order {
  product?: Product;
}

export type MoodType = 'focus' | 'calm' | 'creative' | 'productive' | 'growth';

export interface Category {
  id: string;
  name_ar: string;
  name_en: string;
  slug: string;
  icon?: string;
  order_index: number;
  active: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  product_id: string;
  customer_email: string;
  customer_phone?: string;
  transaction_id: string;
  payment_proof?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  total_amount: number;
  notes?: string;
  confirmed_at?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderWithProduct extends Order {
  product?: Product;
}

export type MoodType = 'focus' | 'calm' | 'creative' | 'productive' | 'growth';