import { useState } from 'react';
import { ArrowLeft, Package, Truck, CheckCircle, Clock, MessageCircle, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { orders } from '@/data/mock';

const tabs = ['All', 'Processing', 'Shipped', 'Delivered'];

const statusConfig: Record<string, { color: string; icon: any }> = {
  Processing: { color: 'bg-warning text-foreground', icon: Clock },
  Shipped: { color: 'bg-primary/10 text-primary', icon: Truck },
  Delivered: { color: 'bg-success/10 text-success', icon: CheckCircle },
};

const OrdersPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const filtered = activeTab === 'All' ? orders : orders.filter((o) => o.status === activeTab);

  return (
    <div className="max-w-4xl mx-auto min-h-screen bg-background pb-8">
      <header className="sticky top-0 z-30 bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <h1 className="text-lg font-bold">My Orders</h1>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-none">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${t === activeTab ? 'gradient-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="px-4 space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
        {filtered.map((order) => {
          const sc = statusConfig[order.status] || statusConfig.Processing;
          return (
            <div key={order.id} className="bg-card rounded-2xl p-4 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-muted-foreground">{order.orderNumber}</span>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${sc.color}`}>
                  {order.status}
                </span>
              </div>
              <div className="flex gap-3">
                <img src={order.product.image} alt="" className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium line-clamp-1">{order.product.title}</p>
                  <p className="text-price font-black text-lg mt-0.5">₵{order.total.toLocaleString()}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    Ordered: {order.date} {order.trackingNumber && `· ${order.trackingNumber}`}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                {order.status === 'Shipped' && (
                  <button className="flex-1 bg-primary/10 text-primary text-xs font-semibold py-2 rounded-full flex items-center justify-center gap-1">
                    <Truck size={14} /> Track
                  </button>
                )}
                <button className="flex-1 bg-muted text-foreground text-xs font-semibold py-2 rounded-full flex items-center justify-center gap-1">
                  <MessageCircle size={14} /> Contact
                </button>
                {order.status === 'Delivered' && (
                  <button className="flex-1 gradient-primary text-primary-foreground text-xs font-semibold py-2 rounded-full flex items-center justify-center gap-1">
                    <Star size={14} /> Review
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-2">📦</p>
            <p className="text-muted-foreground font-medium">No orders yet</p>
            <button onClick={() => navigate('/')} className="mt-4 gradient-primary text-primary-foreground font-bold px-6 py-2.5 rounded-full text-sm">
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
