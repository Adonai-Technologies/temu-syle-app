import { Star, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Product } from '@/data/mock';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-card rounded-2xl overflow-hidden shadow-card text-left w-full transition-transform active:scale-[0.98]"
    >
      <div className="relative aspect-square bg-muted">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {product.isFlashSale && (
          <span className="absolute top-2 left-2 gradient-flash text-flash-foreground text-[10px] font-bold px-2 py-0.5 rounded-full animate-flash-badge flex items-center gap-1">
            ⚡ Flash
          </span>
        )}
        {product.isGroupBuy && (
          <span className="absolute top-2 left-2 gradient-group text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            👥 Group
          </span>
        )}
        {product.discount > 0 && (
          <span className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            -{product.discount}%
          </span>
        )}
        {product.stock && product.stock <= 3 && (
          <span className="absolute bottom-2 left-2 bg-destructive/90 text-destructive-foreground text-[10px] font-semibold px-2 py-0.5 rounded-full">
            Only {product.stock} left!
          </span>
        )}
      </div>
      <div className="p-3">
        <p className="text-xs text-foreground font-medium line-clamp-2 leading-tight mb-1.5">
          {product.title}
        </p>
        <div className="flex items-baseline gap-1.5 mb-1">
          <span className="text-price font-black text-lg">₵{product.price.toLocaleString()}</span>
          <span className="text-muted-foreground text-[10px] line-through">
            ₵{product.originalPrice.toLocaleString()}
          </span>
        </div>
        {product.isGroupBuy && product.groupPrice && (
          <span className="text-accent text-[10px] font-bold">
            Group: ₵{product.groupPrice.toLocaleString()}
          </span>
        )}
        <div className="flex items-center gap-1 mt-1">
          <Star size={10} className="text-gold fill-gold" />
          <span className="text-[10px] text-muted-foreground font-medium">
            {product.rating} ({product.reviews})
          </span>
        </div>
        <div className="flex items-center gap-1 mt-1 text-muted-foreground">
          <MapPin size={10} />
          <span className="text-[10px] truncate">{product.location}</span>
        </div>
      </div>
    </button>
  );
};

export default ProductCard;
