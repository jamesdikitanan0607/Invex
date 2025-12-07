import { supabase, InventoryItemDB } from '../lib/supabase';
import { InventoryItem } from '../types';

export const inventoryService = {
    async getAll(): Promise<InventoryItem[]> {
        const { data, error } = await supabase
            .from('inventory_items')
            .select('*')
            .order('inventory_id', { ascending: true });

        if (error) throw error;

        return data.map((inv: InventoryItemDB) => ({
            inventoryID: inv.inventory_id,
            productID: inv.product_id,
            quantity: inv.quantity,
        }));
    },

    async create(item: Omit<InventoryItem, 'inventoryID'>): Promise<InventoryItemDB> {
        const { data, error } = await supabase
            .from('inventory_items')
            .insert([{
                product_id: item.productID,
                quantity: item.quantity,
            }])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async update(id: number, item: Partial<InventoryItem>): Promise<InventoryItemDB> {
        const updateData: Partial<InventoryItemDB> = {};
        if (item.productID !== undefined) updateData.product_id = item.productID;
        if (item.quantity !== undefined) updateData.quantity = item.quantity;

        const { data, error } = await supabase
            .from('inventory_items')
            .update(updateData)
            .eq('inventory_id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async delete(id: number): Promise<void> {
        const { error } = await supabase
            .from('inventory_items')
            .delete()
            .eq('inventory_id', id);

        if (error) throw error;
    }
};
