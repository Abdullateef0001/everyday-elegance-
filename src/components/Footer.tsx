import React from 'react';
import { MessageCircle, Mail, MapPin, Pencil, Share2 } from 'lucide-react';
import { Logo } from './Logo';
import type { PageRoute } from './Navbar';
import type { ContactSettings } from './ContactSettingsModal';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  contactSettings: ContactSettings;
  onOpenContactSettings: () => void;
  onShareSite: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  contactSettings,
  onOpenContactSettings,
  onShareSite,
}) => {
  return (
    <footer className="border-t-[2.5px] border-[#14261D] bg-white mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <Logo />
            <p className="text-[16px] text-[#52525B] max-w-[42ch] leading-relaxed">
              Affordable showcase pages for Nigerian small businesses. Know what sold today, in one tap.
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-[#52525B]">
              <MapPin size={18} strokeWidth={2.25} className="text-[#14261D]" aria-hidden="true" />
              <span>Osogbo, Osun State</span>
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-lg font-extrabold text-[#18181B]">
              Pages
            </h3>
            <ul className="space-y-1 text-[16px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="min-h-[44px] inline-flex items-center text-[#52525B] hover:text-[#18181B] underline-offset-4 hover:underline cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('explore')}
                  className="min-h-[44px] inline-flex items-center text-[#52525B] hover:text-[#18181B] underline-offset-4 hover:underline cursor-pointer"
                >
                  Explore products &amp; services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('orders')}
                  className="min-h-[44px] inline-flex items-center text-[#52525B] hover:text-[#18181B] underline-offset-4 hover:underline cursor-pointer"
                >
                  Today&apos;s sales &amp; confirmations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'how-it-works')}
                  className="min-h-[44px] inline-flex items-center text-[#52525B] hover:text-[#18181B] underline-offset-4 hover:underline cursor-pointer"
                >
                  How it works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="min-h-[44px] inline-flex items-center text-[#52525B] hover:text-[#18181B] underline-offset-4 hover:underline cursor-pointer"
                >
                  Contact &amp; enquiries
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-lg font-extrabold text-[#18181B]">
              Talk to our team
            </h3>
            <div className="space-y-2">
              <a
                href={`https://wa.me/${contactSettings.whatsappDigits}?text=${encodeURIComponent(
                  'Hello Everyday Elegance, I would like to set up a business page.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 text-[16px] font-medium text-[#18181B] hover:text-[#E8722C] underline-offset-4 hover:underline"
              >
                <MessageCircle size={20} strokeWidth={2.25} aria-hidden="true" />
                <span>WhatsApp Support ({contactSettings.whatsappDisplay})</span>
              </a>
              <div>
                <a
                  href={`mailto:${contactSettings.email}`}
                  className="min-h-[44px] inline-flex items-center gap-2 text-[16px] text-[#52525B] hover:text-[#18181B] underline-offset-4 hover:underline"
                >
                  <Mail size={20} strokeWidth={2.25} aria-hidden="true" />
                  <span>{contactSettings.email}</span>
                </a>
              </div>
              <div className="pt-1 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onOpenContactSettings}
                  className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] hover:bg-white text-sm font-semibold text-[#18181B] cursor-pointer"
                >
                  <Pencil size={15} strokeWidth={2.25} aria-hidden="true" />
                  <span>Change WhatsApp &amp; email</span>
                </button>
                <button
                  type="button"
                  onClick={onShareSite}
                  className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[14px] border-2 border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-sm font-semibold text-[#FAFAF9] cursor-pointer"
                >
                  <Share2 size={15} strokeWidth={2.25} aria-hidden="true" />
                  <span>Share site</span>
                </button>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-4 text-sm text-[#52525B]">
              <button
                type="button"
                onClick={() => onNavigate('home', 'faq')}
                className="min-h-[44px] inline-flex items-center hover:text-[#18181B] underline-offset-4 hover:underline cursor-pointer"
              >
                Instagram (@everydayelegance.ng)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="min-h-[44px] inline-flex items-center hover:text-[#18181B] underline-offset-4 hover:underline cursor-pointer"
              >
                X / Twitter
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#14261D]/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-[#52525B]">
          <p>© {new Date().getFullYear()} Everyday Elegance Nigeria. Built for independent merchants.</p>
          <p>All sample prices shown in Nigerian Naira (₦).</p>
        </div>
      </div>
    </footer>
  );
};
