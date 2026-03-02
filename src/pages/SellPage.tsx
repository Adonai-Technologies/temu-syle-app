import { useState } from 'react';
import { ArrowLeft, Camera, ChevronRight, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { categories, ghanaRegions } from '@/data/mock';

const SellPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [title, setTitle] = useState('');
  const [condition, setCondition] = useState<'New' | 'Used'>('New');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [negotiable, setNegotiable] = useState(true);
  const [region, setRegion] = useState('Greater Accra');

  const progress = (step / 3) * 100;

  return (
    <div className="max-w-3xl mx-auto min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)}>
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold">Post Ad</h1>
        </div>
        {/* Progress Bar */}
        <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full gradient-primary rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex justify-between mt-1.5">
          {['Category & Photos', 'Details', 'Price & Location'].map((l, i) => (
            <span key={i} className={`text-[10px] font-medium ${i + 1 <= step ? 'text-primary' : 'text-muted-foreground'}`}>{l}</span>
          ))}
        </div>
      </header>

      <div className="px-4 py-4">
        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-bold mb-3">Choose Category</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCategory(c.id)}
                    className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-colors ${c.id === category ? 'border-primary bg-primary/5' : 'border-border'}`}
                  >
                    <span className="text-xl">{c.emoji}</span>
                    <span className="text-sm font-medium">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-bold mb-3">Add Photos <span className="text-muted-foreground font-normal text-sm">(up to 8)</span></h2>
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <button key={i} className="aspect-square rounded-xl border-2 border-dashed border-border flex items-center justify-center bg-muted/50 hover:border-primary transition-colors">
                    <Camera size={20} className="text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. iPhone 14 Pro Max 256GB"
                maxLength={80}
                className="w-full mt-1 bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
              />
              <span className="text-[10px] text-muted-foreground mt-1 block text-right">{title.length}/80</span>
            </div>
            <div>
              <label className="text-sm font-semibold">Condition</label>
              <div className="flex gap-2 mt-1">
                {(['New', 'Used'] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setCondition(c)}
                    className={`flex-1 py-2.5 rounded-full text-sm font-semibold border-2 transition-colors ${c === condition ? 'border-primary text-primary bg-primary/5' : 'border-border text-muted-foreground'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your product..."
                maxLength={500}
                rows={4}
                className="w-full mt-1 bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary resize-none"
              />
              <span className="text-[10px] text-muted-foreground mt-1 block text-right">{description.length}/500</span>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold">Price (₵)</label>
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                type="number"
                className="w-full mt-1 bg-muted rounded-xl px-4 py-3 text-2xl font-black text-price outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={negotiable} onChange={(e) => setNegotiable(e.target.checked)} className="accent-primary w-5 h-5" />
              <span className="text-sm font-medium">Price is negotiable</span>
            </label>
            <div>
              <label className="text-sm font-semibold">Region</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full mt-1 bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
              >
                {ghanaRegions.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold">Location</label>
              <div className="flex items-center gap-2 mt-1">
                <input placeholder="e.g. East Legon, Accra" className="flex-1 bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
                <button className="bg-primary/10 text-primary p-3 rounded-xl"><MapPin size={18} /></button>
              </div>
            </div>

            {/* Boost Upsell */}
            <div className="gradient-wallet rounded-2xl p-4 mt-4">
              <h3 className="text-foreground font-bold text-sm">⚡ Boost Your Listing</h3>
              <p className="text-foreground/70 text-xs mt-1">Get 10x more views for just ₵5/day</p>
              <button className="mt-2 bg-card text-primary font-bold text-sm px-4 py-2 rounded-full">Boost Now</button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3">
        <div className="max-w-3xl mx-auto flex gap-3">
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="flex-1 border-2 border-border text-foreground font-bold py-3 rounded-full">
              Back
            </button>
          )}
          <button
            onClick={() => step < 3 ? setStep(step + 1) : navigate('/')}
            className="flex-1 gradient-primary text-primary-foreground font-bold py-3 rounded-full shadow-button"
          >
            {step < 3 ? 'Continue' : 'Publish Ad'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellPage;
