import { useState } from 'react';
import { ArrowLeft, Share2, Heart, Star, MapPin, Eye, Clock, Shield, AlertTriangle, Phone, MessageCircle, ChevronRight, ShoppingCart } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/mock';

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = products.find((p) => p.id === id) || products[0];
  const [currentImage, setCurrentImage] = useState(0);
  const [liked, setLiked] = useState(false);
  const similar = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-5xl mx-auto min-h-screen bg-background pb-24">
      {/* Image Gallery */}
      <div className="lg:flex lg:gap-8 lg:px-4 lg:pt-4">
      <div className="relative lg:w-1/2 lg:sticky lg:top-0 lg:self-start">
        <div className="aspect-square bg-muted overflow-hidden lg:rounded-2xl">
          <img src={product.images[currentImage]} alt={product.title} className="w-full h-full object-cover" />
        </div>
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 bg-card/80 backdrop-blur rounded-full p-2">
          <ArrowLeft size={20} />
        </button>
        <div className="absolute top-4 right-4 flex gap-2">
        <button onClick={() => setLiked(!liked)} className="bg-card/80 backdrop-blur rounded-full p-2">
            <Heart size={20} className={liked ? 'fill-destructive text-destructive' : ''} />
          </button>
          <button className="bg-card/80 backdrop-blur rounded-full p-2">
            <Share2 size={20} />
          </button>
        </div>
        {product.discount > 0 && (
          <span className="absolute top-16 left-4 bg-destructive text-destructive-foreground text-sm font-black px-3 py-1.5 rounded-xl">
            -{product.discount}%
          </span>
        )}
        {product.isFlashSale && (
          <span className="absolute bottom-4 left-4 gradient-flash text-secondary-foreground text-xs font-bold px-3 py-1.5 rounded-full animate-flash-badge">
            ⚡ Flash Sale
          </span>
        )}
        {product.isGroupBuy && (
          <span className="absolute bottom-4 left-4 gradient-group text-accent-foreground text-xs font-bold px-3 py-1.5 rounded-full">
            👥 Group Buy
          </span>
        )}
        {/* Dots */}
        <div className="absolute bottom-4 right-4 flex gap-1.5">
          {product.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImage(i)}
              className={`w-2 h-2 rounded-full transition-colors ${i === currentImage ? 'bg-primary' : 'bg-card/60'}`}
            />
          ))}
        </div>
      </div>

      <div className="lg:w-1/2">
      {/* Price Section */}
      <div className="px-4 pt-4">
        <div className="flex items-baseline gap-2">
          <span className="text-price-xl text-price">₵{product.price.toLocaleString()}</span>
          <span className="text-muted-foreground text-sm line-through">₵{product.originalPrice.toLocaleString()}</span>
          <span className="text-destructive text-xs font-bold">Save ₵{(product.originalPrice - product.price).toLocaleString()}</span>
        </div>
        {product.isGroupBuy && product.groupPrice && (
          <p className="text-accent text-sm font-bold mt-1">👥 Group price: ₵{product.groupPrice.toLocaleString()}</p>
        )}
        <div className="flex items-center gap-2 mt-2">
          <span className="bg-success/10 text-success text-xs font-semibold px-2 py-0.5 rounded-full">{product.condition}</span>
          {product.negotiable && (
            <span className="bg-secondary/10 text-secondary text-xs font-semibold px-2 py-0.5 rounded-full animate-pulse-slow">💬 Negotiable</span>
          )}
          {product.stock && product.stock <= 3 && (
            <span className="text-destructive text-xs font-bold">Only {product.stock} left!</span>
          )}
        </div>
        <h1 className="text-lg font-bold text-foreground mt-3">{product.title}</h1>
      </div>

      {/* Seller Card */}
      <div className="mx-4 mt-4 bg-card rounded-2xl p-4 shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
            {product.seller[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm">{product.seller}</span>
              {product.sellerVerified && <span className="text-success text-xs">✓</span>}
              {product.sellerPremium && <span>👑</span>}
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <Star size={12} className="text-gold fill-gold" />
              <span className="text-xs font-semibold">{product.sellerRating}</span>
              <span className="text-xs text-muted-foreground">({product.sellerReviews} reviews)</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 mt-3">
          <button className="flex-1 bg-success text-success-foreground font-semibold text-sm py-2.5 rounded-full flex items-center justify-center gap-1.5">
            <MessageCircle size={16} /> Chat Seller
          </button>
          <button className="flex-1 bg-primary/10 text-primary font-semibold text-sm py-2.5 rounded-full flex items-center justify-center gap-1.5">
            <Phone size={16} /> Call Seller
          </button>
        </div>
      </div>

      {/* Location */}
      <div className="mx-4 mt-4 flex items-center gap-2 text-muted-foreground">
        <MapPin size={16} />
        <span className="text-sm">{product.location}</span>
      </div>

      {/* Description */}
      <div className="px-4 mt-4">
        <h3 className="font-bold text-sm mb-2">Description</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 px-4 mt-4 text-muted-foreground">
        <span className="flex items-center gap-1 text-xs"><Eye size={14} /> {product.views.toLocaleString()} views</span>
        <span className="flex items-center gap-1 text-xs"><Heart size={14} /> {product.likes} likes</span>
        <span className="flex items-center gap-1 text-xs"><Clock size={14} /> 2 days ago</span>
      </div>

      {/* Safety Tips */}
      <div className="mx-4 mt-4 bg-warning/10 border border-warning/30 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Shield size={16} className="text-warning" />
          <span className="text-sm font-bold">Safety Tips</span>
        </div>
        <ul className="space-y-1 text-xs text-muted-foreground">
          <li>• Meet in a public place</li>
          <li>• Don't pay in advance</li>
          <li>• Inspect the product before paying</li>
          <li>• Use secure payment methods</li>
        </ul>
      </div>

      {/* Report */}
      <div className="flex gap-2 px-4 mt-4">
        <button className="flex items-center gap-1 text-xs text-muted-foreground">
          <AlertTriangle size={14} /> Report
        </button>
      </div>

      </div>
      </div>

      {/* Similar Products */}
      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold">Similar Products</h3>
          <button className="text-xs text-primary font-semibold flex items-center">All <ChevronRight size={14} /></button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {similar.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border px-4 py-3">
        <div className="max-w-5xl mx-auto flex gap-3">
          <button
            onClick={() => navigate('/cart')}
            className="flex-1 border-2 border-primary text-primary font-bold py-3 rounded-full flex items-center justify-center gap-2"
          >
            <ShoppingCart size={18} /> Add to Cart
          </button>
          <button className="flex-1 gradient-primary text-primary-foreground font-bold py-3 rounded-full shadow-button">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
