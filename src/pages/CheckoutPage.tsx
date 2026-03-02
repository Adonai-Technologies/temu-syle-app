import { useState } from 'react';
import { ArrowLeft, CreditCard, Smartphone, Banknote, Loader2, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ghanaRegions } from '@/data/mock';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [region, setRegion] = useState('Greater Accra');
  const [city, setCity] = useState('');
  const [landmark, setLandmark] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('momo');
  const [momoProvider, setMomoProvider] = useState('mtn');
  const [momoNumber, setMomoNumber] = useState('');
  const [processing, setProcessing] = useState(false);

  const total = 5285;

  const handlePlaceOrder = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      navigate('/orders');
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto min-h-screen bg-background pb-32">
      <header className="sticky top-0 z-30 bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <h1 className="text-lg font-bold">Checkout</h1>
      </header>

      <div className="px-4 py-4 space-y-6 lg:grid lg:grid-cols-2 lg:gap-8">
        {/* Delivery Info */}
        <section>
          <h2 className="font-bold text-base mb-3">📦 Delivery Details</h2>
          <div className="space-y-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number" type="tel" className="w-full bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Delivery Address" className="w-full bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary">
              {ghanaRegions.map((r) => <option key={r}>{r}</option>)}
            </select>
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City / Town" className="w-full bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <input value={landmark} onChange={(e) => setLandmark(e.target.value)} placeholder="Nearest Landmark" className="w-full bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
          </div>
        </section>

        {/* Payment */}
        <section>
          <h2 className="font-bold text-base mb-3">💳 Payment Method</h2>
          <div className="space-y-2">
            {[
              { id: 'momo', icon: Smartphone, label: 'Mobile Money', desc: 'MTN, Telecel, AirtelTigo' },
              { id: 'card', icon: CreditCard, label: 'Debit/Credit Card', desc: 'Visa, Mastercard' },
              { id: 'cod', icon: Banknote, label: 'Cash on Delivery', desc: 'Pay when delivered' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setPaymentMethod(m.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-colors ${m.id === paymentMethod ? 'border-primary bg-primary/5' : 'border-border'}`}
              >
                <m.icon size={20} className={m.id === paymentMethod ? 'text-primary' : 'text-muted-foreground'} />
                <div className="text-left">
                  <span className="text-sm font-semibold block">{m.label}</span>
                  <span className="text-[10px] text-muted-foreground">{m.desc}</span>
                </div>
              </button>
            ))}
          </div>

          {paymentMethod === 'momo' && (
            <div className="mt-3 space-y-3">
              <div className="flex gap-2">
                {[
                  { id: 'mtn', label: 'MTN', color: 'bg-yellow-400' },
                  { id: 'telecel', label: 'Telecel', color: 'bg-red-500' },
                  { id: 'airtel', label: 'AirtelTigo', color: 'bg-blue-500' },
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setMomoProvider(p.id)}
                    className={`flex-1 py-2 rounded-full text-xs font-bold border-2 transition-colors ${p.id === momoProvider ? 'border-primary text-primary' : 'border-border text-muted-foreground'}`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <input value={momoNumber} onChange={(e) => setMomoNumber(e.target.value)} placeholder="MoMo Number" type="tel" className="w-full bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            </div>
          )}
        </section>

        {/* Summary */}
        <section className="bg-card rounded-2xl p-4 shadow-card">
          <h3 className="font-bold text-sm mb-2">Order Summary</h3>
          <div className="space-y-1.5">
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>₵5,260</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Delivery</span><span>₵25</span></div>
            <div className="flex justify-between text-base border-t border-border pt-2 mt-2"><span className="font-bold">Total</span><span className="text-price font-black text-xl">₵{total.toLocaleString()}</span></div>
          </div>
        </section>

        {/* Security */}
        <div className="flex items-center justify-center gap-1.5 text-muted-foreground">
          <Shield size={14} />
          <span className="text-[10px]">Secured by Paystack</span>
        </div>
      </div>

      {/* Place Order */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <button onClick={handlePlaceOrder} className="w-full gradient-primary text-primary-foreground font-bold py-3.5 rounded-full shadow-button text-base">
            Place Order - ₵{total.toLocaleString()}
          </button>
        </div>
      </div>

      {/* Processing Modal */}
      {processing && (
        <div className="fixed inset-0 z-[100] bg-foreground/50 flex items-center justify-center">
          <div className="bg-card rounded-3xl p-8 text-center mx-4">
            <Loader2 size={48} className="text-primary mx-auto animate-spin mb-4" />
            <p className="font-bold text-lg">Processing Payment...</p>
            <p className="text-sm text-muted-foreground mt-1">Please don't close this page</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
