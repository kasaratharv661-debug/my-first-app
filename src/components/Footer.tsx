import { MessageCircle } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/catalog';
import type { PolicyTopic, ProductCategory } from '../types/store';

interface FooterProps {
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenPolicy: (topic: PolicyTopic) => void;
  onEnquire: (subject: string) => void;
}

export function Footer({ onSelectCategory, onOpenPolicy, onEnquire }: FooterProps) {
  return (
    <footer id="contact-footer" className="bg-primary text-on-primary border-t border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-14 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col gap-3.5">
          <div>
            <p className="font-headline text-2xl font-semibold tracking-[0.16em] uppercase text-on-primary">
              {BOUTIQUE_INFO.brand}
            </p>
            <p className="text-xs font-medium text-accent tracking-wider mt-1">
              {BOUTIQUE_INFO.tagline}
            </p>
          </div>
          <p className="text-xs leading-relaxed text-surface-container-low/85 max-w-xs">
            An Indian fashion boutique celebrating heritage weaves and modern silhouettes in{' '}
            {BOUTIQUE_INFO.city}.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs font-semibold text-accent uppercase tracking-[0.14em]">
            Collections
          </h3>
          {(['Sarees', 'Women', 'Men', 'Kids'] as ProductCategory[]).map((cat) => (
            <a
              key={cat}
              href="#collections"
              onClick={() => onSelectCategory(cat)}
              className="text-xs text-on-primary/90 hover:text-accent transition-colors w-fit"
            >
              {cat === 'Sarees' ? 'Sarees' : `${cat}'s Wear`}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs font-semibold text-accent uppercase tracking-[0.14em]">
            Boutique &amp; Contact
          </h3>
          <p className="text-xs text-surface-container-low/90">{BOUTIQUE_INFO.address}</p>
          <p className="text-xs text-surface-container-low/90">{BOUTIQUE_INFO.hours}</p>
          <p className="text-xs text-surface-container-low/90 tabular-nums">
            {BOUTIQUE_INFO.phoneDisplay}
          </p>
          <p className="text-xs text-surface-container-low/90">{BOUTIQUE_INFO.email}</p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs font-semibold text-accent uppercase tracking-[0.14em]">
            Policies &amp; Styling
          </h3>
          <button
            type="button"
            onClick={() => onOpenPolicy('shipping')}
            className="text-left text-xs text-on-primary/90 hover:text-accent transition-colors w-fit"
          >
            Shipping &amp; Returns
          </button>
          <button
            type="button"
            onClick={() => onOpenPolicy('privacy')}
            className="text-left text-xs text-on-primary/90 hover:text-accent transition-colors w-fit"
          >
            Privacy &amp; Terms
          </button>
          <button
            type="button"
            onClick={() => onEnquire('Boutique Enquiry & Sizing')}
            className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 bg-accent text-on-accent rounded-sm text-xs font-semibold hover:bg-surface-container-high transition-colors w-fit"
          >
            <MessageCircle className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Speak with a Stylist</span>
          </button>
        </div>
      </div>

      <div className="border-t border-primary-hover px-4 sm:px-6 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-surface-container-low/80 text-xs">
          <span>© 2026 {BOUTIQUE_INFO.brand}. All rights reserved.</span>
          <span>Handpicked Heritage Couture · {BOUTIQUE_INFO.city}</span>
        </div>
      </div>
    </footer>
  );
}
