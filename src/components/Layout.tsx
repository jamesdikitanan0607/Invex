import { Menu, X, LayoutDashboard, Package, FolderTree, Truck, ShoppingCart, Archive, BarChart3, LogOut } from 'lucide-react';

import { useState } from 'react';
import { View } from '../types';
import { useAuth } from './AuthProvider';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  onNavigate: (view: View) => void;
}

export function Layout({ children, currentView, onNavigate }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, signOut } = useAuth();

  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard, view: 'dashboard' as View },
    { name: 'Products', icon: Package, view: 'products' as View },
    { name: 'Categories', icon: FolderTree, view: 'categories' as View },
    { name: 'Suppliers', icon: Truck, view: 'suppliers' as View },
    { name: 'Orders', icon: ShoppingCart, view: 'orders' as View },
    { name: 'Inventory', icon: Archive, view: 'inventory' as View },
    { name: 'Stock', icon: BarChart3, view: 'stock' as View },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-white shadow-lg transition-all duration-300 z-40 ${sidebarOpen ? 'w-64' : 'w-0 md:w-20'
          }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200 relative">
            <div className={`flex items-center gap-2 overflow-hidden whitespace-nowrap transition-all duration-300 ${sidebarOpen ? 'w-full' : 'w-full justify-center'}`}>
              {sidebarOpen ? (
                <span className="text-blue-600 font-bold text-xl">Invex</span>
              ) : (
                <img
                  src="/images/invex.png"
                  alt="Invex"
                  className="h-10 w-auto object-contain"
                />
              )}
            </div>

            {/* Desktop Hamburger - Attached to sidebar */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`absolute -right-3 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-1.5 shadow-sm hover:bg-gray-50 transition-all z-50 hidden md:flex items-center justify-center ${!sidebarOpen ? 'rotate-180' : ''
                }`}
            >
              <Menu className="w-3 h-3 text-gray-600" />
            </button>

            {/* Mobile Close Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors md:hidden ml-auto"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 overflow-y-auto overflow-x-hidden">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = currentView.startsWith(item.view);
                return (
                  <li key={item.name}>
                    <button
                      onClick={() => onNavigate(item.view)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      title={!sidebarOpen ? item.name : undefined}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className={`transition-opacity duration-200 ${sidebarOpen ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
                        {item.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Settings & Sign Out */}
          <div className="p-4 border-t border-gray-200 space-y-2">

            <button
              onClick={() => signOut()}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
              title={!sidebarOpen ? "Sign Out" : undefined}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              <span className={`transition-opacity duration-200 ${sidebarOpen ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
                Sign Out
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={`transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-20'
          }`}
      >
        {/* Top Bar */}
        <header className="h-16 bg-white shadow-sm border-b border-gray-200 flex items-center justify-between px-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors md:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4 ml-auto">
            <div className="text-right hidden sm:block">
              <div className="text-gray-900 font-medium">user</div>
              <div className="text-gray-500 text-sm">{user?.email}</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium">
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}