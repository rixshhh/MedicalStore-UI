import { ChartLine, CircleAlert, House, Pill, ShoppingCart, Tag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: House, label: 'Dashboard' },
    { path: '/medicines', icon: Pill, label: 'Medicines' },
    { path: '/medicine-types', icon: Tag, label: 'Categories' },
    { path: '/pos', icon: ShoppingCart, label: 'Point of Sale' },
    { path: '/sales', icon: ChartLine, label: 'Sales Report' },
    { path: '/low-stock', icon: CircleAlert, label: 'Low Stock' },
  ];
  
  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };
  
  return (
    <div className="h-screen w-64 bg-stone-900 flex flex-col py-6">
      
      <div className="px-6 mb-8">
        <h1 className="text-xl font-bold text-white">
          Medical Store
        </h1>
        <p className="text-xs text-stone-400 mt-1">
          Management System
        </p>
      </div>
      
      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium
                transition-all duration-200
                ${
                  active
                    ? 'bg-emerald-600 text-white'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }
              `}
            >
              <Icon size={20} weight={active ? 'fill' : 'regular'} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

    </div>
  );
};

export default Sidebar;