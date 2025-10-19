import { getSupabaseClient } from '@/template';
import type { Order, OrderWithProduct } from '@/types/marketplace';

const supabase = getSupabaseClient();

export interface CreateOrderData {
  product_id: string;
  customer_email: string;
  customer_phone?: string;
  transaction_id: string;
  payment_proof?: string;
  total_amount: number;
  notes?: string;
}

export const ordersService = {
  // Create new order
  async createOrder(orderData: CreateOrderData): Promise<{ data: Order | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('orders')
        .insert([{
          ...orderData,
          status: 'pending',
        }])
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error: any) {
      return { data: null, error: error.message };
    }
  },

  // Get all orders (admin only)
  async getAllOrders(): Promise<{ data: OrderWithProduct[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          product:products(*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error: any) {
      return { data: null, error: error.message };
    }
  },

  // Update order status (admin only)
  async updateOrderStatus(
    orderId: string,
    status: 'pending' | 'confirmed' | 'cancelled'
  ): Promise<{ data: Order | null; error: string | null }> {
    try {
      const updateData: any = { status, updated_at: new Date().toISOString() };
      
      if (status === 'confirmed') {
        updateData.confirmed_at = new Date().toISOString();
      }

      const { data, error } = await supabase
        .from('orders')
        .update(updateData)
        .eq('id', orderId)
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error: any) {
      return { data: null, error: error.message };
    }
  },

  // Get order by ID
  async getOrder(orderId: string): Promise<{ data: OrderWithProduct | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          product:products(*)
        `)
        .eq('id', orderId)
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error: any) {
      return { data: null, error: error.message };
    }
  },
};