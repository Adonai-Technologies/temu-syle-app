import { useState } from 'react';
import { ArrowLeft, Search, SlidersHorizontal, X } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AppLayout from '@/components/AppLayout';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/mock';

const sortOptions = ['Relevance', 'Price: Low', 'Price: High', 'Newest', 'Distance'];

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [sortBy, setSortBy] = useState('Relevance');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [negotiableOnly, setNegotiableOnly] = useState(false);

  const filtered = products.filter((p) => {
    if (selectedCategory && p.category !== selectedCategory) return false;
    if (query && !p.title.toLowerCase().includes(query.toLowerCase())) return false;
    if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
    if (negotiableOnly && !p.negotiable) return false;
    return true;
  });

  const activeFilters = [selectedCategory, negotiableOnly, priceRange[0] > 0 || priceRange[1] < 100000].filter(Boolean).length;

  return (
    <AppLayout>
      {/* Sticky Search Header */}
      <header className="sticky top-0 z-30 bg-card border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate(-1)}><ArrowLeft size={20} className="text-foreground" /></button>
          <div className="flex-1 flex items-center gap-2 bg-muted rounded-full px-4 py-2">
            <Search size={16} className="text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="bg-transparent text-sm text-foreground outline-none w-full placeholder:text-muted-foreground"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="relative p-2"
          >
            <SlidersHorizontal size={20} className="text-foreground" />
            {activeFilters > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {activeFilters}
              </span>
            )}
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setSelectedCategory('')}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${!selectedCategory ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id === selectedCategory ? '' : c.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${c.id === selectedCategory ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex gap-2 mt-2 overflow-x-auto scrollbar-none">
          {sortOptions.map((s) => (
            <button
              key={s}
              onClick={() => setSortBy(s)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap border transition-colors ${s === sortBy ? 'border-primary text-primary' : 'border-border text-muted-foreground'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </header>

      {/* Filters Drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 bg-foreground/50" onClick={() => setShowFilters(false)}>
          <div
            className="absolute bottom-0 left-0 right-0 max-w-xl mx-auto bg-card rounded-t-3xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Filters</h3>
              <button onClick={() => setShowFilters(false)}><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-foreground">Price Range</label>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-muted-foreground">₵0</span>
                  <input
                    type="range"
                    min={0}
                    max={100000}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                    className="flex-1 accent-primary"
                  />
                  <span className="text-xs text-muted-foreground">₵{priceRange[1].toLocaleString()}</span>
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={negotiableOnly}
                  onChange={(e) => setNegotiableOnly(e.target.checked)}
                  className="accent-primary w-4 h-4"
                />
                <span className="text-sm font-medium">Negotiable only</span>
              </label>
              <button
                onClick={() => setShowFilters(false)}
                className="w-full gradient-primary text-primary-foreground font-bold py-3 rounded-full"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="px-4 py-4">
        <p className="text-xs text-muted-foreground mb-3">{filtered.length} products found</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-2">🔍</p>
            <p className="text-muted-foreground font-medium">No products found</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default SearchPage;
