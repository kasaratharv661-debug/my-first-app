import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import type { ProductCategory } from '../types/store';
import { BoutiqueImage } from './BoutiqueImage';

interface CategorySectionProps {
  onSelectCategory: (cat: ProductCategory) => void;
}

export function CategorySection({ onSelectCategory }: CategorySectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-14 lg:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
            Curated Departments
          </p>
          <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-on-surface mt-1.5">
            Shop by Category
          </h2>
        </div>
        <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
          Thoughtfully tailored collections for weddings, festivals, and refined everyday
          celebrations.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {CATEGORIES.map((category) => (
          <a
            key={category.id}
            href="#collections"
            onClick={() => onSelectCategory(category.id)}
            className="group h-full flex flex-col bg-surface-card border border-outline-variant rounded-sm overflow-hidden hover:border-accent transition-colors duration-200"
          >
            <div className="aspect-[3/4] overflow-hidden bg-surface-container-low">
              <BoutiqueImage
                src={category.image}
                alt={category.alt}
                fallbackLabel={category.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-3 mt-auto">
              <div>
                <h3 className="font-headline text-xl font-semibold text-on-surface leading-snug">
                  {category.title}
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">{category.subtitle}</p>
              </div>
              <ArrowRight
                className="w-4 h-4 text-primary shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
