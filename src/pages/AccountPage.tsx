import { ChevronRight, LogOut, ShoppingBag, Heart, Clock, Star, MapPin, Bell, Shield, HelpCircle, FileText, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '@/components/AppLayout';

const quickActions = [
  { icon: ShoppingBag, label: 'Orders', count: 12, path: '/orders' },
  { icon: Heart, label: 'Saved', count: 23, path: '/' },
  { icon: Clock, label: 'History', count: 145, path: '/' },
  { icon: Star, label: 'Reviews', count: 34, path: '/' },
];

const menuItems = [
  { icon: Edit, label: 'Edit Profile' },
  { icon: MapPin, label: 'My Addresses' },
  { icon: Bell, label: 'Notifications' },
  { icon: Shield, label: 'Privacy & Security' },
  { icon: HelpCircle, label: 'Help & Support' },
  { icon: FileText, label: 'Terms & Conditions' },
];

const AccountPage = () => {
  const navigate = useNavigate();

  return (
    <AppLayout>
      {/* Profile Header */}
      <header className="gradient-header px-4 pt-6 pb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center text-primary-foreground text-2xl font-bold border-2 border-primary-foreground/40">
            K
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-primary-foreground text-lg font-bold">Kwabena Mensah</h1>
              <span className="text-success text-sm">✓</span>
              <span>👑</span>
            </div>
            <p className="text-primary-foreground/70 text-xs">kwabena@email.com</p>
            <p className="text-primary-foreground/70 text-xs">+233 24 123 4567</p>
          </div>
        </div>
      </header>

      {/* Wallet Card */}
      <div className="mx-4 -mt-4 gradient-wallet rounded-2xl p-4 shadow-card-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-foreground/60 text-xs font-medium">Wallet Balance</p>
            <p className="text-foreground text-2xl font-black">₵250.50</p>
          </div>
          <button className="bg-card text-primary font-bold text-sm px-5 py-2 rounded-full">Top Up</button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-6">
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((a) => (
            <button key={a.label} onClick={() => navigate(a.path)} className="flex flex-col items-center gap-1.5 bg-card rounded-2xl p-3 shadow-card">
              <div className="relative">
                <a.icon size={22} className="text-primary" />
                <span className="absolute -top-2 -right-3 bg-destructive text-destructive-foreground text-[9px] font-bold px-1.5 rounded-full">
                  {a.count}
                </span>
              </div>
              <span className="text-[10px] font-medium text-foreground">{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 mt-6 space-y-1">
        {menuItems.map((item) => (
          <button key={item.label} className="w-full flex items-center gap-3 bg-card rounded-xl px-4 py-3.5 shadow-card">
            <item.icon size={18} className="text-muted-foreground" />
            <span className="text-sm font-medium flex-1 text-left">{item.label}</span>
            <ChevronRight size={16} className="text-muted-foreground" />
          </button>
        ))}
      </div>

      {/* Become Seller */}
      <div className="mx-4 mt-6">
        <button onClick={() => navigate('/seller')} className="w-full gradient-seller text-primary-foreground rounded-2xl p-4 text-left">
          <h3 className="font-bold text-base">🏪 Become a Seller</h3>
          <p className="text-primary-foreground/80 text-xs mt-1">Start earning by selling on AfriCargo</p>
        </button>
      </div>

      {/* Logout */}
      <div className="px-4 mt-6 mb-4">
        <button className="w-full flex items-center justify-center gap-2 text-destructive font-semibold py-3 border border-destructive/20 rounded-full">
          <LogOut size={18} /> Log Out
        </button>
        <p className="text-center text-[10px] text-muted-foreground mt-4">AfriCargo v1.0.0</p>
      </div>
    </AppLayout>
  );
};

export default AccountPage;
