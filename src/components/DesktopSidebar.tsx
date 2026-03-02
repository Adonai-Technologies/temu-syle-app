import { Home, Search, MessageCircle, ShoppingCart, User, Store, BarChart3, Shield } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Search, label: 'Search', path: '/search' },
  { icon: MessageCircle, label: 'Messages', path: '/messages', badge: 3 },
  { icon: ShoppingCart, label: 'Cart', path: '/cart', badge: 2 },
  { icon: User, label: 'Account', path: '/account' },
  { icon: Store, label: 'Sell', path: '/sell' },
  { icon: BarChart3, label: 'Seller Dashboard', path: '/seller' },
  { icon: Shield, label: 'Admin', path: '/admin' },
];

const DesktopSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-0 h-screen bg-card border-r border-border z-40">
      <div className="gradient-header px-6 py-5">
        <span className="text-primary-foreground text-xl font-black tracking-wide">AfriCargo</span>
        <p className="text-primary-foreground/70 text-xs mt-0.5">Ghana's Marketplace</p>
      </div>
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'bg-primary/10 text-primary font-semibold'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <div className="relative">
                <item.icon size={20} />
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-destructive text-destructive-foreground text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="px-4 py-4 border-t border-border">
        <p className="text-[10px] text-muted-foreground text-center">AfriCargo v1.0.0</p>
      </div>
    </aside>
  );
};

export default DesktopSidebar;
