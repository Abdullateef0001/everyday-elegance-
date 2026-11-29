import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  WifiOff,
  RefreshCw,
  MessageCircle,
  SlidersHorizontal,
  Share2,
} from 'lucide-react';
import {
  BUSINESSES,
  CATALOG_ITEMS,
  formatNaira,
  type BusinessCategory,
  type CatalogItem,
  type ItemKind,
} from '../data/storefronts';
import { ResilientImage } from './ResilientImage';
import type { PageRoute } from './Navbar';
import type { ContactSettings } from './ContactSettingsModal';

type SimulatedState = 'live' | 'loading' | 'empty' | 'offline' | 'error';

interface ExploreCatalogProps {
  selectedBusinessId: string;
  onSelectBusiness: (businessId: string) => void;
  onSelectItem: (item: CatalogItem) => void;
  onNavigate: (route: PageRoute) => void;
  isBrowserOffline: boolean;
  contactSettings: ContactSettings;
  onShareShop: (businessId: string) => void;
}

export const ExploreCatalog: React.FC<ExploreCatalogProps> = ({
  selectedBusinessId,
  onSelectBusiness,
  onSelectItem,
  onNavigate,
  isBrowserOffline,
  contactSettings,
  onShareShop,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | BusinessCategory>('All');
  const [kindFilter, setKindFilter] = useState<'All' | ItemKind>('All');
  const [viewState, setViewState] = useState<SimulatedState>('live');

  const activeBusiness = useMemo(
    () => BUSINESSES.find((b) => b.id === selectedBusinessId) ?? null,
    [selectedBusinessId]
  );

  const filteredItems = useMemo(() => {
    if (viewState === 'empty') return [];

    return CATALOG_ITEMS.filter((item) => {
      const biz = BUSINESSES.find((b) => b.id === item.businessId);
      if (selectedBusinessId !== 'all' && item.businessId !== selectedBusinessId) {
        return false;
      }
      if (categoryFilter !== 'All' && biz?.category !== categoryFilter) {
        return false;
      }
      if (kindFilter !== 'All' && item.kind !== kindFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          (biz?.category.toLowerCase().includes(q) ?? false) ||
          item.kind.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          (biz?.name.toLowerCase().includes(q) ?? false) ||
          (biz?.city.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [selectedBusinessId, categoryFilter, kindFilter, searchQuery, viewState]);

  const effectiveOffline = isBrowserOffline || viewState === 'offline';

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setKindFilter('All');
    onSelectBusiness('all');
    setViewState('live');
  };

  const handleBusinessSwitch = (id: string) => {
    onSelectBusiness(id);
    if (viewState !== 'live') {
      setViewState('live');
    }
  };

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-12 space-y-6 animate-rise">
      {/* Journey Step Indicator + Back Link */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="min-h-[44px] inline-flex items-center gap-2 text-[15px] font-semibold text-[#18181B] hover:text-[#E8722C] cursor-pointer"
        >
          <ArrowLeft size={20} strokeWidth={2.25} aria-hidden="true" />
          <span>Back to home</span>
        </button>

        <div className="flex items-center gap-3">
          <p className="text-sm text-[#52525B] tabular-nums hidden sm:block">
            Step 2 of 3 · Explore products &amp; services
          </p>
          <button
            type="button"
            onClick={() => onShareShop(selectedBusinessId)}
            className="interactive-btn min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-white text-[#18181B] font-semibold text-sm inline-flex items-center gap-2 shadow-level-1 whitespace-nowrap cursor-pointer"
          >
            <Share2 size={16} strokeWidth={2.25} aria-hidden="true" />
            <span>Share shop</span>
          </button>
        </div>
      </div>

      {/* Header & Business Customizer Switcher */}
      <section className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-1 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-[60ch]">
            <p className="text-sm font-semibold text-[#E8722C]">
              {activeBusiness
                ? `${activeBusiness.category} · ${activeBusiness.neighbourhood}`
                : 'All sample Nigerian storefronts'}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(1.75rem,3.5vw,2.5rem)] text-[#18181B] text-balance">
              {activeBusiness ? activeBusiness.name : 'Explore products and services'}
            </h1>
            <p className="text-[16px] text-[#52525B]">
              {activeBusiness
                ? `${activeBusiness.tagline} Managed by ${activeBusiness.ownerName}.`
                : 'Switch between sample Nigerian businesses below or tap any item to view full images, Naira prices, and WhatsApp order options.'}
            </p>
          </div>

          {/* Search bar: filter by item name or category */}
          <div className="w-full lg:w-96 space-y-1.5">
            <label
              htmlFor="catalog-search"
              className="block text-sm font-semibold text-[#18181B]"
            >
              Search by item name or category
            </label>
            <div className="relative">
              <Search
                size={20}
                strokeWidth={2.25}
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#52525B] pointer-events-none"
              />
              <input
                id="catalog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (viewState === 'empty') setViewState('live');
                }}
                placeholder="Try Adire, Fashion, Bakery, Solar..."
                className="w-full min-h-[44px] pl-11 pr-11 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-[16px] text-[#18181B] placeholder:text-[#52525B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[10px] flex items-center justify-center text-[#52525B] hover:text-[#18181B] cursor-pointer"
                >
                  <X size={18} strokeWidth={2.25} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Business Preset Switcher + Category & Kind Filter */}
        <div className="pt-4 border-t border-[#14261D]/15 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by sample business">
              <button
                type="button"
                onClick={() => handleBusinessSwitch('all')}
                className={`min-h-[44px] px-4 py-2 rounded-[14px] border-2 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  selectedBusinessId === 'all'
                    ? 'border-[#14261D] bg-[#14261D] text-white'
                    : 'border-[#14261D]/25 bg-[#FAFAF9] text-[#18181B] hover:border-[#14261D]'
                }`}
              >
                All shops
              </button>
              {BUSINESSES.map((biz) => (
                <button
                  key={biz.id}
                  type="button"
                  onClick={() => handleBusinessSwitch(biz.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-[14px] border-2 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    selectedBusinessId === biz.id
                      ? 'border-[#14261D] bg-[#14261D] text-white'
                      : 'border-[#14261D]/25 bg-[#FAFAF9] text-[#18181B] hover:border-[#14261D]'
                  }`}
                >
                  {biz.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by type">
              {(['All', 'Product', 'Service'] as const).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setKindFilter(kind)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-[14px] border-2 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    kindFilter === kind
                      ? 'border-[#14261D] bg-[#E8722C] text-[#FAFAF9]'
                      : 'border-[#14261D]/25 bg-white text-[#18181B] hover:border-[#14261D]'
                  }`}
                >
                  {kind === 'All' ? 'All items' : `${kind}s`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
              {(['All', 'Fashion', 'Food & Pastries', 'Solar & Care'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[44px] px-3.5 py-1.5 rounded-[14px] border text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    categoryFilter === cat
                      ? 'border-[#14261D] bg-[#18181B] text-white'
                      : 'border-[#14261D]/20 bg-[#FAFAF9] text-[#52525B] hover:text-[#18181B] hover:border-[#14261D]'
                  }`}
                >
                  {cat === 'All' ? 'All categories' : cat}
                </button>
              ))}
            </div>

            <p className="text-sm text-[#52525B] tabular-nums">
              Showing {filteredItems.length} of {CATALOG_ITEMS.length} items
            </p>
          </div>
        </div>

        {/* Prototype State Switcher (lets reviewer test Loading / Empty / Offline / Error states) */}
        <div className="pt-3 border-t border-[#14261D]/10 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="inline-flex items-center gap-2 text-[#52525B] font-medium">
            <SlidersHorizontal size={16} strokeWidth={2.25} aria-hidden="true" />
            <span>Preview catalog states:</span>
          </span>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Preview UI states">
            {(
              [
                { id: 'live', label: 'Ready' },
                { id: 'loading', label: 'Loading' },
                { id: 'empty', label: 'Empty' },
                { id: 'offline', label: 'Offline' },
                { id: 'error', label: 'Error' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setViewState(s.id)}
                className={`min-h-[36px] px-3 py-1 rounded-[10px] border text-xs font-semibold cursor-pointer ${
                  viewState === s.id
                    ? 'border-[#14261D] bg-[#18181B] text-white'
                    : 'border-[#14261D]/20 bg-[#FAFAF9] text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Offline Banner */}
      {effectiveOffline && (
        <div
          role="status"
          className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-4 sm:p-5 shadow-level-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-3">
            <WifiOff size={22} strokeWidth={2.25} className="text-[#E8722C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display font-extrabold text-[17px] text-[#18181B]">
                You are browsing offline
              </p>
              <p className="text-sm text-[#52525B]">
                Saved catalog items remain readable. Any WhatsApp order draft or enquiry you write will be saved on your phone and ready to send once your network returns.
              </p>
            </div>
          </div>
          {viewState === 'offline' && (
            <button
              type="button"
              onClick={() => setViewState('live')}
              className="interactive-btn min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-sm font-semibold text-[#18181B] whitespace-nowrap cursor-pointer shrink-0"
            >
              Reconnect view
            </button>
          )}
        </div>
      )}

      {/* Error State */}
      {viewState === 'error' ? (
        <section
          role="alert"
          className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-6 sm:p-10 shadow-level-2 max-w-xl mx-auto text-center space-y-4"
        >
          <div className="w-12 h-12 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] flex items-center justify-center mx-auto text-[#E8722C]">
            <AlertCircle size={24} strokeWidth={2.25} aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display font-extrabold text-[22px] text-[#18181B]">
              We could not load this storefront right now
            </h2>
            <p className="text-[16px] text-[#52525B]">
              Your connection dropped while fetching prices. Check your mobile data or retry below—or message us directly.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setViewState('live')}
              className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] text-[#FAFAF9] font-semibold cursor-pointer"
            >
              <RefreshCw size={18} strokeWidth={2.25} aria-hidden="true" />
              <span>Try loading again</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-white text-[#18181B] font-semibold cursor-pointer"
            >
              <span>Go to Contact page</span>
            </button>
          </div>
        </section>
      ) : viewState === 'loading' ? (
        /* Loading Skeleton State */
        <section aria-label="Loading products and services" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="rounded-[22px] border-[2.5px] border-[#14261D]/30 bg-white p-2 shadow-level-1 space-y-4 animate-pulse"
            >
              <div className="aspect-[4/3] w-full rounded-[14px] bg-[#E4E4E7]" />
              <div className="px-3 pb-4 space-y-3">
                <div className="h-3.5 w-1/2 rounded bg-[#E4E4E7]" />
                <div className="h-6 w-4/5 rounded bg-[#E4E4E7]" />
                <div className="h-4 w-full rounded bg-[#E4E4E7]" />
                <div className="pt-2 flex items-center justify-between">
                  <div className="h-6 w-24 rounded bg-[#E4E4E7]" />
                  <div className="h-11 w-28 rounded-[14px] bg-[#E4E4E7]" />
                </div>
              </div>
            </div>
          ))}
        </section>
      ) : filteredItems.length === 0 ? (
        /* Empty State */
        <section className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-6 sm:p-10 shadow-level-2 max-w-xl mx-auto text-center space-y-4">
          <h2 className="font-display font-extrabold text-[22px] text-[#18181B]">
            No matching products or services here yet
          </h2>
          <p className="text-[16px] text-[#52525B]">
            {searchQuery
              ? `Nothing matched "${searchQuery}". Reset your filters to see all sample items, or send a custom request on our Contact page.`
              : 'There are no items in this filter yet. Reset your filters to see all shops, or send a custom request.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleResetFilters}
              className="interactive-btn inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] text-[#FAFAF9] font-semibold cursor-pointer"
            >
              Show all products
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-white text-[#18181B] font-semibold cursor-pointer"
            >
              <MessageCircle size={18} strokeWidth={2.25} aria-hidden="true" />
              <span>Make an enquiry</span>
            </button>
          </div>
        </section>
      ) : (
        /* Uniform Product/Service Bento Grid */
        <section aria-label="Products and services catalog" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const biz = BUSINESSES.find((b) => b.id === item.businessId);
            return (
              <article
                key={item.id}
                className="interactive-card rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-2 shadow-level-1 flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="block w-full text-left rounded-[14px] cursor-pointer"
                    aria-label={`View details for ${item.name}`}
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      serviceIllustration={item.serviceIllustration}
                      itemTitle={item.name}
                    />
                  </button>

                  <div className="px-3 pt-4 pb-2 space-y-1.5">
                    {/* Clean unboxed metadata */}
                    <p className="text-xs font-medium text-[#52525B] truncate">
                      {biz?.name} · {biz?.city} · {item.kind}
                    </p>

                    <h2 className="font-display font-extrabold text-[20px] text-[#18181B] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectItem(item)}
                        className="text-left hover:text-[#E8722C] transition-colors cursor-pointer"
                      >
                        {item.name}
                      </button>
                    </h2>

                    <p className="text-[15px] text-[#52525B] leading-relaxed line-clamp-2">
                      {item.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-3 pb-3 pt-3 mt-2 border-t border-[#14261D]/15 flex items-center justify-between gap-3">
                  <div>
                    {!item.available ? (
                      <div className="flex items-center gap-1.5 text-sm font-semibold text-[#18181B]">
                        <AlertCircle size={16} strokeWidth={2.25} className="text-[#E8722C] shrink-0" aria-hidden="true" />
                        <span>Unavailable</span>
                      </div>
                    ) : item.priceNaira !== null ? (
                      <div>
                        <p className="font-display font-extrabold text-[20px] text-[#18181B] tabular-nums">
                          {formatNaira(item.priceNaira)}
                        </p>
                        <p className="text-xs text-[#52525B]">{item.unitLabel}</p>
                      </div>
                    ) : (
                      <div>
                        <p className="font-display font-extrabold text-[17px] text-[#18181B]">
                          Price on request
                        </p>
                        <p className="text-xs text-[#52525B]">Ask owner on WhatsApp</p>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className={`interactive-btn inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] font-semibold text-sm whitespace-nowrap shrink-0 cursor-pointer ${
                      item.available
                        ? 'bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9]'
                        : 'bg-white hover:bg-[#FAFAF9] text-[#18181B]'
                    }`}
                  >
                    <span>{item.available ? 'View details' : 'Check options'}</span>
                    <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Fallback CTA if visitor cannot find what they need */}
      <section className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display font-extrabold text-[20px] text-[#18181B]">
            Cannot find what you need?
          </h2>
          <p className="text-[16px] text-[#52525B]">
            Tell us what product or service you are looking for and we will pass your enquiry to the right business owner.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href={`https://wa.me/${contactSettings.whatsappDigits}?text=${encodeURIComponent(
              'Hello Everyday Elegance, I am browsing your catalog and would like to ask about an item.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold whitespace-nowrap"
          >
            <MessageCircle size={18} strokeWidth={2.25} aria-hidden="true" />
            <span>Text us on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-white text-[#18181B] font-semibold whitespace-nowrap cursor-pointer"
          >
            <span>Make an enquiry</span>
          </button>
        </div>
      </section>
    </main>
  );
};
