import { Star, ArrowRight } from 'lucide-react';
import { DeviceItem, formatCurrency } from '../data/devices';
import { DeviceImage } from './DeviceImage';

interface ProductCardProps {
  device: DeviceItem;
  onSelectDevice: (deviceId: string) => void;
}

export function ProductCard({ device, onSelectDevice }: ProductCardProps) {
  const categoryLabel = device.category === 'input' ? 'Input Device' : 'Output Device';

  return (
    <article className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelectDevice(device.id)}
        aria-label={`View ${device.name}`}
        className="relative aspect-[4/3] w-full bg-[#F1F5F9] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00667A]"
      >
        <DeviceImage
          src={device.image}
          alt={device.imageAlt}
          deviceId={device.id}
          deviceName={device.name}
          category={device.category}
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
        />
      </button>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-500">
          <span>{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{device.deviceType}</span>
        </div>

        <h3 className="mt-1.5 text-[17px] font-semibold leading-snug text-[#0F172A] line-clamp-2 min-h-[2.85rem]">
          <button
            type="button"
            onClick={() => onSelectDevice(device.id)}
            className="text-left hover:text-[#00667A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00667A]"
          >
            {device.name}
          </button>
        </h3>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-600">
          <span className="font-semibold text-[#0F172A] tabular-nums">{device.rating.toFixed(1)}</span>
          <div className="flex items-center text-[#D97706]" aria-label={`Rated ${device.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className="w-3.5 h-3.5"
                fill={idx < Math.round(device.rating) ? 'currentColor' : 'none'}
                strokeWidth={1.75}
              />
            ))}
          </div>
          <span className="tabular-nums text-slate-500">
            ({device.reviewCount.toLocaleString()})
          </span>
        </div>

        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
          {device.shortDescription}
        </p>

        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-baseline gap-2">
            <span
              className="text-xl font-semibold text-[#0F172A] tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {formatCurrency(device.price)}
            </span>
            {device.listPrice && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                {formatCurrency(device.listPrice)}
              </span>
            )}
          </div>

          <p className="mt-1 text-xs text-slate-600">
            <span className="font-medium text-[#00667A]">{device.availability}</span>
            <span aria-hidden="true"> · </span>
            <span>{device.deliveryText}</span>
          </p>

          <button
            type="button"
            onClick={() => onSelectDevice(device.id)}
            className="mt-4 w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] active:bg-[#F2C200] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
          >
            <span>Buy</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
          </button>
        </div>
      </div>
    </article>
  );
}
