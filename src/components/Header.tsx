import { useEffect, useRef, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import type { FilterCategory, PatronProfile } from '../types/store';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCategory: FilterCategory;
  onSelectCategory: (cat: FilterCategory) => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
  patron: PatronProfile | null;
}

const NAV_ITEMS: { label: string; category?: FilterCategory; href: string }[] = [
  { label: 'Home', href: '#top' },
  { label: 'Sarees', category: 'Sarees', href: '#collections' },
  { label: 'Women', category: 'Women', href: '#collections' },
  { label: 'Men', category: 'Men', href: '#collections' },
  { label: 'Kids', category: 'Kids', href: '#collections' },
  { label: 'Contact', href: '#contact-footer' },
];

export function Header({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory,
  onOpenCart,
  onOpenAccount,
  onOpenWishlist,
  patron,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileMenuOpen(false);
    if (item.category) {
      onSelectCategory(item.category);
    }
  };

  return (
    <>
      <div className="bg-primary text-on-primary py-2 px-4 text-center border-b border-accent">
        <p className="text-xs font-medium tracking-wide">
          Complimentary Pan-India Shipping Above ₹2,999
          <span className="mx-2 text-accent" aria-hidden="true">
            ·
          </span>
          Handcrafted Indian Couture
          <span className="hidden sm:inline mx-2 text-accent" aria-hidden="true">
            ·
          </span>
          <span className="hidden sm:inline">Balaghat, Madhya Pradesh</span>
        </p>
      </div>

      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 -ml-2 text-on-surface hover:text-primary transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <a
              href="#top"
              onClick={() => onSelectCategory('All')}
              className="font-headline text-xl sm:text-2xl font-semibold tracking-[0.16em] text-primary uppercase whitespace-nowrap shrink-0"
            >
              Vastra Mahal
            </a>
          </div>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = item.category ? activeCategory === item.category : false;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => handleNavClick(item)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 pb-1 border-b transition-colors duration-200 ${
                    isActive
                      ? 'text-primary border-primary'
                      : 'text-on-surface border-transparent hover:text-primary hover:border-accent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((open) => !open)}
              aria-label="Search products"
              aria-expanded={searchOpen}
              className="p-2 text-on-surface hover:text-primary transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label={patron ? `Account: ${patron.name}` : 'Account and Sign In'}
              className="p-2 text-on-surface hover:text-primary transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Saved wishlist (${wishlistCount} items)`}
              className="relative p-2 text-on-surface hover:text-primary transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-accent text-on-accent text-[10px] font-semibold flex items-center justify-center tabular-nums leading-none">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative p-2 text-on-surface hover:text-primary transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-on-primary text-[10px] font-semibold flex items-center justify-center tabular-nums leading-none">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-outline-variant bg-surface-container-low px-4 sm:px-6 lg:px-12 py-3">
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    const el = document.getElementById('collections');
                    if (el && e.target.value.trim().length === 1) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  placeholder="Search Banarasi sarees, Chanderi kurtas, sherwanis..."
                  className="w-full pl-9 pr-4 py-2 bg-surface-card border border-outline-variant rounded-sm text-sm text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="px-3 py-2 text-xs font-medium text-on-surface-variant hover:text-primary whitespace-nowrap shrink-0"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="px-3 py-2 text-xs font-medium text-on-surface-variant hover:text-primary whitespace-nowrap shrink-0"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-outline-variant bg-surface px-4 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item)}
                className="py-2.5 text-sm font-medium text-on-surface hover:text-primary border-b border-outline-variant/50 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
