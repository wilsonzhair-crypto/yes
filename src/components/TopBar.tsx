import { ShoppingCart } from 'lucide-react';
import { DeviceCategory } from '../data/devices';

interface TopBarProps {
  cartCount: number;
  activeFilter: 'all' | DeviceCategory;
  onNavigateHome: (filter?: 'all' | DeviceCategory) => void;
  onScrollToGuide: () => void;
  onOpenCart: () => void;
}

export function TopBar({
  cartCount,
  activeFilter,
  onNavigateHome,
  onScrollToGuide,
  onOpenCart,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#131921] text-white border-b border-slate-800">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigateHome('all')}
          className="text-xl font-bold tracking-tight text-white hover:text-[#FFD814] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD814]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          PrimePort
        </button>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200"
        >
          <button
            type="button"
            onClick={() => onNavigateHome('all')}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD814] ${
              activeFilter === 'all' ? 'text-white underline' : ''
            }`}
          >
            All Devices
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('input')}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD814] ${
              activeFilter === 'input' ? 'text-white underline' : ''
            }`}
          >
            Input Devices
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('output')}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD814] ${
              activeFilter === 'output' ? 'text-white underline' : ''
            }`}
          >
            Output Devices
          </button>
          <button
            type="button"
            onClick={onScrollToGuide}
            className="py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD814]"
          >
            I/O Guide
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F172A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ShoppingCart className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span className="tabular-nums">Cart ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
