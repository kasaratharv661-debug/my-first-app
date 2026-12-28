import { useState, type FormEvent } from 'react';
import { Star } from 'lucide-react';
import type { CustomerReview } from '../types/store';

interface ReviewsSectionProps {
  reviews: CustomerReview[];
  onAddReview: (review: Omit<CustomerReview, 'id' | 'date'>) => void;
}

export function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [garment, setGarment] = useState('');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !quote.trim()) return;
    onAddReview({
      author: author.trim(),
      location: location.trim() || 'Balaghat, MP',
      garment: garment.trim() || 'Boutique Collection',
      rating,
      quote: quote.trim(),
    });
    setAuthor('');
    setLocation('');
    setGarment('');
    setRating(5);
    setQuote('');
    setFormOpen(false);
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <section className="bg-surface-container-low border-y border-outline-variant py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
              Patron Stories
            </p>
            <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-on-surface mt-1.5">
              Customer Reviews
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setFormOpen((open) => !open)}
            className="self-start md:self-auto px-5 py-2.5 border border-primary text-primary text-xs font-medium rounded-sm hover:bg-primary hover:text-on-primary transition-colors duration-200 whitespace-nowrap"
          >
            {formOpen ? 'Cancel' : 'Share Your Experience'}
          </button>
        </div>

        {submittedNotice && (
          <p className="mb-6 text-sm text-success bg-surface-card border border-success/30 rounded-sm px-4 py-3">
            Thank you for sharing your story with VASTRA MAHAL.
          </p>
        )}

        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="mb-10 bg-surface-card border border-outline-variant rounded-sm p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="review-author" className="text-xs font-medium text-on-surface">
                Your Name
              </label>
              <input
                id="review-author"
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g., Kavita Sharma"
                className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="review-location" className="text-xs font-medium text-on-surface">
                City
              </label>
              <input
                id="review-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Balaghat, MP"
                className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="review-garment" className="text-xs font-medium text-on-surface">
                Garment Purchased
              </label>
              <input
                id="review-garment"
                type="text"
                value={garment}
                onChange={(e) => setGarment(e.target.value)}
                placeholder="e.g., Chanderi Kurta Set"
                className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-on-surface">Rating</span>
              <div className="flex items-center gap-1.5 h-10">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} out of 5 stars`}
                    className="p-1 text-accent hover:scale-110 transition-transform"
                  >
                    <Star
                      className="w-5 h-5"
                      fill={value <= rating ? 'currentColor' : 'none'}
                      strokeWidth={1.75}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col gap-1.5">
              <label htmlFor="review-quote" className="text-xs font-medium text-on-surface">
                Your Review
              </label>
              <textarea
                id="review-quote"
                required
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Tell future patrons about the fabric, fit, and experience..."
                className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-primary text-on-primary text-xs font-medium rounded-sm hover:bg-primary-hover transition-colors"
              >
                Post Review
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="bg-surface-card border border-outline-variant rounded-sm p-6 flex flex-col justify-between gap-5 h-full"
            >
              <div className="flex flex-col gap-3">
                <div
                  className="flex items-center gap-1 text-accent"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4"
                      fill={i < review.rating ? 'currentColor' : 'none'}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-on-surface-variant italic">
                  “{review.quote}”
                </p>
              </div>

              <footer className="border-t border-outline-variant pt-3.5">
                <p className="text-sm font-semibold text-on-surface">{review.author}</p>
                <p className="text-xs text-on-surface-muted mt-0.5">
                  {review.location} · {review.garment} · {review.date}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
