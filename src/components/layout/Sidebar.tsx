import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calculator,
  Truck,
  Package, 
  Users, 
  FileText, 
  Settings,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Quotes', href: '/quotes', icon: Calculator },
  { name: 'Dispatches', href: '/dispatches', icon: Truck },
  { name: 'Carriers', href: '/carriers', icon: Package },
  { name: 'Customers', href: '/customers', icon: Users },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex h-screen w-64 flex-col bg-white border-r border-gray-200">
      <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-6">
        <div className="relative">
          <Truck className="h-8 w-8 text-blue-600" />
          <Sparkles className="h-3 w-3 text-amber-500 absolute -top-1 -right-1" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">FreightFlow</h1>
          <p className="text-xs text-gray-500">Pro • AI-Powered</p>
        </div>
      </div>
      
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
