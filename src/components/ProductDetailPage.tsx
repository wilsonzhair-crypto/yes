import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { DeviceItem, formatCurrency } from '../data/devices';
import { DeviceImage } from './DeviceImage';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  device: DeviceItem;
  relatedDevices: DeviceItem[];
  onBackToCatalog: (category?: 'all' | 'input' | 'output') => void;
  onSelectDevice: (deviceId: string) => void;
  onAddToCart: (device: DeviceItem, variantLabel: string, quantity: number) => void;
  onBuyNow: (device: DeviceItem, variantLabel: string, quantity: number) => void;
  onOpenCart: () => void;
}

export function ProductDetailPage({
  device,
  relatedDevices,
  onBackToCatalog,
  onSelectDevice,
  onAddToCart,
  onBuyNow,
  onOpenCart,
}: ProductDetailPageProps) {
  const [selectedVariant, setSelectedVariant] = useState(device.variants[0]?.label ?? 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const categoryLabel = device.category === 'input' ? 'Input Devices' : 'Output Devices';
  const savings = device.listPrice ? device.listPrice - device.price : 0;
  const savingsPct = device.listPrice ? Math.round((savings / device.listPrice) * 100) : 0;

  const handleAdd = () => {
    onAddToCart(device, selectedVariant, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 3000);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-600 mb-6">
        <button
          type="button"
          onClick={() => onBackToCatalog('all')}
          className="inline-flex items-center gap-1.5 font-medium text-[#00667A] hover:underline underline-offset-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Back to All Devices</span>
        </button>
        <span aria-hidden="true" className="text-slate-400">/</span>
        <button
          type="button"
          onClick={() => onBackToCatalog(device.category)}
          className="hover:text-[#0F172A] hover:underline underline-offset-4 cursor-pointer"
        >
          {categoryLabel}
        </button>
        <span aria-hidden="true" className="text-slate-400">/</span>
        <span className="text-[#0F172A] font-medium truncate max-w-[32ch]">{device.name}</span>
      </nav>

      {/* Contiguous Purchase Module (Sticky Gallery Left + Purchase Module Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Sticky Product Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="aspect-[4/3] w-full bg-[#F1F5F9]">
              <DeviceImage
                src={device.image}
                alt={device.imageAlt}
                deviceId={device.id}
                deviceName={device.name}
                category={device.category}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Hardware Signal Direction
              </p>
              <p className="text-sm font-semibold text-[#0F172A] mt-0.5">{device.ioDirection}</p>
            </div>
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              SKU: {device.id.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Right: Sticky Purchase Module */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-500">
            <span>{device.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{device.category === 'input' ? 'Input Device' : 'Output Device'}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#00667A]">{device.availability}</span>
          </div>

          <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] leading-tight">
            {device.name}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="font-semibold text-[#0F172A] tabular-nums">
              {device.rating.toFixed(1)}
            </span>
            <div className="flex items-center text-[#D97706]" aria-label={`Rated ${device.rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-4 h-4"
                  fill={idx < Math.round(device.rating) ? 'currentColor' : 'none'}
                  strokeWidth={1.75}
                />
              ))}
            </div>
            <a
              href="#customer-reviews"
              className="text-[#00667A] hover:underline underline-offset-4 tabular-nums"
            >
              {device.reviewCount.toLocaleString()} ratings
            </a>
          </div>

          <div className="mt-5 pt-5 border-t border-slate-200">
            <div className="flex items-baseline gap-3">
              <span
                className="text-3xl font-bold text-[#0F172A] tabular-nums"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {formatCurrency(device.price)}
              </span>
              {device.listPrice && (
                <>
                  <span className="text-sm text-slate-400 line-through tabular-nums">
                    {formatCurrency(device.listPrice)}
                  </span>
                  <span className="text-sm font-medium text-[#B45309] tabular-nums">
                    Save {formatCurrency(savings)} ({savingsPct}%)
                  </span>
                </>
              )}
            </div>

            <div className="mt-3 space-y-2 text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#00667A] shrink-0" />
                <span>{device.deliveryText}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00667A] shrink-0" />
                <span>30-day returns · 2-year hardware warranty</span>
              </div>
            </div>
          </div>

          {/* Variant Selector */}
          <div className="mt-6 pt-5 border-t border-slate-200">
            <p className="text-sm font-medium text-[#0F172A]">
              {device.variantLabel}: <span className="font-semibold">{selectedVariant}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {device.variants.map((variant) => {
                const isSelected = selectedVariant === variant.label;
                return (
                  <button
                    key={variant.value}
                    type="button"
                    onClick={() => setSelectedVariant(variant.label)}
                    className={`min-h-[40px] px-3.5 py-2 text-sm rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'border-[#0F172A] bg-slate-100 text-[#0F172A] font-semibold'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Primary Purchase CTAs */}
          <div className="mt-6 pt-5 border-t border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#0F172A]">Quantity</span>
              <div className="inline-flex items-center border border-slate-300 rounded-lg bg-white">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-11 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-l-lg cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#0F172A]">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="w-11 h-11 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-r-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onBuyNow(device, selectedVariant, quantity)}
              className="w-full min-h-[46px] px-5 py-3 rounded-lg bg-[#FFA41C] hover:bg-[#F59E0B] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer"
            >
              Buy Now — {formatCurrency(device.price * quantity)}
            </button>

            <button
              type="button"
              onClick={handleAdd}
              className="w-full min-h-[46px] px-5 py-3 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <span>Add to Cart</span>
              )}
            </button>

            {addedFeedback && (
              <div className="flex items-center justify-between text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                <span>{quantity} × {device.deviceType} added</span>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="font-semibold text-[#00667A] hover:underline cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}

            <div className="pt-2 text-center">
              <a
                href={device.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00667A] hover:underline underline-offset-4"
              >
                <span>View this device on Amazon.com</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overview & Technical Specifications */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0F172A]">About this device</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
            {device.fullDescription}
          </p>
          <ul className="mt-5 space-y-2.5">
            {device.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                <Check className="w-4 h-4 text-[#00667A] mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0F172A]">Technical specifications</h2>
          <dl className="mt-4 divide-y divide-slate-200">
            {device.specs.map((spec) => (
              <div
                key={spec.label}
                className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-sm"
              >
                <dt className="text-slate-500 font-medium">{spec.label}</dt>
                <dd className="text-[#0F172A] font-medium tabular-nums sm:text-right">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Verified Customer Reviews */}
      <section
        id="customer-reviews"
        className="mt-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-200">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">Customer reviews</h2>
            <p className="text-sm text-slate-600 mt-1 tabular-nums">
              {device.rating.toFixed(1)} out of 5 stars based on {device.reviewCount.toLocaleString()} global ratings
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {device.reviews.map((review) => (
            <article key={review.author} className="border border-slate-200 rounded-lg p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">{review.author}</p>
                  <p className="text-xs text-slate-500">{review.role}</p>
                </div>
                <span className="text-xs text-slate-500">{review.date}</span>
              </div>
              <div className="mt-2.5 flex items-center gap-1 text-[#D97706]">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5" fill="currentColor" strokeWidth={1.75} />
                ))}
              </div>
              <h3 className="mt-2 text-sm font-semibold text-[#0F172A]">{review.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{review.comment}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Related Devices */}
      <section className="mt-12">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold text-[#0F172A]">Compare other input &amp; output devices</h2>
          <button
            type="button"
            onClick={() => onBackToCatalog('all')}
            className="text-sm font-medium text-[#00667A] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            View all devices
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedDevices.map((rel) => (
            <ProductCard key={rel.id} device={rel} onSelectDevice={onSelectDevice} />
          ))}
        </div>
      </section>
    </div>
  );
}
