# Invex - Inventory Management System

A modern, fully-featured inventory management application built with React, Tailwind CSS, and Supabase.

## Features

✅ **Complete CRUD Operations** for:
- Products
- Categories
- Suppliers
- Orders
- Inventory Items

✅ **Dashboard** with real-time statistics and low stock alerts

✅ **Stock Management** with add/remove stock functionality

✅ **Search & Filtering** on all list pages

✅ **Pagination** for better data management

✅ **Responsive Design** for desktop, tablet, and mobile

## Database Setup

### Step 1: Run the SQL Script

1. Go to your Supabase project: https://jrkvtuxjzzfboqhrgryt.supabase.co
2. Navigate to the **SQL Editor**
3. Copy and paste the contents of `/lib/database-setup.sql`
4. Click **Run** to create all tables and sample data

The script will create the following tables:
- `categories` - Product categories
- `products` - Product information with category relationships
- `suppliers` - Supplier contact information
- `orders` - Customer orders
- `inventory_items` - Stock levels for products

### Step 2: Verify Database Setup

After running the script, verify the tables were created:

1. Go to **Table Editor** in Supabase
2. You should see all 5 tables listed
3. Each table should have sample data pre-populated

## Database Schema

### Categories
- `category_id` (Primary Key)
- `name`
- `description`
- `created_at`

### Products
- `product_id` (Primary Key)
- `name`
- `description`
- `price`
- `category_id` (Foreign Key → categories)
- `created_at`

### Suppliers
- `supplier_id` (Primary Key)
- `name`
- `contact_info`
- `created_at`

### Orders
- `order_id` (Primary Key)
- `order_date`
- `customer_id`
- `employee_id`
- `created_at`

### Inventory Items
- `inventory_id` (Primary Key)
- `product_id` (Foreign Key → products)
- `quantity`
- `created_at`

## How to Use

### Dashboard
- View total counts for products, categories, suppliers, and orders
- Monitor low stock alerts (items with quantity < 10)
- Quick actions to add new items

### Products
- List all products with search and category filtering
- Create new products with category assignment
- Edit existing products
- Delete products (cascades to inventory)

### Categories
- Organize products into categories
- Full CRUD operations

### Suppliers
- Manage supplier information and contact details

### Orders
- Track customer orders with dates and employee assignments

### Inventory
- Monitor stock levels for all products
- View stock status (In Stock, Low Stock, Out of Stock)
- Edit inventory quantities

### Stock Management
- **Add Stock**: Increase inventory quantities
- **Remove Stock**: Decrease inventory quantities
- **Check Stock**: View current stock levels for all products

## Security

The application uses Row Level Security (RLS) policies that allow all operations. For production use, you should:

1. Implement proper authentication
2. Customize RLS policies based on user roles
3. Add appropriate access controls

## Support

For issues or questions, check your Supabase console for database errors and ensure all tables are properly created.
