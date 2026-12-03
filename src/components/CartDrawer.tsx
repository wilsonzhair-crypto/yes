import { useEffect, useState, FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { DeviceItem, formatCurrency } from '../data/devices';
import { DeviceImage } from './DeviceImage';

export interface CartEntry {
  device: DeviceItem;
  variantLabel: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  startInCheckout: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQuantity: (deviceId: string, variantLabel: string, delta: number) => void;
  onRemoveItem: (deviceId: string, variantLabel: string) => void;
  onClearCart: () => void;
  onSelectDevice: (deviceId: string) => void;
}

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  address: string;
  paymentMethod: string;
  total: number;
  itemCount: number;
}

export function CartDrawer({
  isOpen,
  startInCheckout,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onSelectDevice,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(startInCheckout && items.length > 0 ? 'checkout' : 'cart');
    }
  }, [isOpen, startInCheckout, items.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.device.price * entry.quantity, 0);
  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const orderNumber = `PP-${Math.floor(10000 + Math.random() * 89999)}`;
    setConfirmedOrder({
      orderNumber,
      customerName: customerName.trim(),
      address: `${address.trim()}, ${postalCode.trim()}`,
      paymentMethod: paymentMethod === 'card' ? 'Credit / Debit Card' : 'Cash on Delivery',
      total: subtotal,
      itemCount: totalCount,
    });
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <div
        className="fixed inset-0 bg-slate-950/50 transition-opacity"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-slate-200">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#0F172A]">
            {step === 'cart' && `Shopping Cart (${totalCount})`}
            {step === 'checkout' && 'Secure Checkout'}
            {step === 'confirmed' && 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder && (
            <div className="py-6 space-y-5">
              <div className="flex items-start gap-3 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">
                    Order #{confirmedOrder.orderNumber} Confirmed — Preparing Shipment
                  </p>
                  <p className="text-xs text-emerald-800 mt-1">
                    Estimated delivery in 2 business days with tracking sent to your email.
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-slate-200 border border-slate-200 rounded-xl px-4 text-sm">
                <div className="py-3 flex justify-between">
                  <dt className="text-slate-500">Recipient</dt>
                  <dd className="font-medium text-[#0F172A]">{confirmedOrder.customerName}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Shipping Address</dt>
                  <dd className="font-medium text-[#0F172A] text-right">{confirmedOrder.address}</dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-slate-500">Payment</dt>
                  <dd className="font-medium text-[#0F172A]">{confirmedOrder.paymentMethod}</dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-slate-500">Total Paid ({confirmedOrder.itemCount} items)</dt>
                  <dd className="font-bold text-[#0F172A] tabular-nums" style={{ fontFamily: 'var(--font-mono)' }}>
                    {formatCurrency(confirmedOrder.total)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F172A] text-sm font-semibold cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          )}

          {step === 'cart' && items.length === 0 && (
            <div className="py-16 text-center">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" strokeWidth={1.5} />
              <p className="text-base font-semibold text-[#0F172A]">Your PrimePort cart is empty</p>
              <p className="text-sm text-slate-500 mt-1">
                Select any input or output device and click Buy to view specs or add it to your cart.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F172A] text-sm font-semibold cursor-pointer"
              >
                Browse Devices
              </button>
            </div>
          )}

          {step === 'cart' && items.length > 0 && (
            <div className="space-y-4">
              {items.map((entry) => (
                <div
                  key={`${entry.device.id}-${entry.variantLabel}`}
                  className="flex gap-4 pb-4 border-b border-slate-200"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectDevice(entry.device.id);
                      onClose();
                    }}
                    className="w-24 h-20 rounded-lg bg-[#F1F5F9] overflow-hidden shrink-0 cursor-pointer"
                  >
                    <DeviceImage
                      src={entry.device.image}
                      alt={entry.device.imageAlt}
                      deviceId={entry.device.id}
                      deviceName={entry.device.name}
                      category={entry.device.category}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectDevice(entry.device.id);
                        onClose();
                      }}
                      className="text-sm font-semibold text-[#0F172A] hover:text-[#00667A] text-left line-clamp-2 cursor-pointer"
                    >
                      {entry.device.name}
                    </button>
                    <p className="text-xs text-slate-500 mt-0.5">{entry.variantLabel}</p>
                    <p
                      className="text-sm font-semibold text-[#0F172A] mt-1 tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatCurrency(entry.device.price * entry.quantity)}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-slate-200 rounded-md">
                        <button
                          type="button"
                          aria-label={`Decrease quantity for ${entry.device.name}`}
                          onClick={() => onUpdateQuantity(entry.device.id, entry.variantLabel, -1)}
                          className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity for ${entry.device.name}`}
                          onClick={() => onUpdateQuantity(entry.device.id, entry.variantLabel, 1)}
                          className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(entry.device.id, entry.variantLabel)}
                        aria-label={`Remove ${entry.device.name}`}
                        className="text-xs text-slate-500 hover:text-red-700 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 'checkout' && items.length > 0 && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700 space-y-1">
                <p className="font-semibold text-[#0F172A]">Order Summary ({totalCount} items)</p>
                {items.map((entry) => (
                  <div key={`${entry.device.id}-${entry.variantLabel}`} className="flex justify-between gap-2">
                    <span className="truncate">{entry.quantity} × {entry.device.deviceType}</span>
                    <span className="tabular-nums font-medium">
                      {formatCurrency(entry.device.price * entry.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <label htmlFor="checkout-name" className="block text-sm font-medium text-[#0F172A] mb-1">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#00667A]"
                />
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-sm font-medium text-[#0F172A] mb-1">
                  Email for Order Receipt
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#00667A]"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-sm font-medium text-[#0F172A] mb-1">
                  Delivery Street Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="742 Evergreen Terrace, Suite 4B"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#00667A]"
                />
              </div>

              <div>
                <label htmlFor="checkout-postal" className="block text-sm font-medium text-[#0F172A] mb-1">
                  Postal Code
                </label>
                <input
                  id="checkout-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="94107"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#00667A]"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-[#0F172A] mb-2">Payment Method</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`min-h-[42px] px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[#0F172A] bg-slate-100 text-[#0F172A]'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Credit / Debit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`min-h-[42px] px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#0F172A] bg-slate-100 text-[#0F172A]'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Shipping</span>
              <span className="font-medium text-[#00667A]">FREE</span>
            </div>
            <div className="flex items-center justify-between text-base font-bold text-[#0F172A]">
              <span>Subtotal ({totalCount} items)</span>
              <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)' }}>
                {formatCurrency(subtotal)}
              </span>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full min-h-[46px] px-4 py-3 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F172A] text-sm font-semibold cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="min-h-[46px] px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 min-h-[46px] px-4 py-3 rounded-lg bg-[#FFA41C] hover:bg-[#F59E0B] text-[#0F172A] text-sm font-semibold cursor-pointer"
                >
                  Place Order — {formatCurrency(subtotal)}
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
