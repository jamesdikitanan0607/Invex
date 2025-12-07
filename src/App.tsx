import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { ProductList } from './components/products/ProductList';
import { ProductForm } from './components/products/ProductForm';
import { CategoryList } from './components/categories/CategoryList';
import { CategoryForm } from './components/categories/CategoryForm';
import { SupplierList } from './components/suppliers/SupplierList';
import { SupplierForm } from './components/suppliers/SupplierForm';
import { OrderList } from './components/orders/OrderList';
import { OrderForm } from './components/orders/OrderForm';
import { InventoryList } from './components/inventory/InventoryList';
import { InventoryForm } from './components/inventory/InventoryForm';
import { StockManagement } from './components/stock/StockManagement';
import { AuthProvider, useAuth } from './components/AuthProvider';
import { Auth } from './components/Auth';
import { productService } from './services/productService';
import { categoryService } from './services/categoryService';
import { supplierService } from './services/supplierService';
import { orderService } from './services/orderService';
import { inventoryService } from './services/inventoryService';
import { supabase } from './lib/supabase';
import {
  View,
  Product,
  Category,
  Supplier,
  Order,
  InventoryItem
} from './types';

function useRealtimeSubscription(table: string, callback: () => void) {
  useEffect(() => {
    const channel = supabase
      .channel(`public:${table}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: table }, callback)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, callback]);
}

function AppContent() {
  const { user, loading: authLoading } = useAuth();
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // State for all entities
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);

  // Fetch all data
  const fetchAllData = async () => {
    // Only show loading spinner on initial load, not background refreshes
    if (products.length === 0) setLoading(true);

    try {
      const [cats, prods, sups, ords, inv] = await Promise.all([
        categoryService.getAll(),
        productService.getAll(),
        supplierService.getAll(),
        orderService.getAll(),
        inventoryService.getAll(),
      ]);

      setCategories(cats);
      setProducts(prods);
      setSuppliers(sups);
      setOrders(ords);
      setInventory(inv);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchAllData();
    }
  }, [user]);

  // Real-time subscriptions
  // We refresh all data when any table changes to keep it simple and consistent
  // In a larger app, we would optimize this to only update the specific store
  const handleRealtimeUpdate = () => {
    fetchAllData();
  };

  useRealtimeSubscription('products', handleRealtimeUpdate);
  useRealtimeSubscription('categories', handleRealtimeUpdate);
  useRealtimeSubscription('suppliers', handleRealtimeUpdate);
  useRealtimeSubscription('orders', handleRealtimeUpdate);
  useRealtimeSubscription('inventory_items', handleRealtimeUpdate);


  const handleNavigation = (view: View) => {
    setCurrentView(view);
    setEditingId(null);
  };

  const handleEdit = (view: View, id: number) => {
    setCurrentView(view);
    setEditingId(id);
  };

  // Product CRUD
  const handleCreateProduct = async (product: Omit<Product, 'productID'>) => {
    await productService.create(product);
    await fetchAllData();
    setCurrentView('products');
  };

  const handleUpdateProduct = async (id: number, product: Omit<Product, 'productID'>) => {
    await productService.update(id, product);
    await fetchAllData();
    setCurrentView('products');
  };

  const handleDeleteProduct = async (id: number) => {
    await productService.delete(id);
    await fetchAllData();
  };

  // Category CRUD
  const handleCreateCategory = async (category: Omit<Category, 'categoryID'>) => {
    await categoryService.create(category);
    await fetchAllData();
    setCurrentView('categories');
  };

  const handleUpdateCategory = async (id: number, category: Omit<Category, 'categoryID'>) => {
    await categoryService.update(id, category);
    await fetchAllData();
    setCurrentView('categories');
  };

  const handleDeleteCategory = async (id: number) => {
    await categoryService.delete(id);
    await fetchAllData();
  };

  // Supplier CRUD
  const handleCreateSupplier = async (supplier: Omit<Supplier, 'supplierID'>) => {
    await supplierService.create(supplier);
    await fetchAllData();
    setCurrentView('suppliers');
  };

  const handleUpdateSupplier = async (id: number, supplier: Omit<Supplier, 'supplierID'>) => {
    await supplierService.update(id, supplier);
    await fetchAllData();
    setCurrentView('suppliers');
  };

  const handleDeleteSupplier = async (id: number) => {
    await supplierService.delete(id);
    await fetchAllData();
  };

  // Order CRUD
  const handleCreateOrder = async (order: Omit<Order, 'orderID'>) => {
    await orderService.create(order);
    await fetchAllData();
    setCurrentView('orders');
  };

  const handleUpdateOrder = async (id: number, order: Omit<Order, 'orderID'>) => {
    await orderService.update(id, order);
    await fetchAllData();
    setCurrentView('orders');
  };

  const handleDeleteOrder = async (id: number) => {
    await orderService.delete(id);
    await fetchAllData();
  };

  // Inventory CRUD
  const handleCreateInventory = async (item: Omit<InventoryItem, 'inventoryID'>) => {
    await inventoryService.create(item);
    await fetchAllData();
    setCurrentView('inventory');
  };

  const handleUpdateInventory = async (id: number, item: Omit<InventoryItem, 'inventoryID'>) => {
    await inventoryService.update(id, item);
    await fetchAllData();
    setCurrentView('inventory');
  };

  const handleDeleteInventory = async (id: number) => {
    await inventoryService.delete(id);
    await fetchAllData();
  };

  // Stock Management
  const handleAddStock = async (productID: number, quantity: number) => {
    const item = inventory.find(i => i.productID === productID);
    if (!item) return;
    await inventoryService.update(item.inventoryID, { ...item, quantity: item.quantity + quantity });
    await fetchAllData();
  };

  const handleRemoveStock = async (productID: number, quantity: number) => {
    const item = inventory.find(i => i.productID === productID);
    if (!item) return;
    await inventoryService.update(item.inventoryID, { ...item, quantity: Math.max(0, item.quantity - quantity) });
    await fetchAllData();
  };


  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Invex...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard
            products={products}
            categories={categories}
            suppliers={suppliers}
            orders={orders}
            inventory={inventory}
            onNavigate={handleNavigation}
          />
        );

      // Products
      case 'products':
        return (
          <ProductList
            products={products}
            categories={categories}
            onAdd={() => setCurrentView('product-create')}
            onEdit={(id) => handleEdit('product-edit', id)}
            onDelete={handleDeleteProduct}
          />
        );
      case 'product-create':
        return (
          <ProductForm
            categories={categories}
            onSubmit={handleCreateProduct}
            onCancel={() => setCurrentView('products')}
          />
        );
      case 'product-edit':
        const editProduct = products.find(p => p.productID === editingId);
        return editProduct ? (
          <ProductForm
            categories={categories}
            product={editProduct}
            onSubmit={(data) => handleUpdateProduct(editProduct.productID, data)}
            onCancel={() => setCurrentView('products')}
          />
        ) : null;

      // Categories
      case 'categories':
        return (
          <CategoryList
            categories={categories}
            onAdd={() => setCurrentView('category-create')}
            onEdit={(id) => handleEdit('category-edit', id)}
            onDelete={handleDeleteCategory}
          />
        );
      case 'category-create':
        return (
          <CategoryForm
            onSubmit={handleCreateCategory}
            onCancel={() => setCurrentView('categories')}
          />
        );
      case 'category-edit':
        const editCategory = categories.find(c => c.categoryID === editingId);
        return editCategory ? (
          <CategoryForm
            category={editCategory}
            onSubmit={(data) => handleUpdateCategory(editCategory.categoryID, data)}
            onCancel={() => setCurrentView('categories')}
          />
        ) : null;

      // Suppliers
      case 'suppliers':
        return (
          <SupplierList
            suppliers={suppliers}
            onAdd={() => setCurrentView('supplier-create')}
            onEdit={(id) => handleEdit('supplier-edit', id)}
            onDelete={handleDeleteSupplier}
          />
        );
      case 'supplier-create':
        return (
          <SupplierForm
            onSubmit={handleCreateSupplier}
            onCancel={() => setCurrentView('suppliers')}
          />
        );
      case 'supplier-edit':
        const editSupplier = suppliers.find(s => s.supplierID === editingId);
        return editSupplier ? (
          <SupplierForm
            supplier={editSupplier}
            onSubmit={(data) => handleUpdateSupplier(editSupplier.supplierID, data)}
            onCancel={() => setCurrentView('suppliers')}
          />
        ) : null;

      // Orders
      case 'orders':
        return (
          <OrderList
            orders={orders}
            onAdd={() => setCurrentView('order-create')}
            onEdit={(id) => handleEdit('order-edit', id)}
            onDelete={handleDeleteOrder}
          />
        );
      case 'order-create':
        return (
          <OrderForm
            onSubmit={handleCreateOrder}
            onCancel={() => setCurrentView('orders')}
          />
        );
      case 'order-edit':
        const editOrder = orders.find(o => o.orderID === editingId);
        return editOrder ? (
          <OrderForm
            order={editOrder}
            onSubmit={(data) => handleUpdateOrder(editOrder.orderID, data)}
            onCancel={() => setCurrentView('orders')}
          />
        ) : null;

      // Inventory
      case 'inventory':
        return (
          <InventoryList
            inventory={inventory}
            products={products}
            onAdd={() => setCurrentView('inventory-create')}
            onEdit={(id) => handleEdit('inventory-edit', id)}
            onDelete={handleDeleteInventory}
          />
        );
      case 'inventory-create':
        return (
          <InventoryForm
            products={products}
            onSubmit={handleCreateInventory}
            onCancel={() => setCurrentView('inventory')}
          />
        );
      case 'inventory-edit':
        const editInventoryItem = inventory.find(i => i.inventoryID === editingId);
        return editInventoryItem ? (
          <InventoryForm
            products={products}
            inventoryItem={editInventoryItem}
            onSubmit={(data) => handleUpdateInventory(editInventoryItem.inventoryID, data)}
            onCancel={() => setCurrentView('inventory')}
          />
        ) : null;

      // Stock Management
      case 'stock':
        return (
          <StockManagement
            products={products}
            inventory={inventory}
            onAddStock={handleAddStock}
            onRemoveStock={handleRemoveStock}
          />
        );

      default:
        return <Dashboard products={products} categories={categories} suppliers={suppliers} orders={orders} inventory={inventory} onNavigate={handleNavigation} />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={handleNavigation}>
      {renderContent()}
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Toaster position="top-center" richColors />
      <AppContent />
    </AuthProvider>
  );
}