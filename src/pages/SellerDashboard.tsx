import { ArrowLeft, Plus, BarChart3, Star, MessageCircle, Clock, TrendingUp, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { products } from '@/data/mock';

const stats = [
  { label: "Today's Sales", value: '₵12,450', bg: 'bg-success/10', text: 'text-success', icon: '📈' },
  { label: 'This Week', value: '₵67,200', bg: 'bg-primary/10', text: 'text-primary', icon: '📊' },
  { label: 'This Month', value: '₵234,500', bg: 'bg-secondary/10', text: 'text-secondary', icon: '💰' },
  { label: 'Active Listings', value: '45', bg: 'bg-price/10', text: 'text-price', icon: '📦' },
];

const metrics = [
  { label: 'Rating', value: '4.9', icon: Star, extra: '⭐⭐⭐⭐⭐' },
  { label: 'Reviews', value: '1,245', icon: MessageCircle },
  { label: 'Response Rate', value: '98%', icon: Clock, good: true },
  { label: 'Ships on Time', value: '95%', icon: TrendingUp, good: true },
];

const SellerDashboard = () => {
  const navigate = useNavigate();
  const myListings = products.slice(0, 4);

  return (
    <div className="max-w-5xl mx-auto min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="gradient-header px-4 pt-4 pb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)}><ArrowLeft size={20} className="text-primary-foreground" /></button>
          <h1 className="text-lg font-bold text-primary-foreground">Seller Dashboard</h1>
        </div>
      </header>

      {/* Stats */}
      <div className="px-4 -mt-3">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((s) => (
            <div key={s.label} className={`${s.bg} rounded-2xl p-4`}>
              <span className="text-xl">{s.icon}</span>
              <p className={`${s.text} text-xl font-black mt-1`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3 px-4 mt-4">
        <button onClick={() => navigate('/sell')} className="flex-1 gradient-primary text-primary-foreground font-bold text-sm py-3 rounded-full flex items-center justify-center gap-2 shadow-button">
          <Plus size={16} /> Add Product
        </button>
        <button className="flex-1 bg-card text-foreground font-semibold text-sm py-3 rounded-full border border-border flex items-center justify-center gap-2">
          <BarChart3 size={16} /> Analytics
        </button>
      </div>

      {/* Pending Orders */}
      <div className="mx-4 mt-4 bg-destructive/5 border border-destructive/20 rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm">Pending Orders</h3>
            <p className="text-xs text-muted-foreground">Needs your attention</p>
          </div>
          <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2.5 py-1 rounded-full">12 new</span>
        </div>
      </div>

      {/* Active Listings */}
      <section className="px-4 mt-6">
        <h3 className="font-bold mb-3">Active Listings</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {myListings.map((p) => (
            <div key={p.id} className="bg-card rounded-2xl overflow-hidden shadow-card relative">
              <img src={p.image} alt="" className="w-full aspect-square object-cover" />
              <div className="p-2">
                <p className="text-xs font-medium line-clamp-1">{p.title}</p>
                <p className="text-price font-black text-sm">₵{p.price.toLocaleString()}</p>
              </div>
              <button className="absolute top-2 right-2 bg-card/80 backdrop-blur p-1.5 rounded-full">
                <Edit size={12} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Performance */}
      <section className="px-4 mt-6">
        <h3 className="font-bold mb-3">Performance</h3>
        <div className="space-y-2">
          {metrics.map((m) => (
            <div key={m.label} className="bg-card rounded-xl px-4 py-3 flex items-center gap-3 shadow-card">
              <m.icon size={18} className="text-primary" />
              <span className="text-sm font-medium flex-1">{m.label}</span>
              <span className="font-bold text-sm">{m.value}</span>
              {m.good && <span className="text-success text-xs">✓</span>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SellerDashboard;
