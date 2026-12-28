import { useEffect, useState, type FormEvent } from 'react';
import { LogOut, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import type { OrderRecord, PatronProfile, Product } from '../types/store';
import { BoutiqueImage } from './BoutiqueImage';

interface AccountModalProps {
  isOpen: boolean;
  patron: PatronProfile | null;
  orders: OrderRecord[];
  wishlistIds: string[];
  products: Product[];
  onClose: () => void;
  onSignIn: (profile: PatronProfile) => void;
  onSignOut: () => void;
  onQuickView: (id: string) => void;
}

export function AccountModal({
  isOpen,
  patron,
  orders,
  wishlistIds,
  products,
  onClose,
  onSignIn,
  onSignOut,
  onQuickView,
}: AccountModalProps) {
  const [tab, setTab] = useState<'account' | 'orders' | 'wishlist'>('account');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onSignIn({
      name: name.trim() || email.split('@')[0],
      email: email.trim(),
      phone: phone.trim() || undefined,
    });
    setName('');
    setEmail('');
    setPhone('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="animate-modal-in bg-surface-card text-on-surface border border-outline-variant rounded-sm max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 border-b border-outline-variant bg-surface flex items-center justify-between">
          <h2 id="account-title" className="font-headline text-2xl font-semibold text-on-surface">
            Patron Account
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="p-1 text-on-surface-variant hover:text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="px-6 pt-3 border-b border-outline-variant flex items-center gap-5 bg-surface-container-low">
          {(
            [
              { id: 'account', label: 'Profile' },
              { id: 'orders', label: `Orders (${orders.length})` },
              { id: 'wishlist', label: `Saved (${savedProducts.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`pb-3 text-xs font-medium border-b-2 transition-colors whitespace-nowrap tabular-nums ${
                tab === item.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {tab === 'account' &&
            (patron ? (
              <div className="flex flex-col gap-5">
                <div className="bg-surface-container-low border border-outline-variant rounded-sm p-4">
                  <p className="font-headline text-xl font-semibold text-on-surface">
                    {patron.name}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">{patron.email}</p>
                  {patron.phone && (
                    <p className="text-xs text-on-surface-muted mt-0.5 tabular-nums">
                      {patron.phone}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 text-center tabular-nums">
                  <div className="border border-outline-variant rounded-sm p-3">
                    <p className="font-headline text-2xl font-semibold text-primary">
                      {orders.length}
                    </p>
                    <p className="text-xs text-on-surface-muted">Orders Placed</p>
                  </div>
                  <div className="border border-outline-variant rounded-sm p-3">
                    <p className="font-headline text-2xl font-semibold text-primary">
                      {savedProducts.length}
                    </p>
                    <p className="text-xs text-on-surface-muted">Saved Pieces</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 border border-outline-variant text-xs font-medium text-on-surface rounded-sm hover:border-primary hover:text-primary transition-colors w-fit"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <p className="text-xs leading-relaxed text-on-surface-variant">
                  Save your profile locally to track orders placed in this session and keep your
                  wishlist handy across visits.
                </p>

                <div className="flex flex-col gap-1">
                  <label htmlFor="acc-name" className="text-xs font-medium text-on-surface">
                    Full Name
                  </label>
                  <input
                    id="acc-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Priya Verma"
                    className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="acc-email" className="text-xs font-medium text-on-surface">
                    Email Address
                  </label>
                  <input
                    id="acc-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="patron@example.com"
                    className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="acc-phone" className="text-xs font-medium text-on-surface">
                    Phone (optional)
                  </label>
                  <input
                    id="acc-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-1 w-full py-3 bg-primary text-on-primary text-sm font-medium rounded-sm hover:bg-primary-hover transition-colors"
                >
                  Save Profile &amp; Sign In
                </button>
              </form>
            ))}

          {tab === 'orders' &&
            (orders.length === 0 ? (
              <p className="text-sm text-on-surface-variant py-8 text-center">
                You haven’t placed an order yet.
              </p>
            ) : (
              <div className="flex flex-col gap-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-outline-variant rounded-sm p-4 bg-surface flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                      <span className="font-semibold text-primary">{order.id}</span>
                      <span className="text-on-surface-muted">{order.createdAt}</span>
                    </div>
                    <p className="text-xs text-on-surface-variant">
                      {order.status} ·{' '}
                      {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI / Card'}
                    </p>
                    <ul className="border-t border-outline-variant pt-2 flex flex-col gap-1 text-xs">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="flex justify-between gap-2 tabular-nums">
                          <span className="text-on-surface">
                            {item.name} × {item.qty}
                          </span>
                          <span className="text-on-surface-variant">
                            {formatINR(item.unitPrice * item.qty)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="border-t border-outline-variant pt-2 flex justify-between text-xs font-semibold tabular-nums">
                      <span>Total</span>
                      <span className="text-primary">{formatINR(order.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ))}

          {tab === 'wishlist' &&
            (savedProducts.length === 0 ? (
              <p className="text-sm text-on-surface-variant py-8 text-center">
                No garments saved yet. Tap the heart icon on any piece you love.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {savedProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(product.id);
                    }}
                    className="w-full text-left flex items-center gap-3.5 p-2.5 border border-outline-variant rounded-sm hover:border-accent transition-colors"
                  >
                    <BoutiqueImage
                      src={product.image}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className={`w-14 h-16 object-cover rounded-sm shrink-0 ${product.imagePosition ?? 'object-center'}`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-headline text-base font-semibold text-on-surface truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-on-surface-muted">{product.fabric}</p>
                      <p className="text-xs font-semibold text-primary mt-0.5 tabular-nums">
                        {formatINR(product.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
