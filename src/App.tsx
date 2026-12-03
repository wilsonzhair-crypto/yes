import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { DEVICES, DeviceCategory, DeviceItem, formatCurrency } from './data/devices';
import { TopBar } from './components/TopBar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { DeviceImage } from './components/DeviceImage';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

function readDeviceFromUrl(): string | null {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('device');
  if (slug && DEVICES.some((d) => d.id === slug)) {
    return slug;
  }
  return null;
}

export default function App() {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(() => readDeviceFromUrl());
  const [activeFilter, setActiveFilter] = useState<'all' | DeviceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [startInCheckout, setStartInCheckout] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setSelectedDeviceId(readDeviceFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const selectedDevice = useMemo(
    () => DEVICES.find((d) => d.id === selectedDeviceId) ?? null,
    [selectedDeviceId]
  );

  const navigateToDevice = (deviceId: string) => {
    const targetUrl = `${window.location.pathname}?device=${encodeURIComponent(deviceId)}`;
    window.history.pushState({ deviceId }, '', targetUrl);
    setSelectedDeviceId(deviceId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (filter: 'all' | DeviceCategory = 'all') => {
    if (window.location.search) {
      window.history.pushState({}, '', window.location.pathname);
    }
    setSelectedDeviceId(null);
    setActiveFilter(filter);
    if (filter === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.setTimeout(() => {
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    }
  };

  const scrollToGuide = () => {
    if (selectedDeviceId) {
      window.history.pushState({}, '', window.location.pathname);
      setSelectedDeviceId(null);
    }
    window.setTimeout(() => {
      document.getElementById('io-guide')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const addToCart = (device: DeviceItem, variantLabel: string, quantity: number) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (entry) => entry.device.id === device.id && entry.variantLabel === variantLabel
      );
      if (existingIdx >= 0) {
        return prev.map((entry, idx) =>
          idx === existingIdx ? { ...entry, quantity: entry.quantity + quantity } : entry
        );
      }
      return [...prev, { device, variantLabel, quantity }];
    });
  };

  const handleBuyNow = (device: DeviceItem, variantLabel: string, quantity: number) => {
    addToCart(device, variantLabel, quantity);
    setStartInCheckout(true);
    setIsCartOpen(true);
  };

  const updateCartQuantity = (deviceId: string, variantLabel: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) => {
          if (entry.device.id === deviceId && entry.variantLabel === variantLabel) {
            return { ...entry, quantity: entry.quantity + delta };
          }
          return entry;
        })
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeCartItem = (deviceId: string, variantLabel: string) => {
    setCartItems((prev) =>
      prev.filter((entry) => !(entry.device.id === deviceId && entry.variantLabel === variantLabel))
    );
  };

  const filteredDevices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = DEVICES.filter((device) => {
      const matchesCategory = activeFilter === 'all' || device.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        device.name.toLowerCase().includes(query) ||
        device.brand.toLowerCase().includes(query) ||
        device.deviceType.toLowerCase().includes(query) ||
        device.shortDescription.toLowerCase().includes(query) ||
        device.category.includes(query)
      );
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating-desc') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeFilter, searchQuery, sortBy]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const featuredHeroDevice = DEVICES.find((d) => d.id === 'dell-ultrasharp-27-4k') ?? DEVICES[0];
  const inputDevices = DEVICES.filter((d) => d.category === 'input');
  const outputDevices = DEVICES.filter((d) => d.category === 'output');

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0F172A]">
      <TopBar
        cartCount={totalCartCount}
        activeFilter={activeFilter}
        onNavigateHome={navigateHome}
        onScrollToGuide={scrollToGuide}
        onOpenCart={() => {
          setStartInCheckout(false);
          setIsCartOpen(true);
        }}
      />

      <main className="flex-1">
        {selectedDevice ? (
          <ProductDetailPage
            key={selectedDevice.id}
            device={selectedDevice}
            relatedDevices={DEVICES.filter((d) => d.id !== selectedDevice.id).slice(0, 3)}
            onBackToCatalog={navigateHome}
            onSelectDevice={navigateToDevice}
            onAddToCart={addToCart}
            onBuyNow={handleBuyNow}
            onOpenCart={() => {
              setStartInCheckout(false);
              setIsCartOpen(true);
            }}
          />
        ) : (
          <>
            {/* Section 1: Storefront Hero */}
            <section className="bg-white border-b border-slate-200">
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 lg:py-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#00667A]">
                      Direct Hardware Marketplace
                    </p>
                    <h1
                      className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#0F172A] leading-[1.12] max-w-[20ch]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Precision input and output devices, ready to ship.
                    </h1>
                    <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[54ch]">
                      Shop verified computer peripherals built for daily production—keyboards, mice,
                      microphones, 4K webcams, and pen tablets alongside 4K monitors, headphones,
                      speakers, projectors, and laser printers.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => navigateHome('input')}
                        className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Shop Input Devices
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateHome('output')}
                        className="min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Shop Output Devices
                      </button>
                    </div>

                    <div className="mt-7 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
                      <span className="tabular-nums">{DEVICES.length} Verified Devices</span>
                      <span aria-hidden="true">·</span>
                      <span>Free 2-Day Delivery</span>
                      <span aria-hidden="true">·</span>
                      <span>30-Day Hassle-Free Returns</span>
                    </div>
                  </div>

                  {/* Right Hero Spotlight Card */}
                  <div className="lg:col-span-6 flex">
                    <div className="relative w-full min-h-[320px] rounded-xl overflow-hidden border border-slate-200 bg-[#F1F5F9]">
                      <DeviceImage
                        src={featuredHeroDevice.image}
                        alt={featuredHeroDevice.imageAlt}
                        deviceId={featuredHeroDevice.id}
                        deviceName={featuredHeroDevice.name}
                        category={featuredHeroDevice.category}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div className="text-white">
                          <p className="text-xs font-medium text-slate-200">
                            Featured Output Device · {featuredHeroDevice.brand}
                          </p>
                          <h2 className="text-lg font-bold leading-snug mt-0.5">
                            {featuredHeroDevice.name}
                          </h2>
                          <p
                            className="text-sm font-semibold text-[#FFD814] mt-1 tabular-nums"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {formatCurrency(featuredHeroDevice.price)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => navigateToDevice(featuredHeroDevice.id)}
                          className="min-h-[42px] px-5 py-2.5 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F172A] text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>Buy</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Catalog Toolbar & 3-Column Device Grid */}
            <section id="catalog" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                {/* Segmented Category Filter */}
                <div
                  role="tablist"
                  aria-label="Filter devices by category"
                  className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start"
                >
                  {(
                    [
                      { id: 'all', label: `All Devices (${DEVICES.length})` },
                      { id: 'input', label: `Input Devices (${inputDevices.length})` },
                      { id: 'output', label: `Output Devices (${outputDevices.length})` },
                    ] as const
                  ).map((tab) => {
                    const isActive = activeFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFilter(tab.id)}
                        className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-white text-[#0F172A] shadow-sm'
                            : 'text-slate-600 hover:text-[#0F172A]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Search & Sort Controls */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative flex-1 sm:w-72">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      aria-label="Search input and output devices"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search keyboards, monitors, mice..."
                      className="w-full min-h-[42px] pl-10 pr-9 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#00667A]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <select
                    aria-label="Sort devices"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-[#0F172A] cursor-pointer focus:outline-2 focus:outline-[#00667A]"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating-desc">Customer Rating</option>
                  </select>
                </div>
              </div>

              {/* Device Grid */}
              {filteredDevices.length > 0 ? (
                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDevices.map((device) => (
                    <ProductCard
                      key={device.id}
                      device={device}
                      onSelectDevice={navigateToDevice}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-8 bg-white border border-slate-200 rounded-xl p-12 text-center">
                  <p className="text-base font-semibold text-[#0F172A]">
                    No devices matched "{searchQuery}"
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    Try clearing your search filter or browse all input and output hardware.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveFilter('all');
                    }}
                    className="mt-4 px-4 py-2 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F172A] text-sm font-semibold cursor-pointer"
                  >
                    Show All Devices
                  </button>
                </div>
              )}
            </section>

            {/* Section 3: Input vs Output Hardware Guide */}
            <section id="io-guide" className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-14">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-[#0F172A]">
                  Understanding Input &amp; Output Hardware
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Click any device below to open its full specification sheet and purchase page.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Input Devices Summary */}
                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#00667A]">
                    Human to Computer
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#0F172A]">Input Devices</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Input hardware translates physical keystrokes, pointer movement, and acoustic
                    speech into digital signals processed by your computer.
                  </p>

                  <div className="mt-5 divide-y divide-slate-200 border-t border-slate-200">
                    {inputDevices.map((device) => (
                      <div
                        key={device.id}
                        className="py-3.5 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0F172A] truncate">
                            {device.name}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {device.deviceType} ·{' '}
                            <span className="tabular-nums font-medium text-[#0F172A]">
                              {formatCurrency(device.price)}
                            </span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigateToDevice(device.id)}
                          className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F172A] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Buy
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Output Devices Summary */}
                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#00667A]">
                    Computer to Human
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#0F172A]">Output Devices</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Output hardware converts digital data back into crisp 4K visuals, studio audio,
                    and permanent printed documents.
                  </p>

                  <div className="mt-5 divide-y divide-slate-200 border-t border-slate-200">
                    {outputDevices.map((device) => (
                      <div
                        key={device.id}
                        className="py-3.5 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0F172A] truncate">
                            {device.name}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {device.deviceType} ·{' '}
                            <span className="tabular-nums font-medium text-[#0F172A]">
                              {formatCurrency(device.price)}
                            </span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigateToDevice(device.id)}
                          className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F172A] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Buy
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Quiet Clean Footer */}
      <footer className="bg-[#131921] text-slate-300 border-t border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
              PrimePort
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Input &amp; Output Computer Hardware Storefront · Free 2-Day Delivery &amp; 2-Year Warranty
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <button
              type="button"
              onClick={() => navigateHome('all')}
              className="hover:text-white cursor-pointer"
            >
              All Devices
            </button>
            <button
              type="button"
              onClick={() => navigateHome('input')}
              className="hover:text-white cursor-pointer"
            >
              Input Devices
            </button>
            <button
              type="button"
              onClick={() => navigateHome('output')}
              className="hover:text-white cursor-pointer"
            >
              Output Devices
            </button>
            <span className="text-slate-400">© 2026 PrimePort Hardware</span>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-5 pt-3 border-t border-slate-800/80">
          <p className="text-[11px] tracking-wide text-slate-400">
            MADE BY ZHAIR WILSON 7B
          </p>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        startInCheckout={startInCheckout}
        items={cartItems}
        onClose={() => {
          setIsCartOpen(false);
          setStartInCheckout(false);
        }}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
        onClearCart={() => setCartItems([])}
        onSelectDevice={navigateToDevice}
      />
    </div>
  );
}
