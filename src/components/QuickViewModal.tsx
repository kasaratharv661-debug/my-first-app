import { useEffect, useState } from 'react';
import { Heart, MessageCircle, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import type { Product } from '../types/store';
import { BoutiqueImage } from './BoutiqueImage';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (id: string, size: string) => void;
  onEnquire: (subject: string) => void;
}

export function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onEnquire,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qv-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="animate-modal-in bg-surface-card text-on-surface border border-outline-variant rounded-sm max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-surface-container-low relative aspect-[4/5] md:aspect-auto md:min-h-[420px]">
          <BoutiqueImage
            src={product.image}
            alt={product.name}
            fallbackLabel={product.name}
            className={`w-full h-full object-cover ${product.imagePosition ?? 'object-center'}`}
          />
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={isWishlisted}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-card/95 border border-outline-variant flex items-center justify-center text-primary hover:border-primary transition-colors"
          >
            <Heart
              className="w-4 h-4"
              strokeWidth={1.75}
              fill={isWishlisted ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        <div className="p-6 lg:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                {product.category} · {product.fabric}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick view"
                className="p-1 -mt-1 -mr-1 text-on-surface-variant hover:text-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2
              id="qv-title"
              className="font-headline text-3xl font-semibold text-on-surface mt-2 leading-tight"
            >
              {product.name}
            </h2>

            <div className="flex items-baseline gap-2.5 mt-3 tabular-nums">
              <span className="text-xl font-semibold text-primary">
                {formatINR(product.price)}
              </span>
              <span className="text-sm text-on-surface-muted line-through">
                {formatINR(product.mrp)}
              </span>
              <span className="text-xs font-medium text-primary ml-1">
                {product.discountLabel}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-on-surface-variant mt-4">
              {product.description}
            </p>

            <p className="text-xs text-on-surface-muted mt-3 border-t border-outline-variant pt-3">
              {product.craftNote}
            </p>

            <div className="mt-5">
              <p className="text-xs font-medium text-on-surface mb-2">
                Select Size{' '}
                <span className="text-on-surface-muted font-normal">· {selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 border rounded-sm text-xs font-medium transition-colors ${
                        active
                          ? 'border-primary bg-primary text-on-primary'
                          : 'border-outline-variant bg-surface text-on-surface hover:border-primary'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-on-surface mt-4">
              Shade: <span className="text-on-surface-variant">{product.color}</span>
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product.id, selectedSize || product.sizes[0]);
                onClose();
              }}
              className="w-full py-3 bg-primary text-on-primary rounded-sm text-sm font-medium hover:bg-primary-hover transition-colors"
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire(`Sizing & styling for ${product.name} (${selectedSize})`);
              }}
              className="w-full py-2.5 border border-primary text-primary rounded-sm text-xs font-medium hover:bg-surface-container-low transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Ask Stylist About This Piece</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
