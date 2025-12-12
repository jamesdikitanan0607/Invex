import { Package, FolderTree, Truck, AlertTriangle, Plus } from 'lucide-react';
import { Product, Category, Supplier, InventoryItem, View } from '../types';

interface DashboardProps {
  products: Product[];
  categories: Category[];
  suppliers: Supplier[];

  inventory: InventoryItem[];
  onNavigate: (view: View) => void;
}

export function Dashboard({ products, categories, suppliers, inventory, onNavigate }: DashboardProps) {
  const lowStockItems = inventory.filter(item => item.quantity < 10);

  const stats = [
    {
      name: 'Total Products',
      value: products.length,
      icon: Package,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      name: 'Total Categories',
      value: categories.length,
      icon: FolderTree,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
    {
      name: 'Total Suppliers',
      value: suppliers.length,
      icon: Truck,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
    },

  ];

  const quickActions = [
    { name: 'Add Product', view: 'product-create' as View, icon: Package },
    { name: 'Add Category', view: 'category-create' as View, icon: FolderTree },
    { name: 'Add Supplier', view: 'supplier-create' as View, icon: Truck },

  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome to your inventory management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600">{stat.name}</p>
                  <p className={`text-gray-900 mt-2`}>{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} ${stat.textColor} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-orange-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-orange-100 text-orange-600 p-2 rounded-lg">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-gray-900">Low Stock Alert</h2>
              <p className="text-gray-600 mt-1">{lowStockItems.length} items are running low on stock</p>
            </div>
          </div>
          <div className="space-y-3">
            {lowStockItems.slice(0, 5).map((item) => {
              const product = products.find(p => p.productID === item.productID);
              return (
                <div key={item.inventoryID} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div>
                    <p className="text-gray-900">{product?.name || 'Unknown Product'}</p>
                    <p className="text-gray-600">Product ID: {item.productID}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-orange-600">{item.quantity} units</p>
                    <button
                      onClick={() => onNavigate('stock')}
                      className="text-blue-600 hover:text-blue-700 mt-1"
                    >
                      Add Stock
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.name}
                onClick={() => onNavigate(action.view)}
                className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group"
              >
                <div className="bg-blue-100 text-blue-600 p-2 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Plus className="w-5 h-5" />
                </div>
                <span className="text-gray-900 group-hover:text-blue-600 transition-colors">
                  {action.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>


    </div>
  );
}
