import { BRIDAL_BANNER_IMAGE } from '../data/catalog';
import { BoutiqueImage } from './BoutiqueImage';

interface BridalBannerProps {
  onEnquire: (subject: string) => void;
}

export function BridalBanner({ onEnquire }: BridalBannerProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-14 lg:py-20">
      <div className="relative bg-primary text-on-primary rounded-sm overflow-hidden border border-accent grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-8 sm:p-10 lg:p-14 flex flex-col items-start justify-center gap-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Limited Heirloom Series
          </p>

          <h2 className="font-headline text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] text-on-primary max-w-md">
            The Royal Banarasi &amp; Bridal Edit
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-surface-container-low/90 max-w-md">
            Handloom Katan silks, real antique zari borders, and bespoke zardozi lehengas crafted
            for weddings and milestone celebrations.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#best-sellers"
              className="inline-flex items-center justify-center px-6 py-3 bg-accent text-on-accent text-sm font-medium rounded-sm hover:bg-surface-container-high transition-colors duration-200 whitespace-nowrap"
            >
              Shop the Bridal Edit
            </a>
            <button
              type="button"
              onClick={() => onEnquire('Royal Banarasi & Bridal Edit Private Viewing')}
              className="inline-flex items-center justify-center px-6 py-3 border border-accent text-on-primary text-sm font-medium rounded-sm hover:bg-primary-hover transition-colors duration-200 whitespace-nowrap"
            >
              Book Private Viewing
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <BoutiqueImage
            src={BRIDAL_BANNER_IMAGE}
            alt="Royal burgundy Banarasi silk and velvet fabric with antique gold zardozi embroidery and kundan bangles"
            fallbackLabel="Royal Bridal Edit"
            className="w-full h-full min-h-[280px] lg:min-h-[380px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
