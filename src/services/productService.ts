import { supabase, ProductDB } from '../lib/supabase';
import { Product } from '../types';

export const productService = {
    async getAll(): Promise<Product[]> {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('product_id', { ascending: true });

        if (error) throw error;

        return data.map((prod: ProductDB) => ({
            productID: prod.product_id,
            name: prod.name,
            description: prod.description || '',
            price: Number(prod.price),
            categoryID: prod.category_id,
        }));
    },

    async create(product: Omit<Product, 'productID'>): Promise<ProductDB> {
        const { data, error } = await supabase
            .from('products')
            .insert([{
                name: product.name,
                description: product.description,
                price: product.price,
                category_id: product.categoryID,
            }])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async update(id: number, product: Partial<Product>): Promise<ProductDB> {
        const updateData: Partial<ProductDB> = {
            name: product.name,
            description: product.description,
            price: product.price,
        };
        if (product.categoryID !== undefined) updateData.category_id = product.categoryID;

        const { data, error } = await supabase
            .from('products')
            .update(updateData)
            .eq('product_id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async delete(id: number): Promise<void> {
        const { error } = await supabase
            .from('products')
            .delete()
            .eq('product_id', id);

        if (error) throw error;
    }
};
