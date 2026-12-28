import { BadgeCheck, CreditCard, Headphones, Truck } from 'lucide-react';

const PILLARS = [
  {
    icon: BadgeCheck,
    title: 'Authentic Craft',
    description:
      'Curated handloom silks and artisanal embroidery inspected personally at our Balaghat atelier.',
  },
  {
    icon: Truck,
    title: 'Pan-India Delivery',
    description:
      'Complimentary insured doorstep shipping above ₹2,999 with careful garment pressing.',
  },
  {
    icon: CreditCard,
    title: 'COD & UPI Options',
    description:
      'Cash on Delivery available on eligible orders alongside easy confirmation for UPI and cards.',
  },
  {
    icon: Headphones,
    title: 'Personal Styling',
    description:
      'Direct styling assistance and private viewing appointments for bridal drapes and family orders.',
  },
];

export function TrustSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-14 lg:py-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="bg-surface-card border border-outline-variant rounded-sm p-6 flex flex-col gap-3"
            >
              <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                {pillar.title}
              </h3>
              <p className="text-xs leading-relaxed text-on-surface-variant">
                {pillar.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
