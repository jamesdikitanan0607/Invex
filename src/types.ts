export type View =
    | 'dashboard'
    | 'products' | 'product-create' | 'product-edit'
    | 'categories' | 'category-create' | 'category-edit'
    | 'suppliers' | 'supplier-create' | 'supplier-edit'
    | 'orders' | 'order-create' | 'order-edit'
    | 'inventory' | 'inventory-create' | 'inventory-edit'
    | 'stock';

// Frontend Types (CamelCase)
export interface Product {
    productID: number;
    name: string;
    description: string;
    price: number;
    categoryID: number;
}

export interface Category {
    categoryID: number;
    name: string;
    description: string;
}

export interface Supplier {
    supplierID: number;
    name: string;
    contactInfo: string;
}

export interface Order {
    orderID: number;
    orderDate: string;
    customerID: number;
    employeeID: number;
}

export interface InventoryItem {
    inventoryID: number;
    productID: number;
    quantity: number;
}
