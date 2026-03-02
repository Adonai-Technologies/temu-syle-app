import { useState, useEffect } from 'react';
import { MapPin, Search, Camera, ChevronRight, Star, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '@/components/AppLayout';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/mock';

const CountdownTimer = () => {
  const [time, setTime] = useState({ h: 2, m: 34, s: 56 });
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => {
        let { h, m, s } = t;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  const pad = (n: number) => n.toString().padStart(2, '0');
  return (
    <div className="flex items-center gap-1">
      {[pad(time.h), pad(time.m), pad(time.s)].map((v, i) => (
        <span key={i} className="flex items-center gap-1">
          <span className="bg-foreground text-card text-xs font-bold px-1.5 py-0.5 rounded">{v}</span>
          {i < 2 && <span className="text-card font-bold">:</span>}
        </span>
      ))}
    </div>
  );
};

const Index = () => {
  const navigate = useNavigate();
  const flashProducts = products.filter((p) => p.isFlashSale);
  const groupProducts = products.filter((p) => p.isGroupBuy);

  return (
    <AppLayout>
      {/* Top Bar */}
      <header className="gradient-header px-4 pt-3 pb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-primary-foreground/90">
            <MapPin size={14} />
            <span className="text-xs font-medium">Accra, Ghana</span>
          </div>
          <span className="text-primary-foreground text-sm font-bold tracking-wide">AfriCargo</span>
        </div>
        <div
          onClick={() => navigate('/search')}
          className="flex items-center gap-2 bg-card rounded-full px-4 py-2.5 cursor-pointer"
        >
          <Search size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground flex-1">Search products...</span>
          <Camera size={16} className="text-muted-foreground" />
        </div>
      </header>

      {/* Mega Deal Banner */}
      <section className="mx-4 mt-4 gradient-primary rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <h2 className="text-primary-foreground text-2xl font-black mb-1">🔥 MEGA DEALS</h2>
        <p className="text-primary-foreground/80 text-sm font-medium mb-3">Up to 70% off everything!</p>
        <div className="flex items-center gap-2">
          <span className="text-primary-foreground text-xs font-semibold">Ends in</span>
          <CountdownTimer />
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-foreground">Categories</h3>
          <button className="text-xs text-primary font-semibold flex items-center">
            See All <ChevronRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/search?category=${cat.id}`)}
              className="flex flex-col items-center gap-1.5"
            >
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center text-2xl shadow-card">
                {cat.emoji}
              </div>
              <span className="text-[10px] font-medium text-foreground">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="mt-6">
        <div className="flex items-center justify-between px-4 mb-3">
          <div className="flex items-center gap-2">
            <span className="gradient-flash text-secondary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full animate-flash-badge">
              ⚡ Flash Sale
            </span>
            <CountdownTimer />
          </div>
          <button className="text-xs text-primary font-semibold flex items-center">
            All <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 px-4 overflow-x-auto pb-2 scrollbar-none">
          {flashProducts.map((p) => (
            <div key={p.id} className="min-w-[160px]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Group Buy */}
      <section className="mt-6">
        <div className="flex items-center justify-between px-4 mb-3">
          <span className="gradient-group text-accent-foreground text-[10px] font-bold px-2.5 py-1 rounded-full">
            👥 Group Buy
          </span>
          <button className="text-xs text-primary font-semibold flex items-center">
            All <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 px-4 overflow-x-auto pb-2 scrollbar-none">
          {groupProducts.map((p) => (
            <div key={p.id} className="min-w-[160px]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Near You */}
      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-foreground">📍 Near You</h3>
          <button className="text-xs text-primary font-semibold flex items-center">
            See All <ChevronRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="px-4 mt-6 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-foreground">🔥 Trending</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {products.slice(2).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Floating Sell Button */}
      <button
        onClick={() => navigate('/sell')}
        className="fixed bottom-24 right-4 z-40 gradient-primary text-primary-foreground w-14 h-14 rounded-full shadow-button flex items-center justify-center animate-wiggle lg:hidden"
      >
        <Plus size={24} />
      </button>
    </AppLayout>
  );
};

export default Index;
