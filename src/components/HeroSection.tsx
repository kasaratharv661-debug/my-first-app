import { useState, type MouseEvent } from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';
import { BoutiqueImage } from './BoutiqueImage';

interface HeroSectionProps {
  onEnquire: (subject: string) => void;
}

export function HeroSection({ onEnquire }: HeroSectionProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateY: nx * 5,
      rotateX: -ny * 5,
      x: nx * 8,
      y: ny * 8,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, x: 0, y: 0 });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="parallax-stage relative overflow-hidden bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-6 z-10">
          <span className="animate-hero-1 text-xs font-medium tracking-[0.18em] uppercase text-primary border-b border-accent pb-1.5">
            Balaghat Heritage Atelier
          </span>

          <h1 className="animate-hero-1 font-headline text-4xl sm:text-5xl lg:text-[58px] font-semibold leading-[1.08] tracking-[-0.015em] text-on-surface max-w-xl">
            Discover the Art of Timeless Elegance.
          </h1>

          <p className="animate-hero-2 text-base lg:text-[17px] leading-relaxed text-on-surface-variant max-w-lg">
            Celebrate every occasion with fashion that speaks your style. Handpicked Banarasi
            silks, Chanderi weaves, and contemporary Indian couture curated for every generation.
          </p>

          <div className="animate-hero-3 flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#collections"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-primary text-on-primary text-sm font-medium rounded-sm hover:bg-primary-hover transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Explore Collections
            </a>
            <button
              type="button"
              onClick={() => onEnquire('General Styling Enquiry')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-surface text-primary border border-primary text-sm font-medium rounded-sm hover:bg-surface-card transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Book Styling Chat</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative pb-4 sm:pb-0">
          <div
            className="parallax-layer relative rounded-sm overflow-hidden border border-outline-variant bg-surface-card shadow-lg"
            style={{
              transform: `rotateY(${tilt.rotateY}deg) rotateX(${tilt.rotateX}deg) translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
            }}
          >
            <BoutiqueImage
              src={HERO_IMAGE}
              alt="Indian woman draped in a royal burgundy and champagne gold Banarasi silk saree in a sunlit sandstone courtyard"
              fallbackLabel="Vastra Mahal Editorial"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>

          <div className="animate-float-gentle hidden sm:flex items-center gap-3.5 bg-surface-card border border-accent rounded-sm px-4 py-3.5 shadow-md absolute -bottom-5 -left-6 z-20">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-on-surface leading-snug">
                Festive &amp; Bridal Edit
              </p>
              <p className="text-xs text-on-surface-variant leading-snug">
                Pure Zari · Handloom Weaves
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
