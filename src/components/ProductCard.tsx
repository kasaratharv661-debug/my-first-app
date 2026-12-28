import { Heart } from 'lucide-react';
import { formatINR } from '../data/catalog';
import type { Product } from '../types/store';
import { BoutiqueImage } from './BoutiqueImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onQuickView: (id: string) => void;
  onAddToCart: (id: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="group bg-surface-card border border-outline-variant rounded-sm overflow-hidden flex flex-col h-full transition-colors duration-200 hover:border-accent">
      <div className="relative bg-surface-container-low aspect-[3/4] overflow-hidden">
        <button
          type="button"
          onClick={() => onQuickView(product.id)}
          aria-label={`View details for ${product.name}`}
          className="block w-full h-full text-left"
        >
          <BoutiqueImage
            src={product.image}
            alt={product.name}
            fallbackLabel={product.name}
            className={`w-full h-full object-cover ${product.imagePosition ?? 'object-center'} group-hover:scale-105 transition-transform duration-500 ease-out`}
          />
        </button>

        <span className="pointer-events-none absolute top-3 left-3 bg-primary/95 text-on-primary text-[11px] font-medium px-2.5 py-1 rounded-sm tracking-wide">
          {product.discountLabel}
        </span>

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-card/95 border border-outline-variant flex items-center justify-center text-primary hover:border-primary transition-colors duration-200"
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.75}
            fill={isWishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-on-surface-muted">
          {product.fabric} · {product.color}
        </p>

        <h3 className="font-headline text-xl font-semibold text-on-surface leading-snug">
          <button
            type="button"
            onClick={() => onQuickView(product.id)}
            className="text-left hover:text-primary transition-colors duration-200"
          >
            {product.name}
          </button>
        </h3>

        <div className="flex items-baseline gap-2.5 mt-auto pt-2 tabular-nums">
          <span className="text-base font-semibold text-primary">{formatINR(product.price)}</span>
          <span className="text-xs text-on-surface-muted line-through">
            {formatINR(product.mrp)}
          </span>
        </div>
      </div>

      <div className="px-4 pb-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onQuickView(product.id)}
          className="py-2.5 px-3 border border-outline-variant text-on-surface text-xs font-medium rounded-sm hover:border-primary hover:text-primary transition-colors duration-200 whitespace-nowrap"
        >
          Quick View
        </button>
        <button
          type="button"
          onClick={() => onAddToCart(product.id)}
          className="py-2.5 px-3 bg-primary text-on-primary text-xs font-medium rounded-sm hover:bg-primary-hover transition-colors duration-200 whitespace-nowrap"
        >
          Add to Bag
        </button>
      </div>
    </article>
  );
}
