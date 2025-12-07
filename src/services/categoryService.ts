import { supabase, CategoryDB } from '../lib/supabase';
import { Category } from '../types';

export const categoryService = {
    async getAll(): Promise<Category[]> {
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .order('category_id', { ascending: true });

        if (error) throw error;

        return data.map((cat: CategoryDB) => ({
            categoryID: cat.category_id,
            name: cat.name,
            description: cat.description || '',
        }));
    },

    async create(category: Omit<Category, 'categoryID'>): Promise<CategoryDB> {
        const { data, error } = await supabase
            .from('categories')
            .insert([{
                name: category.name,
                description: category.description,
            }])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async update(id: number, category: Partial<Category>): Promise<CategoryDB> {
        const { data, error } = await supabase
            .from('categories')
            .update({
                name: category.name,
                description: category.description,
            })
            .eq('category_id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async delete(id: number): Promise<void> {
        const { error } = await supabase
            .from('categories')
            .delete()
            .eq('category_id', id);

        if (error) throw error;
    }
};
