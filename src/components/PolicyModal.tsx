import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/catalog';
import type { PolicyTopic } from '../types/store';

interface PolicyModalProps {
  topic: PolicyTopic | null;
  onClose: () => void;
}

export function PolicyModal({ topic, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const isShipping = topic === 'shipping';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="animate-modal-in bg-surface-card text-on-surface border border-outline-variant rounded-sm max-w-lg w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 border-b border-outline-variant bg-surface flex items-center justify-between">
          <h2 id="policy-title" className="font-headline text-2xl font-semibold text-on-surface">
            {isShipping ? 'Shipping & Returns' : 'Privacy & Terms'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy dialog"
            className="p-1 text-on-surface-variant hover:text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="p-6 flex flex-col gap-4 text-sm leading-relaxed text-on-surface-variant">
          {isShipping ? (
            <>
              <p>
                Every garment ordered from {BOUTIQUE_INFO.brand} is steam-pressed, inspected by
                hand, and dispatched from {BOUTIQUE_INFO.city}.
              </p>
              <p>
                Orders above ₹2,999 qualify for complimentary insured Pan-India delivery. Standard
                dispatch takes 2–3 business days (custom alterations require 5–7 business days).
              </p>
              <p>
                Unworn items with intact tags may be exchanged within 7 days of delivery by
                visiting our boutique or writing to {BOUTIQUE_INFO.email}.
              </p>
            </>
          ) : (
            <>
              <p>
                We respect your privacy. Patron details entered in this storefront preview (bag,
                wishlist, profile, and sample order receipts) are stored locally in your browser
                only.
              </p>
              <p>
                Pricing shown is inclusive of applicable taxes in Indian Rupees (INR). Handloom
                weaves may display subtle artisanal variations characteristic of authentic
                craftsmanship.
              </p>
            </>
          )}
        </div>

        <footer className="px-6 py-4 border-t border-outline-variant bg-surface flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-primary text-on-primary text-xs font-medium rounded-sm hover:bg-primary-hover transition-colors"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
