import { supabase, SupplierDB } from '../lib/supabase';
import { Supplier } from '../types';

export const supplierService = {
    async getAll(): Promise<Supplier[]> {
        const { data, error } = await supabase
            .from('suppliers')
            .select('*')
            .order('supplier_id', { ascending: true });

        if (error) throw error;

        return data.map((sup: SupplierDB) => ({
            supplierID: sup.supplier_id,
            name: sup.name,
            contactInfo: sup.contact_info || '',
        }));
    },

    async create(supplier: Omit<Supplier, 'supplierID'>): Promise<SupplierDB> {
        const { data, error } = await supabase
            .from('suppliers')
            .insert([{
                name: supplier.name,
                contact_info: supplier.contactInfo,
            }])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async update(id: number, supplier: Partial<Supplier>): Promise<SupplierDB> {
        const updateData: Partial<SupplierDB> = {
            name: supplier.name,
        };
        if (supplier.contactInfo !== undefined) updateData.contact_info = supplier.contactInfo;

        const { data, error } = await supabase
            .from('suppliers')
            .update(updateData)
            .eq('supplier_id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async delete(id: number): Promise<void> {
        const { error } = await supabase
            .from('suppliers')
            .delete()
            .eq('supplier_id', id);

        if (error) throw error;
    }
};
