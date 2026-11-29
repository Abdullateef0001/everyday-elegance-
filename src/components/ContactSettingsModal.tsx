import React, { useState, useEffect } from 'react';
import { X, AlertCircle, MessageCircle, Mail } from 'lucide-react';

export interface ContactSettings {
  whatsappDigits: string;
  whatsappDisplay: string;
  email: string;
  applyToAllShops: boolean;
}

export const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  whatsappDigits: '2348034129801',
  whatsappDisplay: '+234 803 412 9801',
  email: 'hello@everydayelegance.ng',
  applyToAllShops: true,
};

export function normalizeNigerianWhatsApp(raw: string): {
  digits: string;
  display: string;
} | null {
  const trimmed = raw.trim();
  const digitsOnly = trimmed.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    return null;
  }
  let normalized = digitsOnly;
  if (digitsOnly.startsWith('0') && digitsOnly.length === 11) {
    normalized = `234${digitsOnly.slice(1)}`;
  }
  const display = trimmed.startsWith('+')
    ? trimmed
    : normalized.startsWith('234') && normalized.length === 13
    ? `+234 ${normalized.slice(3, 6)} ${normalized.slice(6, 9)} ${normalized.slice(9)}`
    : `+${normalized}`;

  return { digits: normalized, display };
}

interface ContactSettingsModalProps {
  isOpen: boolean;
  currentSettings: ContactSettings;
  onClose: () => void;
  onSave: (next: ContactSettings) => void;
}

export const ContactSettingsModal: React.FC<ContactSettingsModalProps> = ({
  isOpen,
  currentSettings,
  onClose,
  onSave,
}) => {
  const [phoneInput, setPhoneInput] = useState(currentSettings.whatsappDisplay);
  const [emailInput, setEmailInput] = useState(currentSettings.email);
  const [applyAll, setApplyAll] = useState(currentSettings.applyToAllShops);
  const [error, setError] = useState<string | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPhoneInput(currentSettings.whatsappDisplay);
      setEmailInput(currentSettings.email);
      setApplyAll(currentSettings.applyToAllShops);
      setError(null);
      setSavedSuccess(false);
    }
  }, [isOpen, currentSettings]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedPhone = normalizeNigerianWhatsApp(phoneInput);
    if (!parsedPhone) {
      setError(
        'Please enter a valid WhatsApp number (for example 0803 412 9801 or +234 803 412 9801).'
      );
      return;
    }

    const emailClean = emailInput.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean)) {
      setError('Please enter a valid email address (for example orders@yourbusiness.ng).');
      return;
    }

    onSave({
      whatsappDigits: parsedPhone.digits,
      whatsappDisplay: parsedPhone.display,
      email: emailClean,
      applyToAllShops: applyAll,
    });
    setSavedSuccess(true);
    setTimeout(() => {
      onClose();
    }, 650);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-settings-title"
      className="fixed inset-0 z-50 bg-[#18181B]/50 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-3 space-y-4 animate-rise">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#E8722C]">Everyday Elegance</p>
            <h2
              id="contact-settings-title"
              className="font-display font-extrabold text-[22px] text-[#18181B]"
            >
              Change WhatsApp &amp; email
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact settings"
            className="w-11 h-11 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] flex items-center justify-center text-[#18181B] cursor-pointer shrink-0"
          >
            <X size={20} strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>

        <p className="text-[15px] text-[#52525B]">
          Update your business WhatsApp number and email address. All order buttons and footer links update immediately.
        </p>

        {error && (
          <div
            role="alert"
            className="rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] p-3 flex items-start gap-2.5 text-sm text-[#18181B]"
          >
            <AlertCircle size={18} strokeWidth={2.25} className="text-[#E8722C] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="settings-whatsapp"
              className="block text-sm font-semibold text-[#18181B] mb-1"
            >
              WhatsApp number
            </label>
            <div className="relative">
              <MessageCircle
                size={18}
                strokeWidth={2.25}
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#52525B] pointer-events-none"
              />
              <input
                id="settings-whatsapp"
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="e.g. 0803 412 9801 or +234..."
                className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-[16px] text-[#18181B]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="settings-email"
              className="block text-sm font-semibold text-[#18181B] mb-1"
            >
              Business email
            </label>
            <div className="relative">
              <Mail
                size={18}
                strokeWidth={2.25}
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#52525B] pointer-events-none"
              />
              <input
                id="settings-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="e.g. orders@everydayelegance.ng"
                className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-[16px] text-[#18181B]"
              />
            </div>
          </div>

          <label className="flex items-start gap-3 min-h-[44px] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={applyAll}
              onChange={(e) => setApplyAll(e.target.checked)}
              className="mt-1 w-5 h-5 accent-[#E8722C] rounded cursor-pointer"
            />
            <span className="text-sm text-[#52525B]">
              Use this WhatsApp number for all product and service order buttons too
            </span>
          </label>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="submit"
              className="interactive-btn flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-[15px] shadow-level-1 cursor-pointer"
            >
              {savedSuccess ? (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="#FAFAF9"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="animate-check-draw"
                    />
                  </svg>
                  <span>Saved</span>
                </>
              ) : (
                <span>Save contact details</span>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="interactive-btn inline-flex items-center justify-center min-h-[48px] px-4 py-2.5 rounded-[14px] border-2 border-[#14261D] bg-white text-[#18181B] font-semibold text-[15px] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
