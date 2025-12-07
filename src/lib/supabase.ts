import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types (Snake Case)
export interface ProductDB {
  product_id: number;
  name: string;
  description: string;
  price: number;
  category_id: number;
  created_at?: string;
}

export interface CategoryDB {
  category_id: number;
  name: string;
  description: string;
  created_at?: string;
}

export interface SupplierDB {
  supplier_id: number;
  name: string;
  contact_info: string;
  created_at?: string;
}

export interface OrderDB {
  order_id: number;
  order_date: string;
  customer_id: number;
  employee_id: number;
  created_at?: string;
}

export interface InventoryItemDB {
  inventory_id: number;
  product_id: number;
  quantity: number;
  created_at?: string;
}
