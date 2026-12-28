import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatINR,
} from '../data/catalog';
import type { CartItem, OrderRecord, PaymentMethod, Product } from '../types/store';
import { BoutiqueImage } from './BoutiqueImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onPlaceOrder: (orderData: {
    customerName: string;
    phone: string;
    address: string;
    pinCode: string;
    paymentMethod: PaymentMethod;
  }) => OrderRecord;
}

export function CartDrawer({
  isOpen,
  items,
  products,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [formError, setFormError] = useState('');
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('bag');
      setLatestOrder(null);
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingFee = qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !pinCode.trim()) {
      setFormError('Please complete your name, phone number, street address, and PIN code.');
      return;
    }
    if (!/^\d{6}$/.test(pinCode.trim())) {
      setFormError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    setFormError('');
    const record = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      pinCode: pinCode.trim(),
      paymentMethod,
    });
    setLatestOrder(record);
    setStep('confirmed');
    setCustomerName('');
    setPhone('');
    setAddress('');
    setPinCode('');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setLatestOrder(null);
    }
    setFormError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
      className="fixed inset-0 z-50 flex justify-end bg-charcoal/50 backdrop-blur-[2px]"
      onClick={handleClose}
    >
      <div
        className="animate-drawer-in bg-surface-card text-on-surface border-l border-outline-variant w-full max-w-md h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-5 border-b border-outline-variant flex items-center justify-between bg-surface shrink-0">
          <div>
            <h2 id="cart-title" className="font-headline text-2xl font-semibold text-on-surface">
              {step === 'confirmed'
                ? 'Order Confirmed'
                : step === 'checkout'
                  ? 'Delivery Details'
                  : 'Your Shopping Bag'}
            </h2>
            {step === 'bag' && (
              <p className="text-xs text-on-surface-variant mt-0.5 tabular-nums">
                {qualifiesForFreeShipping
                  ? 'Complimentary Pan-India shipping applied'
                  : `Add ${formatINR(remainingForFreeShipping)} more for complimentary shipping`}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="p-1.5 text-on-surface-variant hover:text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {step === 'confirmed' && latestOrder ? (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
            <div className="bg-surface-container-low border border-accent rounded-sm p-5 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-on-surface">
                  Order {latestOrder.id} Confirmed
                </p>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  Our Balaghat boutique team is preparing your garments for dispatch. View this
                  receipt anytime under your Patron Account.
                </p>
              </div>
            </div>

            <div className="border-t border-outline-variant pt-4 flex flex-col gap-2 text-xs">
              <div className="flex justify-between">
                <span className="text-on-surface-muted">Recipient</span>
                <span className="font-medium text-on-surface">{latestOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-muted">Phone</span>
                <span className="tabular-nums text-on-surface">{latestOrder.phone}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-on-surface-muted shrink-0">Delivery</span>
                <span className="text-right text-on-surface">
                  {latestOrder.address}, {latestOrder.pinCode}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-muted">Payment</span>
                <span className="text-on-surface">
                  {latestOrder.paymentMethod === 'cod'
                    ? 'Cash on Delivery (COD)'
                    : 'UPI / Card on Confirmation'}
                </span>
              </div>
            </div>

            <div className="border-t border-outline-variant pt-4 flex flex-col gap-2.5">
              {latestOrder.items.map((item, idx) => (
                <div
                  key={`${item.productId}-${idx}`}
                  className="flex items-start justify-between gap-3 text-xs tabular-nums"
                >
                  <div>
                    <p className="font-medium text-on-surface">{item.name}</p>
                    <p className="text-on-surface-muted">
                      {item.size} · Qty {item.qty}
                    </p>
                  </div>
                  <span className="font-medium text-primary">
                    {formatINR(item.unitPrice * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-auto border-t border-outline-variant pt-4 flex items-center justify-between tabular-nums">
              <span className="text-sm font-medium text-on-surface">Total Payable</span>
              <span className="font-headline text-2xl font-semibold text-primary">
                {formatINR(latestOrder.total)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 bg-primary text-on-primary text-sm font-medium rounded-sm hover:bg-primary-hover transition-colors"
            >
              Continue Browsing
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {step === 'bag' ? (
                items.length === 0 ? (
                  <div className="my-auto py-12 text-center">
                    <p className="font-headline text-2xl text-on-surface">Your bag is empty</p>
                    <p className="text-xs text-on-surface-variant mt-2 max-w-xs mx-auto">
                      Explore handwoven Banarasi sarees, Chanderi kurtas, sherwanis, and festive
                      kids’ wear.
                    </p>
                  </div>
                ) : (
                  items.map((item, idx) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div
                        key={`${item.productId}-${item.size}`}
                        className="flex gap-3.5 border-b border-outline-variant pb-4 last:border-b-0"
                      >
                        <BoutiqueImage
                          src={product.image}
                          alt={product.name}
                          fallbackLabel={product.name}
                          className={`w-16 h-20 object-cover rounded-sm border border-outline-variant shrink-0 ${product.imagePosition ?? 'object-center'}`}
                        />
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-headline text-base font-semibold text-on-surface leading-snug">
                                {product.name}
                              </p>
                              <p className="text-xs text-on-surface-muted mt-0.5">{item.size}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(idx)}
                              aria-label={`Remove ${product.name}`}
                              className="p-1 text-on-surface-muted hover:text-error transition-colors shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-2 tabular-nums">
                            <div className="inline-flex items-center border border-outline-variant rounded-sm">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(idx, -1)}
                                aria-label="Decrease quantity"
                                className="px-2 py-1 text-on-surface-variant hover:text-primary"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs font-medium">{item.qty}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(idx, 1)}
                                aria-label="Increase quantity"
                                className="px-2 py-1 text-on-surface-variant hover:text-primary"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-primary">
                              {formatINR(product.price * item.qty)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )
              ) : (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="chk-name" className="text-xs font-medium text-on-surface">
                      Full Name
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g., Ananya Deshmukh"
                      className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="chk-phone" className="text-xs font-medium text-on-surface">
                      Mobile Number
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="chk-address" className="text-xs font-medium text-on-surface">
                      Street Address &amp; City
                    </label>
                    <textarea
                      id="chk-address"
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Street, Landmark, Balaghat / City"
                      className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="chk-pin" className="text-xs font-medium text-on-surface">
                      Postal PIN Code
                    </label>
                    <input
                      id="chk-pin"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="481001"
                      className="px-3.5 py-2.5 bg-surface border border-outline-variant rounded-sm text-sm tabular-nums focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <fieldset className="flex flex-col gap-2 pt-1">
                    <legend className="text-xs font-medium text-on-surface mb-1">
                      Payment Preference
                    </legend>
                    <label className="flex items-center gap-2.5 p-3 border border-outline-variant rounded-sm bg-surface cursor-pointer text-xs">
                      <input
                        type="radio"
                        name="payment-method"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-primary"
                      />
                      <span>Cash on Delivery (COD)</span>
                    </label>
                    <label className="flex items-center gap-2.5 p-3 border border-outline-variant rounded-sm bg-surface cursor-pointer text-xs">
                      <input
                        type="radio"
                        name="payment-method"
                        checked={paymentMethod === 'upi'}
                        onChange={() => setPaymentMethod('upi')}
                        className="accent-primary"
                      />
                      <span>UPI / Card on Boutique Confirmation</span>
                    </label>
                  </fieldset>

                  {formError && <p className="text-xs text-error font-medium">{formError}</p>}
                </form>
              )}
            </div>

            {items.length > 0 && (
              <footer className="px-6 py-5 border-t border-outline-variant bg-surface flex flex-col gap-3 shrink-0">
                <div className="flex flex-col gap-1.5 text-xs tabular-nums">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Shipping</span>
                    <span>{shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-outline-variant">
                    <span className="text-sm font-medium text-on-surface">Total</span>
                    <span className="font-headline text-2xl font-semibold text-primary">
                      {formatINR(total)}
                    </span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full py-3 bg-primary text-on-primary text-sm font-medium rounded-sm hover:bg-primary-hover transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFormError('');
                        setStep('bag');
                      }}
                      className="col-span-1 py-3 border border-outline-variant text-on-surface text-xs font-medium rounded-sm hover:border-primary transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="col-span-2 py-3 bg-primary text-on-primary text-sm font-medium rounded-sm hover:bg-primary-hover transition-colors"
                    >
                      Place Order
                    </button>
                  </div>
                )}
              </footer>
            )}
          </>
        )}
      </div>
    </div>
  );
}
