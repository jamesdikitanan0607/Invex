import { useState } from 'react';
import { X, Calendar } from 'lucide-react';
import { Order } from '../../types';

interface OrderFormProps {
  order?: Order;
  onSubmit: (order: Omit<Order, 'orderID'>) => void;
  onCancel: () => void;
}

export function OrderForm({ order, onSubmit, onCancel }: OrderFormProps) {
  const [formData, setFormData] = useState({
    orderDate: order?.orderDate || new Date().toISOString().split('T')[0],
    customerID: order?.customerID || 0,
    employeeID: order?.employeeID || 0,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.orderDate) {
      newErrors.orderDate = 'Order date is required';
    }

    if (formData.customerID <= 0) {
      newErrors.customerID = 'Customer ID must be greater than 0';
    }

    if (formData.employeeID <= 0) {
      newErrors.employeeID = 'Employee ID must be greater than 0';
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
          <h1 className="text-gray-900">{order ? 'Edit Order' : 'Add New Order'}</h1>
          <p className="text-gray-600 mt-1">
            {order ? 'Update order information' : 'Create a new order record'}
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
          {/* Order Date */}
          <div>
            <label htmlFor="orderDate" className="block text-gray-700 mb-2">
              Order Date *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="date"
                id="orderDate"
                value={formData.orderDate}
                onChange={(e) => setFormData({ ...formData, orderDate: e.target.value })}
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.orderDate ? 'border-red-500' : 'border-gray-300'
                  }`}
              />
            </div>
            {errors.orderDate && <p className="mt-1 text-red-600">{errors.orderDate}</p>}
          </div>

          {/* Customer ID */}
          <div>
            <label htmlFor="customerID" className="block text-gray-700 mb-2">
              Customer ID *
            </label>
            <input
              type="number"
              id="customerID"
              min="1"
              value={formData.customerID || ''}
              onChange={(e) => setFormData({ ...formData, customerID: parseInt(e.target.value) || 0 })}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.customerID ? 'border-red-500' : 'border-gray-300'
                }`}
              placeholder="Enter customer ID"
            />
            {errors.customerID && <p className="mt-1 text-red-600">{errors.customerID}</p>}
          </div>

          {/* Employee ID */}
          <div>
            <label htmlFor="employeeID" className="block text-gray-700 mb-2">
              Employee ID *
            </label>
            <input
              type="number"
              id="employeeID"
              min="1"
              value={formData.employeeID || ''}
              onChange={(e) => setFormData({ ...formData, employeeID: parseInt(e.target.value) || 0 })}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.employeeID ? 'border-red-500' : 'border-gray-300'
                }`}
              placeholder="Enter employee ID"
            />
            {errors.employeeID && <p className="mt-1 text-red-600">{errors.employeeID}</p>}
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
            {order ? 'Save Changes' : 'Create Order'}
          </button>
        </div>
      </form>
    </div>
  );
}
