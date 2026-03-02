import { useState } from 'react';
import { ArrowLeft, Minus, Plus, Trash2, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { products, type CartItem } from '@/data/mock';

const initialCart: CartItem[] = [
  { product: products[0], quantity: 1 },
  { product: products[2], quantity: 2 },
];

const CartPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartItem[]>(initialCart);
  const [promo, setPromo] = useState('');

  const updateQty = (id: string, delta: number) => {
    setCart((c) => c.map((item) => item.product.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  };
  const remove = (id: string) => setCart((c) => c.filter((item) => item.product.id !== id));

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const delivery = 25;
  const total = subtotal + delivery;

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <p className="text-6xl mb-4">🛒</p>
        <p className="text-lg font-bold text-foreground mb-2">Your cart is empty</p>
        <p className="text-sm text-muted-foreground mb-6">Start shopping to add items</p>
        <button onClick={() => navigate('/')} className="gradient-primary text-primary-foreground font-bold px-8 py-3 rounded-full shadow-button">
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto min-h-screen bg-background pb-48">
      <header className="sticky top-0 z-30 bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <h1 className="text-lg font-bold">Cart ({cart.length})</h1>
      </header>

      <div className="px-4 py-4 space-y-3">
        {cart.map((item) => (
          <div key={item.product.id} className="bg-card rounded-2xl p-3 shadow-card flex gap-3">
            <img src={item.product.image} alt={item.product.title} className="w-20 h-20 rounded-xl object-cover" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground line-clamp-2">{item.product.title}</p>
              <p className="text-[10px] text-muted-foreground">{item.product.seller}</p>
              <p className="text-price font-black text-lg mt-1">₵{item.product.price.toLocaleString()}</p>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2 bg-muted rounded-full">
                  <button onClick={() => updateQty(item.product.id, -1)} className="p-1.5"><Minus size={14} /></button>
                  <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                  <button onClick={() => updateQty(item.product.id, 1)} className="p-1.5"><Plus size={14} /></button>
                </div>
                <button onClick={() => remove(item.product.id)} className="text-destructive p-1.5"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}

        {/* Promo */}
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 bg-muted rounded-full px-4 py-2.5">
            <Tag size={16} className="text-muted-foreground" />
            <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo code" className="bg-transparent text-sm outline-none w-full" />
          </div>
          <button className="gradient-primary text-primary-foreground font-bold text-sm px-5 rounded-full">Apply</button>
        </div>
      </div>

      {/* Order Summary */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-2 mb-3">
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">₵{subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Delivery</span><span className="font-semibold">₵{delivery}</span></div>
            <div className="flex justify-between text-base border-t border-border pt-2"><span className="font-bold">Total</span><span className="text-price font-black text-xl">₵{total.toLocaleString()}</span></div>
          </div>
          <button onClick={() => navigate('/checkout')} className="w-full gradient-primary text-primary-foreground font-bold py-3.5 rounded-full shadow-button text-base">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
