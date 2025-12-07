import { useState } from 'react';
import { Plus, Minus, Search, Package } from 'lucide-react';
import { Product, InventoryItem } from '../../types';

interface StockManagementProps {
  products: Product[];
  inventory: InventoryItem[];
  onAddStock: (productID: number, quantity: number) => void;
  onRemoveStock: (productID: number, quantity: number) => void;
}

type ActionType = 'add' | 'remove' | 'check';

export function StockManagement({ products, inventory, onAddStock, onRemoveStock }: StockManagementProps) {
  const [activeTab, setActiveTab] = useState<ActionType>('add');
  const [selectedProduct, setSelectedProduct] = useState<number>(products[0]?.productID || 0);
  const [quantity, setQuantity] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const getCurrentStock = (productID: number) => {
    return inventory.find(item => item.productID === productID)?.quantity || 0;
  };

  const getProductName = (productID: number) => {
    return products.find(p => p.productID === productID)?.name || 'Unknown';
  };

  const handleAddStock = () => {
    if (selectedProduct && quantity > 0) {
      onAddStock(selectedProduct, quantity);
      setMessage({ type: 'success', text: `Successfully added ${quantity} units to stock` });
      setQuantity(1);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleRemoveStock = () => {
    if (selectedProduct && quantity > 0) {
      const currentStock = getCurrentStock(selectedProduct);
      if (quantity > currentStock) {
        setMessage({ type: 'error', text: 'Cannot remove more than available stock' });
        setTimeout(() => setMessage(null), 3000);
        return;
      }
      onRemoveStock(selectedProduct, quantity);
      setMessage({ type: 'success', text: `Successfully removed ${quantity} units from stock` });
      setQuantity(1);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const filteredInventory = inventory.filter(item => {
    const productName = getProductName(item.productID);
    return productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.productID.toString().includes(searchQuery);
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900">Stock Management</h1>
        <p className="text-gray-600 mt-1">Add, remove, and check stock levels</p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex gap-2">
        <button
          onClick={() => setActiveTab('add')}
          className={`flex-1 px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${activeTab === 'add'
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-100'
            }`}
        >
          <Plus className="w-5 h-5" />
          Add Stock
        </button>
        <button
          onClick={() => setActiveTab('remove')}
          className={`flex-1 px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${activeTab === 'remove'
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-100'
            }`}
        >
          <Minus className="w-5 h-5" />
          Remove Stock
        </button>
        <button
          onClick={() => setActiveTab('check')}
          className={`flex-1 px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${activeTab === 'check'
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-100'
            }`}
        >
          <Package className="w-5 h-5" />
          Check Stock
        </button>
      </div>

      {/* Success/Error Message */}
      {message && (
        <div
          className={`p-4 rounded-lg ${message.type === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
            }`}
        >
          {message.text}
        </div>
      )}

      {/* Content */}
      {(activeTab === 'add' || activeTab === 'remove') && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-gray-900 mb-6">
            {activeTab === 'add' ? 'Add Stock' : 'Remove Stock'}
          </h2>
          <div className="space-y-6">
            {/* Product Selection */}
            <div>
              <label htmlFor="product" className="block text-gray-700 mb-2">
                Select Product *
              </label>
              <select
                id="product"
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(Number(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {products.map(product => (
                  <option key={product.productID} value={product.productID}>
                    {product.name} - Current Stock: {getCurrentStock(product.productID)}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity Input */}
            <div>
              <label htmlFor="quantity" className="block text-gray-700 mb-2">
                Quantity *
              </label>
              <input
                type="number"
                id="quantity"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Current Stock Info */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Current Stock:</span>
                <span className="text-gray-900">{getCurrentStock(selectedProduct)} units</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-gray-600">After {activeTab === 'add' ? 'Adding' : 'Removing'}:</span>
                <span className="text-gray-900">
                  {activeTab === 'add'
                    ? getCurrentStock(selectedProduct) + quantity
                    : Math.max(0, getCurrentStock(selectedProduct) - quantity)}{' '}
                  units
                </span>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={activeTab === 'add' ? handleAddStock : handleRemoveStock}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              {activeTab === 'add' ? (
                <>
                  <Plus className="w-5 h-5" />
                  Add to Stock
                </>
              ) : (
                <>
                  <Minus className="w-5 h-5" />
                  Remove from Stock
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Check Stock Tab */}
      {activeTab === 'check' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          {/* Search */}
          <div className="p-6 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Stock Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-600">Product ID</th>
                  <th className="px-6 py-3 text-left text-gray-600">Product Name</th>
                  <th className="px-6 py-3 text-left text-gray-600">Current Stock</th>
                  <th className="px-6 py-3 text-left text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredInventory.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      No inventory items found
                    </td>
                  </tr>
                ) : (
                  filteredInventory.map((item) => {
                    const product = products.find(p => p.productID === item.productID);
                    const status =
                      item.quantity === 0
                        ? { label: 'Out of Stock', color: 'bg-red-100 text-red-700' }
                        : item.quantity < 10
                          ? { label: 'Low Stock', color: 'bg-orange-100 text-orange-700' }
                          : { label: 'In Stock', color: 'bg-green-100 text-green-700' };

                    return (
                      <tr key={item.inventoryID} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-gray-900">#{item.productID}</td>
                        <td className="px-6 py-4 text-gray-900">{product?.name || 'Unknown'}</td>
                        <td className="px-6 py-4 text-gray-900">{item.quantity} units</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full ${status.color}`}>
                            {status.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
