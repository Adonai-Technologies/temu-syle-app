import { Home, Search, MessageCircle, ShoppingCart, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const tabs = [
  { icon: Home, label: 'Home', path: '/', badge: 0 },
  { icon: Search, label: 'Search', path: '/search', badge: 0 },
  { icon: MessageCircle, label: 'Messages', path: '/messages', badge: 3 },
  { icon: ShoppingCart, label: 'Cart', path: '/cart', badge: 2 },
  { icon: User, label: 'Account', path: '/account', badge: 0 },
];

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border lg:hidden">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const active = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className="flex flex-col items-center gap-0.5 relative px-3 py-1"
            >
              <div className="relative">
                <tab.icon
                  size={22}
                  className={active ? 'text-primary' : 'text-muted-foreground'}
                />
                {tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-medium ${active ? 'text-primary' : 'text-muted-foreground'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
