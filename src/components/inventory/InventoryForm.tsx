import { useState } from 'react';
import { X } from 'lucide-react';
import { InventoryItem, Product } from '../../types';

interface InventoryFormProps {
  products: Product[];
  inventoryItem?: InventoryItem;
  onSubmit: (item: Omit<InventoryItem, 'inventoryID'>) => void;
  onCancel: () => void;
}

export function InventoryForm({ products, inventoryItem, onSubmit, onCancel }: InventoryFormProps) {
  const [formData, setFormData] = useState({
    productID: inventoryItem?.productID || (products[0]?.productID || 0),
    quantity: inventoryItem?.quantity || 0,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.productID) {
      newErrors.productID = 'Product is required';
    }

    if (formData.quantity < 0) {
      newErrors.quantity = 'Quantity cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900">{inventoryItem ? 'Edit Inventory Item' : 'Add New Inventory Item'}</h1>
          <p className="text-gray-600 mt-1">
            {inventoryItem ? 'Update inventory information' : 'Add a new item to your inventory'}
          </p>
        </div>
        <button
          onClick={onCancel}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 space-y-6">
          {/* Product */}
          <div>
            <label htmlFor="productID" className="block text-gray-700 mb-2">
              Product *
            </label>
            <select
              id="productID"
              value={formData.productID}
              onChange={(e) => setFormData({ ...formData, productID: Number(e.target.value) })}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.productID ? 'border-red-500' : 'border-gray-300'
                }`}
            >
              <option value="">Select a product</option>
              {products.map(product => (
                <option key={product.productID} value={product.productID}>
                  {product.name} (ID: {product.productID})
                </option>
              ))}
            </select>
            {errors.productID && <p className="mt-1 text-red-600">{errors.productID}</p>}
          </div>

          {/* Quantity */}
          <div>
            <label htmlFor="quantity" className="block text-gray-700 mb-2">
              Quantity *
            </label>
            <input
              type="number"
              id="quantity"
              min="0"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.quantity ? 'border-red-500' : 'border-gray-300'
                }`}
              placeholder="Enter quantity"
            />
            {errors.quantity && <p className="mt-1 text-red-600">{errors.quantity}</p>}
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-end gap-3 rounded-b-xl">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {inventoryItem ? 'Save Changes' : 'Create Inventory Item'}
          </button>
        </div>
      </form>
    </div>
  );
}
