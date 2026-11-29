import React, { useState } from 'react';
import {
  ArrowLeft,
  MessageCircle,
  AlertCircle,
  WifiOff,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { BUSINESSES } from '../data/storefronts';
import type { ContactSettings } from './ContactSettingsModal';

export interface SavedOfflineEnquiry {
  id: string;
  name: string;
  contact: string;
  businessName: string;
  message: string;
  createdAt: string;
}

interface ContactEnquiryViewProps {
  prefillItemName?: string;
  prefillBusinessName?: string;
  onBackToExplore: () => void;
  isBrowserOffline: boolean;
  contactSettings: ContactSettings;
  savedDrafts: SavedOfflineEnquiry[];
  onSaveDraft: (draft: SavedOfflineEnquiry) => void;
  onRemoveDraft: (id: string) => void;
}

export const ContactEnquiryView: React.FC<ContactEnquiryViewProps> = ({
  prefillItemName,
  prefillBusinessName,
  onBackToExplore,
  isBrowserOffline,
  contactSettings,
  savedDrafts,
  onSaveDraft,
  onRemoveDraft,
}) => {
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [businessName, setBusinessName] = useState(
    prefillBusinessName || BUSINESSES[0].name
  );
  const [message, setMessage] = useState(
    prefillItemName
      ? `Hello, I would like to ask about "${prefillItemName}".`
      : ''
  );

  const [formError, setFormError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [sentRecord, setSentRecord] = useState<SavedOfflineEnquiry | null>(null);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (name.trim().length < 2) {
      setFormError('Please enter your name so the business owner knows who to reply to.');
      return;
    }

    const contactClean = phoneOrEmail.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactClean);
    const digitsOnly = contactClean.replace(/\D/g, '');
    const looksLikePhone = digitsOnly.length >= 10 && digitsOnly.length <= 14;

    if (!looksLikeEmail && !looksLikePhone) {
      setFormError(
        'Please enter a valid Nigerian phone number (for example 0803 412 9801) or an email address.'
      );
      return;
    }

    if (message.trim().length < 8) {
      setFormError('Please tell us briefly what product, service, or price quote you need.');
      return;
    }

    setIsSending(true);
    setTimeout(() => {
      const record: SavedOfflineEnquiry = {
        id: `enq-${Date.now()}`,
        name: name.trim(),
        contact: contactClean,
        businessName,
        message: message.trim(),
        createdAt: new Date().toLocaleTimeString('en-NG', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      if (isBrowserOffline) {
        onSaveDraft(record);
      }

      setIsSending(false);
      setSentRecord(record);
    }, 250);
  };

  const handleReset = () => {
    setSentRecord(null);
    setMessage('');
    setFormError(null);
  };

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-12 space-y-6 animate-rise">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToExplore}
          className="min-h-[44px] inline-flex items-center gap-2 text-[15px] font-semibold text-[#18181B] hover:text-[#E8722C] cursor-pointer"
        >
          <ArrowLeft size={20} strokeWidth={2.25} aria-hidden="true" />
          <span>Back to products &amp; services</span>
        </button>

        <p className="text-sm text-[#52525B]">Contact &amp; custom enquiries</p>
      </div>

      {/* Single column form layout */}
      <section className="max-w-xl mx-auto space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-[#E8722C]">Send an enquiry</p>
          <h1 className="font-display font-extrabold text-[clamp(1.75rem,3.5vw,2.5rem)] text-[#18181B] text-balance">
            Ask a business owner or request an item
          </h1>
          <p className="text-[16px] text-[#52525B]">
            Text us directly on WhatsApp for a quick reply, or leave your note in the enquiry form below.
          </p>
        </div>

        {/* Direct one-tap WhatsApp text card */}
        <div className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-4 sm:p-5 shadow-level-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="font-display font-extrabold text-[18px] text-[#18181B]">
              Chat directly on WhatsApp
            </p>
            <p className="text-sm text-[#52525B] tabular-nums">
              {contactSettings.whatsappDisplay} · {contactSettings.email}
            </p>
          </div>
          <a
            href={`https://wa.me/${contactSettings.whatsappDigits}?text=${encodeURIComponent(
              prefillItemName
                ? `Hello Everyday Elegance, I would like to ask about "${prefillItemName}".`
                : 'Hello Everyday Elegance, I have an enquiry about your products and services.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-sm shadow-level-1 whitespace-nowrap shrink-0"
          >
            <MessageCircle size={18} strokeWidth={2.25} aria-hidden="true" />
            <span>Text us on WhatsApp</span>
          </a>
        </div>

        {isBrowserOffline && (
          <div
            role="status"
            className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-4 shadow-level-1 flex items-start gap-3"
          >
            <WifiOff size={20} strokeWidth={2.25} className="text-[#E8722C] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#52525B]">
              You are offline. Submitting this form will save your enquiry on this device so you can sync and send it once data returns.
            </p>
          </div>
        )}

        {sentRecord ? (
          <div
            role="status"
            className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-6 sm:p-8 shadow-level-2 space-y-4"
          >
            <div className="w-12 h-12 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] flex items-center justify-center">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="#E8722C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-check-draw"
                />
              </svg>
            </div>
            <div className="space-y-1.5">
              <h2 className="font-display font-extrabold text-[22px] text-[#18181B]">
                {isBrowserOffline
                  ? 'Enquiry saved for when you are back online'
                  : `Enquiry sent to ${sentRecord.businessName}`}
              </h2>
              <p className="text-[16px] text-[#52525B]">
                Thank you, {sentRecord.name}. We recorded your message for{' '}
                <span className="font-medium text-[#18181B]">{sentRecord.contact}</span>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] text-[#FAFAF9] font-semibold cursor-pointer"
              >
                <span>Write another enquiry</span>
              </button>
              <button
                type="button"
                onClick={onBackToExplore}
                className="interactive-btn inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-white text-[#18181B] font-semibold cursor-pointer"
              >
                <span>Return to products</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={validateAndSubmit}
            noValidate
            className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-2 space-y-4"
          >
            {formError && (
              <div
                role="alert"
                className="rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] p-3.5 flex items-start gap-2.5 text-sm text-[#18181B]"
              >
                <AlertCircle size={18} strokeWidth={2.25} className="text-[#E8722C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            <div>
              <label htmlFor="contact-business" className="block text-sm font-semibold text-[#18181B] mb-1">
                Which business or team?
              </label>
              <select
                id="contact-business"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-[16px] text-[#18181B]"
              >
                {BUSINESSES.map((b) => (
                  <option key={b.id} value={b.name}>
                    {b.name} ({b.city})
                  </option>
                ))}
                <option value="Everyday Elegance Support Team">Everyday Elegance Support Team (Set up my own shop)</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold text-[#18181B] mb-1">
                Your full name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aminat Yusuf"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-[16px] text-[#18181B]"
              />
            </div>

            <div>
              <label htmlFor="contact-reply" className="block text-sm font-semibold text-[#18181B] mb-1">
                Phone number or email
              </label>
              <input
                id="contact-reply"
                type="text"
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                placeholder="e.g. 0803 412 9801 or aminat@example.ng"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-[16px] text-[#18181B]"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-[#18181B] mb-1">
                What do you need?
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe the item, quantity, delivery city, or question..."
                className="w-full px-3.5 py-2.5 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-[16px] text-[#18181B]"
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="interactive-btn w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-[16px] shadow-level-1 cursor-pointer disabled:opacity-70"
            >
              {isSending ? (
                <>
                  <Loader2 size={18} strokeWidth={2.25} className="animate-spin" aria-hidden="true" />
                  <span>Sending enquiry...</span>
                </>
              ) : (
                <>
                  <MessageCircle size={18} strokeWidth={2.25} aria-hidden="true" />
                  <span>{isBrowserOffline ? 'Save enquiry offline' : 'Send enquiry'}</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Queued offline drafts with sync/undo option */}
        {savedDrafts.length > 0 && (
          <div className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 shadow-level-1 space-y-3">
            <h2 className="font-display font-extrabold text-[18px] text-[#18181B]">
              Saved offline drafts ({savedDrafts.length})
            </h2>
            <ul className="space-y-2.5">
              {savedDrafts.map((d) => (
                <li
                  key={d.id}
                  className="p-3 rounded-[14px] border-2 border-[#14261D]/20 bg-[#FAFAF9] flex items-start justify-between gap-3"
                >
                  <div className="text-sm space-y-0.5">
                    <p className="font-semibold text-[#18181B]">
                      {d.businessName} · {d.createdAt}
                    </p>
                    <p className="text-[#52525B] line-clamp-2">{d.message}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveDraft(d.id)}
                    className="min-h-[44px] px-3 inline-flex items-center gap-1 text-xs font-semibold text-[#18181B] hover:text-[#E8722C] shrink-0 cursor-pointer"
                  >
                    <RotateCcw size={14} strokeWidth={2.25} aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
};
