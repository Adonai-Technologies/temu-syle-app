import { ArrowLeft, Users, Package, ShoppingBag, DollarSign, UserCheck, AlertTriangle, BarChart3, Megaphone, Settings, TrendingUp, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const metrics = [
  { label: 'Users', value: '45,234', growth: '+12%', icon: Users, bg: 'bg-primary/10', text: 'text-primary' },
  { label: 'Products', value: '12,456', growth: '+8%', icon: Package, bg: 'bg-secondary/10', text: 'text-secondary' },
  { label: 'Orders', value: '8,934', growth: '+15%', icon: ShoppingBag, bg: 'bg-success/10', text: 'text-success' },
  { label: 'GMV', value: '₵1.2M', growth: '+22%', icon: DollarSign, bg: 'bg-price/10', text: 'text-price' },
];

const alerts = [
  { label: 'Active Disputes', count: 23 },
  { label: 'Pending Approvals', count: 45 },
];

const quickActions = [
  { icon: Users, label: 'Users' },
  { icon: UserCheck, label: 'Approvals' },
  { icon: AlertTriangle, label: 'Disputes' },
  { icon: BarChart3, label: 'Analytics' },
  { icon: Megaphone, label: 'Promotions' },
  { icon: Settings, label: 'Settings' },
];

const activities = [
  { text: 'New seller "Ama Serwaa" registered', time: '2 min ago' },
  { text: 'Order #MAB-8934 marked as shipped', time: '15 min ago' },
  { text: 'Dispute #D-234 resolved', time: '1 hr ago' },
  { text: 'Product flagged for review', time: '2 hrs ago' },
];

const services = [
  { name: 'API Server', uptime: '99.9%' },
  { name: 'Database', uptime: '99.8%' },
  { name: 'Payment Gateway', uptime: '99.9%' },
  { name: 'CDN', uptime: '100%' },
];

const AdminPanel = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto min-h-screen bg-background pb-8">
      <header className="gradient-header px-4 pt-4 pb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)}><ArrowLeft size={20} className="text-primary-foreground" /></button>
          <h1 className="text-lg font-bold text-primary-foreground">Admin Panel</h1>
        </div>
      </header>

      {/* Metrics */}
      <div className="px-4 -mt-3">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {metrics.map((m) => (
            <div key={m.label} className={`${m.bg} rounded-2xl p-4`}>
              <div className="flex items-center justify-between mb-1">
                <m.icon size={18} className={m.text} />
                <span className="text-success text-xs font-bold flex items-center gap-0.5">
                  <TrendingUp size={12} /> {m.growth}
                </span>
              </div>
              <p className={`${m.text} text-xl font-black`}>{m.value}</p>
              <p className="text-xs text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts */}
      <div className="mx-4 mt-4 bg-destructive/5 border border-destructive/20 rounded-2xl p-4">
        <h3 className="font-bold text-sm text-destructive mb-2">⚠️ Alerts</h3>
        <div className="space-y-2">
          {alerts.map((a) => (
            <div key={a.label} className="flex items-center justify-between">
              <span className="text-sm">{a.label}</span>
              <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-0.5 rounded-full">{a.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <section className="px-4 mt-6">
        <h3 className="font-bold mb-3">Quick Actions</h3>
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((a) => (
            <button key={a.label} className="bg-card rounded-2xl p-4 shadow-card flex flex-col items-center gap-2">
              <a.icon size={22} className="text-primary" />
              <span className="text-xs font-medium">{a.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="px-4 mt-6">
        <h3 className="font-bold mb-3">Recent Activity</h3>
        <div className="space-y-2">
          {activities.map((a, i) => (
            <div key={i} className="bg-card rounded-xl px-4 py-3 shadow-card flex items-start gap-3">
              <Activity size={14} className="text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-sm">{a.text}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* System Status */}
      <section className="px-4 mt-6">
        <h3 className="font-bold mb-3">System Status</h3>
        <div className="space-y-2">
          {services.map((s) => (
            <div key={s.name} className="bg-card rounded-xl px-4 py-3 shadow-card flex items-center justify-between">
              <span className="text-sm font-medium">{s.name}</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-success" />
                <span className="text-xs font-semibold text-success">{s.uptime}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminPanel;
