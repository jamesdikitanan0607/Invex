import { supabase, OrderDB } from '../lib/supabase';
import { Order } from '../types';

export const orderService = {
    async getAll(): Promise<Order[]> {
        const { data, error } = await supabase
            .from('orders')
            .select('*')
            .order('order_id', { ascending: true });

        if (error) throw error;

        return data.map((ord: OrderDB) => ({
            orderID: ord.order_id,
            orderDate: ord.order_date,
            customerID: ord.customer_id,
            employeeID: ord.employee_id,
        }));
    },

    async create(order: Omit<Order, 'orderID'>): Promise<OrderDB> {
        const { data, error } = await supabase
            .from('orders')
            .insert([{
                order_date: order.orderDate,
                customer_id: order.customerID,
                employee_id: order.employeeID,
            }])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async update(id: number, order: Partial<Order>): Promise<OrderDB> {
        const updateData: Partial<OrderDB> = {};
        if (order.orderDate !== undefined) updateData.order_date = order.orderDate;
        if (order.customerID !== undefined) updateData.customer_id = order.customerID;
        if (order.employeeID !== undefined) updateData.employee_id = order.employeeID;

        const { data, error } = await supabase
            .from('orders')
            .update(updateData)
            .eq('order_id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async delete(id: number): Promise<void> {
        const { error } = await supabase
            .from('orders')
            .delete()
            .eq('order_id', id);

        if (error) throw error;
    }
};
