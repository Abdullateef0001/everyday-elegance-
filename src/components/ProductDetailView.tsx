import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  AlertCircle,
  MessageCircle,
  MapPin,
  Clock,
  Truck,
  Minus,
  Plus,
  Copy,
  ExternalLink,
  X,
  WifiOff,
  Info,
  Share2,
} from 'lucide-react';
import {
  BUSINESSES,
  formatNaira,
  type CatalogItem,
} from '../data/storefronts';
import { ResilientImage } from './ResilientImage';
import type { PageRoute } from './Navbar';
import type { ContactSettings } from './ContactSettingsModal';

interface ProductDetailViewProps {
  item: CatalogItem;
  onBackToExplore: () => void;
  onContactWithItem: (itemName: string, businessName: string) => void;
  onNavigate: (route: PageRoute) => void;
  isBrowserOffline: boolean;
  contactSettings: ContactSettings;
  onSaveOfflineDraft: (draft: { itemName: string; businessName: string; message: string }) => void;
  onSubmitWhatsAppOrder: (payload: {
    item: CatalogItem;
    quantity: number;
    customerName: string;
    deliveryNote: string;
  }) => void;
  onShareItem: (item: CatalogItem) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  item,
  onBackToExplore,
  onContactWithItem,
  isBrowserOffline,
  contactSettings,
  onSaveOfflineDraft,
  onSubmitWhatsAppOrder,
  onShareItem,
}) => {
  const business = BUSINESSES.find((b) => b.id === item.businessId) ?? BUSINESSES[0];
  const [quantity, setQuantity] = useState(1);
  const [whatsappModalOpen, setWhatsappModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [savedOffline, setSavedOffline] = useState(false);

  const computedTotal =
    item.priceNaira !== null ? item.priceNaira * quantity : null;

  const buildWhatsAppMessage = () => {
    const greeting = `Hello ${business.ownerName} (${business.name}),`;
    const caller = customerName.trim() ? `My name is ${customerName.trim()}. ` : '';

    if (!item.available) {
      return `${greeting}\n${caller}I saw "${item.name}" on Everyday Elegance and noticed it is currently unavailable. Could you please let me know when the next batch is ready?${
        customerNote.trim() ? `\nNote: ${customerNote.trim()}` : ''
      }`;
    }

    if (item.priceNaira === null) {
      return `${greeting}\n${caller}I would like to ask for a Naira price quote on "${item.name}".${
        customerNote.trim() ? `\nDetails: ${customerNote.trim()}` : ''
      }`;
    }

    return `${greeting}\n${caller}I would like to order:\n- Item: ${item.name}\n- Quantity: ${quantity}\n- Total: ${formatNaira(
      computedTotal ?? item.priceNaira
    )}${customerNote.trim() ? `\n- Note: ${customerNote.trim()}` : ''}\nPlease confirm availability and delivery fee.`;
  };

  const targetWhatsAppDigits = contactSettings.applyToAllShops
    ? contactSettings.whatsappDigits
    : business.whatsappNumber;

  const whatsappUrl = `https://wa.me/${targetWhatsAppDigits}?text=${encodeURIComponent(
    buildWhatsAppMessage()
  )}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveOffline = () => {
    onSaveOfflineDraft({
      itemName: item.name,
      businessName: business.name,
      message: buildWhatsAppMessage(),
    });
    setSavedOffline(true);
  };

  const primaryCtaLabel = !item.available
    ? 'Ask about restock on WhatsApp'
    : item.priceNaira === null
    ? 'Ask owner for price on WhatsApp'
    : 'Order on WhatsApp';

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-12 space-y-6 animate-rise">
      {/* Top breadcrumb / Step 3 header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToExplore}
          className="min-h-[44px] inline-flex items-center gap-2 text-[15px] font-semibold text-[#18181B] hover:text-[#E8722C] cursor-pointer"
        >
          <ArrowLeft size={20} strokeWidth={2.25} aria-hidden="true" />
          <span>Back to products &amp; services</span>
        </button>

        <div className="flex items-center gap-3">
          <p className="text-sm text-[#52525B] tabular-nums hidden sm:block">
            Step 3 of 3 · Details, images &amp; price
          </p>
          <button
            type="button"
            onClick={() => onShareItem(item)}
            className="interactive-btn min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-white text-[#18181B] font-semibold text-sm inline-flex items-center gap-2 shadow-level-1 whitespace-nowrap cursor-pointer"
          >
            <Share2 size={16} strokeWidth={2.25} aria-hidden="true" />
            <span>Share item</span>
          </button>
        </div>
      </div>

      {/* Contiguous Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Image & Business Context */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-2 sm:p-3 shadow-level-2">
            <ResilientImage
              src={item.imageUrl}
              alt={item.imageAlt}
              serviceIllustration={item.serviceIllustration}
              itemTitle={item.name}
            />
          </div>

          {/* Key Details & Pickup Info */}
          <div className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-1 space-y-4">
            <h2 className="font-display font-extrabold text-[20px] text-[#18181B]">
              About this {item.kind.toLowerCase()}
            </h2>
            <p className="text-[16px] text-[#52525B] leading-[1.55] max-w-[60ch]">
              {item.fullDescription}
            </p>

            <ul className="space-y-2 pt-2">
              {item.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[16px] text-[#18181B]">
                  <Check
                    size={20}
                    strokeWidth={2.25}
                    className="text-[#E8722C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#14261D]/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin size={18} strokeWidth={2.25} className="text-[#14261D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#18181B]">Pickup location</p>
                  <p className="text-[#52525B]">{business.pickupAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Truck size={18} strokeWidth={2.25} className="text-[#14261D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#18181B]">Delivery &amp; timing</p>
                  <p className="text-[#52525B]">{item.leadTime}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Purchase / Enquiry Module */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-2 space-y-5">
          <div className="space-y-1.5">
            <p className="text-sm font-medium text-[#52525B]">
              {business.name} · {business.neighbourhood}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(1.625rem,3vw,2.25rem)] text-[#18181B] text-balance">
              {item.name}
            </h1>
            <p className="text-[16px] text-[#52525B]">{item.shortDescription}</p>
          </div>

          {/* Price or Edge-Case State Block */}
          {!item.available ? (
            <div
              role="status"
              className="rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] p-4 space-y-2"
            >
              <div className="flex items-center gap-2 font-display font-extrabold text-[18px] text-[#18181B]">
                <AlertCircle size={20} strokeWidth={2.25} className="text-[#E8722C] shrink-0" aria-hidden="true" />
                <span>Currently unavailable</span>
              </div>
              <p className="text-[15px] text-[#52525B]">
                {item.unavailableReason} {item.restockEstimate ? `${item.restockEstimate}.` : ''}
              </p>
              {item.priceNaira !== null && (
                <p className="text-sm text-[#52525B] tabular-nums">
                  Usual price: {formatNaira(item.priceNaira)} {item.unitLabel}
                </p>
              )}
            </div>
          ) : item.priceNaira === null ? (
            <div className="rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] p-4 space-y-1.5">
              <div className="flex items-center gap-2 font-display font-extrabold text-[20px] text-[#18181B]">
                <Info size={20} strokeWidth={2.25} className="text-[#E8722C] shrink-0" aria-hidden="true" />
                <span>Price not listed</span>
              </div>
              <p className="text-[15px] text-[#52525B]">
                Cost depends on your exact measurements or site requirements. Ask {business.ownerName} on WhatsApp for a Naira quote.
              </p>
            </div>
          ) : (
            <div className="pt-1 space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-display font-extrabold text-[32px] text-[#18181B] tabular-nums">
                    {formatNaira(computedTotal ?? item.priceNaira)}
                  </p>
                  <p className="text-sm text-[#52525B] tabular-nums">
                    {formatNaira(item.priceNaira)} {item.unitLabel}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18181B]">
                  <Check size={18} strokeWidth={2.25} className="text-[#E8722C]" aria-hidden="true" />
                  <span>Available</span>
                </span>
              </div>

              {/* Quantity stepper */}
              <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#14261D]/15">
                <span className="text-[16px] font-medium text-[#18181B]">Quantity</span>
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-11 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] hover:bg-white flex items-center justify-center text-[#18181B] cursor-pointer"
                  >
                    <Minus size={18} strokeWidth={2.25} aria-hidden="true" />
                  </button>
                  <span
                    aria-live="polite"
                    className="w-10 text-center font-display font-extrabold text-[18px] text-[#18181B] tabular-nums"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-11 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] hover:bg-white flex items-center justify-center text-[#18181B] cursor-pointer"
                  >
                    <Plus size={18} strokeWidth={2.25} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Primary & Secondary Actions */}
          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setSavedOffline(false);
                setWhatsappModalOpen(true);
              }}
              className="interactive-btn w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-[16px] shadow-level-1 cursor-pointer"
            >
              <MessageCircle size={20} strokeWidth={2.25} aria-hidden="true" />
              <span>{primaryCtaLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => onContactWithItem(item.name, business.name)}
              className="interactive-btn w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-white hover:bg-[#FAFAF9] text-[#18181B] font-semibold text-[15px] shadow-level-1 cursor-pointer"
            >
              <span>Send enquiry without WhatsApp</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#18181B] hover:text-[#E8722C] underline-offset-4 hover:underline"
            >
              <ExternalLink size={16} strokeWidth={2.25} aria-hidden="true" />
              <span>Or jump straight into WhatsApp chat</span>
            </a>
          </div>

          {/* Owner reply indicator */}
          <div className="pt-3 border-t border-[#14261D]/15 flex items-center gap-2 text-sm text-[#52525B]">
            <Clock size={16} strokeWidth={2.25} className="text-[#14261D] shrink-0" aria-hidden="true" />
            <span>
              {business.ownerName} · {business.replyTime}
            </span>
          </div>
        </aside>
      </div>

      {/* WhatsApp Message Preview Modal */}
      {whatsappModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
          className="fixed inset-0 z-50 bg-[#18181B]/50 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-3 space-y-4 animate-rise">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#E8722C]">
                  Direct to {business.name}
                </p>
                <h2
                  id="whatsapp-modal-title"
                  className="font-display font-extrabold text-[22px] text-[#18181B]"
                >
                  Review your WhatsApp message
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappModalOpen(false)}
                aria-label="Close WhatsApp preview"
                className="w-11 h-11 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] flex items-center justify-center text-[#18181B] cursor-pointer shrink-0"
              >
                <X size={20} strokeWidth={2.25} aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="wa-customer-name"
                  className="block text-sm font-medium text-[#18181B] mb-1"
                >
                  Your name (optional)
                </label>
                <input
                  id="wa-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Kehinde Balogun"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-[15px] text-[#18181B]"
                />
              </div>
              <div>
                <label
                  htmlFor="wa-customer-note"
                  className="block text-sm font-medium text-[#18181B] mb-1"
                >
                  Delivery area or note
                </label>
                <input
                  id="wa-customer-note"
                  type="text"
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="e.g. Oke-Fia, Osogbo"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-[15px] text-[#18181B]"
                />
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-[#18181B] mb-1">
                Message ready for {business.ownerName}
              </p>
              <pre className="whitespace-pre-wrap font-body text-[15px] leading-relaxed text-[#18181B] bg-[#FAFAF9] border-2 border-[#14261D]/30 rounded-[14px] p-3.5">
                {buildWhatsAppMessage()}
              </pre>
            </div>

            {isBrowserOffline ? (
              <div className="rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] p-3.5 space-y-2">
                <p className="flex items-center gap-2 text-sm font-semibold text-[#18181B]">
                  <WifiOff size={18} strokeWidth={2.25} className="text-[#E8722C]" aria-hidden="true" />
                  <span>You are currently offline</span>
                </p>
                {savedOffline ? (
                  <p className="flex items-center gap-2 text-sm text-[#18181B] font-medium">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="#E8722C"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-check-draw"
                      />
                    </svg>
                    <span>Saved locally—we will keep this ready when you reconnect.</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleSaveOffline}
                    className="interactive-btn w-full min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#E8722C] text-[#FAFAF9] font-semibold text-sm cursor-pointer"
                  >
                    Save order note to send later
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setWhatsappModalOpen(false);
                    onSubmitWhatsAppOrder({
                      item,
                      quantity,
                      customerName: customerName.trim() || 'Walk-in WhatsApp buyer',
                      deliveryNote: customerNote.trim() || `${business.city} delivery`,
                    });
                  }}
                  className="interactive-btn w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-[15px] shadow-level-1 cursor-pointer"
                >
                  <MessageCircle size={18} strokeWidth={2.25} aria-hidden="true" />
                  <span>Send WhatsApp order &amp; notify owner</span>
                </button>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-btn flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-white text-[#18181B] font-semibold text-sm shadow-level-1"
                  >
                    <ExternalLink size={16} strokeWidth={2.25} aria-hidden="true" />
                    <span>Open WhatsApp app</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-white text-[#18181B] font-semibold text-sm shadow-level-1 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d="M5 13l4 4L19 7"
                            stroke="#E8722C"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="animate-check-draw"
                          />
                        </svg>
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} strokeWidth={2.25} aria-hidden="true" />
                        <span>Copy text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
