import type { FilterCategory, PriceFilter, Product, SortOption } from '../types/store';
import { ProductCard } from './ProductCard';

interface CollectionsSectionProps {
  products: Product[];
  activeCategory: FilterCategory;
  onCategoryChange: (cat: FilterCategory) => void;
  priceFilter: PriceFilter;
  onPriceFilterChange: (filter: PriceFilter) => void;
  sortOption: SortOption;
  onSortOptionChange: (sort: SortOption) => void;
  searchQuery: string;
  onClearFilters: () => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (id: string) => void;
  onAddToCart: (id: string) => void;
}

const FILTER_TABS: { value: FilterCategory; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Sarees', label: 'Sarees' },
  { value: 'Women', label: 'Women' },
  { value: 'Men', label: 'Men' },
  { value: 'Kids', label: 'Kids' },
  { value: 'Saved', label: 'Saved' },
];

export function CollectionsSection({
  products,
  activeCategory,
  onCategoryChange,
  priceFilter,
  onPriceFilterChange,
  sortOption,
  onSortOptionChange,
  searchQuery,
  onClearFilters,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: CollectionsSectionProps) {
  const hasActiveFilter =
    activeCategory !== 'All' || priceFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <section
      id="collections"
      className="bg-surface-container-low border-y border-outline-variant py-14 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
              Just Landed
            </p>
            <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-on-surface mt-1.5">
              {activeCategory === 'Saved' ? 'Saved Pieces' : 'New Arrivals'}
            </h2>
            <p className="text-xs text-on-surface-muted mt-1.5 tabular-nums">
              Showing {products.length} {products.length === 1 ? 'garment' : 'garments'}
              {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Filter collection by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-surface-container rounded-sm border border-outline-variant"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeCategory === tab.value;
                return (
                  <button
                    key={tab.value}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => onCategoryChange(tab.value)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <select
              value={priceFilter}
              onChange={(e) => onPriceFilterChange(e.target.value as PriceFilter)}
              aria-label="Filter by price range"
              className="bg-surface-card border border-outline-variant rounded-sm px-3 py-2 text-xs font-medium text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="all">All Prices</option>
              <option value="under5000">Under ₹5,000</option>
              <option value="5000to15000">₹5,000 – ₹15,000</option>
              <option value="above15000">Above ₹15,000</option>
            </select>

            <select
              value={sortOption}
              onChange={(e) => onSortOptionChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="bg-surface-card border border-outline-variant rounded-sm px-3 py-2 text-xs font-medium text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="bg-surface-card border border-outline-variant rounded-sm py-14 px-6 text-center">
            <p className="font-headline text-2xl text-on-surface">
              {activeCategory === 'Saved'
                ? 'Your wishlist is currently empty.'
                : 'No garments matched your selection.'}
            </p>
            <p className="text-sm text-on-surface-variant mt-2 max-w-md mx-auto">
              {activeCategory === 'Saved'
                ? 'Tap the heart icon on any saree, kurta, sherwani, or kids’ set to save favourites here.'
                : 'Try clearing your search or widening the price filter to view the full boutique collection.'}
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={onClearFilters}
                className="mt-5 px-6 py-2.5 bg-primary text-on-primary text-xs font-medium rounded-sm hover:bg-primary-hover transition-colors"
              >
                View All Pieces
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
