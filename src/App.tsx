import { useEffect, useMemo, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { BridalBanner } from './components/BridalBanner';
import { CartDrawer } from './components/CartDrawer';
import { CategorySection } from './components/CategorySection';
import { CollectionsSection } from './components/CollectionsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PolicyModal } from './components/PolicyModal';
import { ProductCard } from './components/ProductCard';
import { QuickViewModal } from './components/QuickViewModal';
import { ReviewsSection } from './components/ReviewsSection';
import { StylistWidget } from './components/StylistWidget';
import { TrustSection } from './components/TrustSection';
import {
  BOUTIQUE_INFO,
  FREE_SHIPPING_THRESHOLD,
  INITIAL_CART,
  INITIAL_REVIEWS,
  INITIAL_WISHLIST,
  PRODUCTS,
  STANDARD_SHIPPING_FEE,
} from './data/catalog';
import type {
  CartItem,
  ChatMessage,
  CustomerReview,
  FilterCategory,
  OrderRecord,
  PatronProfile,
  PaymentMethod,
  PolicyTopic,
  PriceFilter,
  SortOption,
} from './types/store';

const STORAGE_KEYS = {
  cart: 'vm_cart_v1',
  wishlist: 'vm_wishlist_v1',
  orders: 'vm_orders_v1',
  patron: 'vm_patron_v1',
  reviews: 'vm_reviews_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function buildStylistReply(question: string): {
  text: string;
  recommendedProductIds?: string[];
} {
  const q = question.toLowerCase();

  if (q.includes('cod') || q.includes('cash') || q.includes('pay')) {
    return {
      text: 'Yes, Cash on Delivery (COD) is available across eligible PIN codes. You can pick COD or UPI/Card confirmation directly inside your Shopping Bag checkout.',
    };
  }
  if (q.includes('ship') || q.includes('deliver') || q.includes('dispatch')) {
    return {
      text: `We offer complimentary insured Pan-India shipping on orders above ₹${FREE_SHIPPING_THRESHOLD.toLocaleString('en-IN')} from our Balaghat atelier. Smaller orders ship at ₹${STANDARD_SHIPPING_FEE}.`,
    };
  }
  if (q.includes('bridal') || q.includes('lehenga') || q.includes('viewing')) {
    return {
      text: `Our Royal Banarasi & Bridal Edit is available for private viewing at ${BOUTIQUE_INFO.address} (${BOUTIQUE_INFO.hours}). Here are two standout heirloom pieces:`,
      recommendedProductIds: ['vm-4', 'vm-1'],
    };
  }
  if (q.includes('saree') || q.includes('wedding') || q.includes('banarasi') || q.includes('kanjivaram')) {
    return {
      text: 'For weddings and festive receptions, our patrons love these two handloom silk drapes:',
      recommendedProductIds: ['vm-1', 'vm-5'],
    };
  }
  if (q.includes('men') || q.includes('sherwani') || q.includes('bandhgala') || q.includes('jacket')) {
    return {
      text: 'Both our tailored Bandhgala and Matka Silk Jodhpuri Jacket include complimentary sleeve and waist alterations at our Balaghat boutique.',
      recommendedProductIds: ['vm-3', 'vm-7'],
    };
  }
  if (q.includes('kid') || q.includes('child') || q.includes('boy') || q.includes('girl')) {
    return {
      text: 'Our festive kids’ wear features soft cotton-mul inner lining so little ones stay comfortable through long celebrations.',
      recommendedProductIds: ['vm-8'],
    };
  }
  if (q.includes('chanderi') || q.includes('kurta') || q.includes('anarkali') || q.includes('women')) {
    return {
      text: 'For sangeet evenings and daytime pujas, these lightweight silk silhouettes drape effortlessly:',
      recommendedProductIds: ['vm-2', 'vm-6'],
    };
  }
  if (q.includes('size') || q.includes('fit') || q.includes('alter')) {
    return {
      text: 'Open Quick View on any piece to pick your exact size. Sarees come in standard 5.5m length with a 0.8m unstitched blouse piece, and bridal lehengas support custom measurements.',
    };
  }
  return {
    text: `Namaste from ${BOUTIQUE_INFO.brand}, Balaghat! I can help with sarees, women’s, men’s, or kids’ silhouettes, Cash on Delivery, Pan-India shipping, or booking a private viewing.`,
  };
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, INITIAL_CART));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, INITIAL_WISHLIST),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [patron, setPatron] = useState<PatronProfile | null>(() =>
    readStorage(STORAGE_KEYS.patron, null),
  );
  const [reviews, setReviews] = useState<CustomerReview[]>(() =>
    readStorage(STORAGE_KEYS.reviews, INITIAL_REVIEWS),
  );

  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [policyTopic, setPolicyTopic] = useState<PolicyTopic | null>(null);
  const [stylistOpen, setStylistOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Namaste! Welcome to VASTRA MAHAL, Balaghat. Ask me about Banarasi sarees, sizing, Pan-India delivery, Cash on Delivery, or bridal appointments.',
    },
  ]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.patron, JSON.stringify(patron));
  }, [patron]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
  }, [reviews]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = PRODUCTS.filter((p) => {
      if (activeCategory === 'Saved' && !wishlistIds.includes(p.id)) return false;
      if (activeCategory !== 'All' && activeCategory !== 'Saved' && p.category !== activeCategory) {
        return false;
      }
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.fabric.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.color.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (priceFilter === 'under5000' && p.price >= 5000) return false;
      if (priceFilter === '5000to15000' && (p.price < 5000 || p.price > 15000)) return false;
      if (priceFilter === 'above15000' && p.price <= 15000) return false;
      return true;
    });

    if (sortOption === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortOption === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCategory, wishlistIds, searchQuery, priceFilter, sortOption]);

  const bestSellers = useMemo(() => PRODUCTS.filter((p) => p.isBestSeller), []);
  const quickViewProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === quickViewId) ?? null,
    [quickViewId],
  );
  const totalCartItems = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleAddToCart = (productId: string, chosenSize?: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const size = chosenSize ?? product.sizes[0];
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.productId === productId && item.size === size);
      if (idx >= 0) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { productId, size, qty: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) => {
      const next = prev
        .map((item, i) => (i === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0);
      return next;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handlePlaceOrder = (orderData: {
    customerName: string;
    phone: string;
    address: string;
    pinCode: string;
    paymentMethod: PaymentMethod;
  }): OrderRecord => {
    const lineItems = cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          size: item.size,
          qty: item.qty,
          unitPrice: product.price,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotal = lineItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const orderNumber = `VM-${new Date().getFullYear()}-${String(1041 + orders.length)}`;

    const record: OrderRecord = {
      id: orderNumber,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      customerName: orderData.customerName,
      phone: orderData.phone,
      address: orderData.address,
      pinCode: orderData.pinCode,
      paymentMethod: orderData.paymentMethod,
      subtotal,
      shippingFee,
      total: subtotal + shippingFee,
      status: 'Confirmed — Preparing Dispatch',
      items: lineItems,
    };

    setOrders((prev) => [record, ...prev]);
    setCart([]);
    return record;
  };

  const handleSendStylistMessage = (text: string) => {
    const reply = buildStylistReply(text);
    const stamp = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text },
      {
        id: `b-${stamp + 1}`,
        sender: 'bot',
        text: reply.text,
        recommendedProductIds: reply.recommendedProductIds,
      },
    ]);
  };

  const handleEnquire = (subject: string) => {
    setStylistOpen(true);
    handleSendStylistMessage(`I would like to enquire about: ${subject}`);
  };

  const handleOpenWishlist = () => {
    setActiveCategory('Saved');
    setPriceFilter('all');
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleClearFilters = () => {
    setActiveCategory('All');
    setPriceFilter('all');
    setSearchQuery('');
    setSortOption('featured');
  };

  const handleAddReview = (review: Omit<CustomerReview, 'id' | 'date'>) => {
    const newReview: CustomerReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        cartCount={totalCartItems}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={handleOpenWishlist}
        patron={patron}
      />

      <main className="flex-1">
        <HeroSection onEnquire={handleEnquire} />

        <CategorySection onSelectCategory={(cat) => setActiveCategory(cat)} />

        <CollectionsSection
          products={filteredProducts}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          priceFilter={priceFilter}
          onPriceFilterChange={setPriceFilter}
          sortOption={sortOption}
          onSortOptionChange={setSortOption}
          searchQuery={searchQuery}
          onClearFilters={handleClearFilters}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewId}
          onAddToCart={(id) => handleAddToCart(id)}
        />

        <BridalBanner onEnquire={handleEnquire} />

        <section
          id="best-sellers"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-14 lg:pb-20 scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
                Patron Favourites
              </p>
              <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-on-surface mt-1.5">
                Best Sellers
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant">
              Most-loved silhouettes from our Balaghat boutique.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {bestSellers.map((product) => (
              <ProductCard
                key={`bs-${product.id}`}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={handleToggleWishlist}
                onQuickView={setQuickViewId}
                onAddToCart={(id) => handleAddToCart(id)}
              />
            ))}
          </div>
        </section>

        <ReviewsSection reviews={reviews} onAddReview={handleAddReview} />

        <TrustSection />
      </main>

      <Footer
        onSelectCategory={(cat) => setActiveCategory(cat)}
        onOpenPolicy={setPolicyTopic}
        onEnquire={handleEnquire}
      />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewId(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onEnquire={handleEnquire}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        products={PRODUCTS}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <AccountModal
        isOpen={accountOpen}
        patron={patron}
        orders={orders}
        wishlistIds={wishlistIds}
        products={PRODUCTS}
        onClose={() => setAccountOpen(false)}
        onSignIn={setPatron}
        onSignOut={() => setPatron(null)}
        onQuickView={setQuickViewId}
      />

      <PolicyModal topic={policyTopic} onClose={() => setPolicyTopic(null)} />

      <StylistWidget
        isOpen={stylistOpen}
        messages={messages}
        products={PRODUCTS}
        onToggle={() => setStylistOpen((open) => !open)}
        onSendMessage={handleSendStylistMessage}
        onQuickView={setQuickViewId}
      />
    </div>
  );
}
