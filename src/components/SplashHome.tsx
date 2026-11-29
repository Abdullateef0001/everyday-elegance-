import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Store,
  Check,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import {
  HERO_IMAGE,
  BUSINESSES,
  HOW_IT_WORKS_STEPS,
  BENTO_BENEFITS,
  SOCIAL_PROOF_NUMBERS,
  TESTIMONIALS,
  FAQ_ITEMS,
} from '../data/storefronts';
import { ResilientImage } from './ResilientImage';
import type { PageRoute } from './Navbar';
import type { ContactSettings } from './ContactSettingsModal';

interface SplashHomeProps {
  onExploreAll: (businessId?: string) => void;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  contactSettings: ContactSettings;
}

export const SplashHome: React.FC<SplashHomeProps> = ({
  onExploreAll,
  onNavigate,
  contactSettings,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <main id="top" className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8 space-y-16 sm:space-y-24">
      {/* 1. Hero / Initial Splash Screen */}
      <section aria-labelledby="hero-heading" className="animate-rise">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left focal column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-2">
            <div className="space-y-5">
              <p className="text-sm font-semibold text-[#52525B]">
                Built for Nigerian small businesses
              </p>

              <h1
                id="hero-heading"
                className="font-display font-extrabold text-[clamp(2.25rem,4.6vw,3.75rem)] tracking-[-0.03em] leading-[1.05] text-[#18181B] text-balance"
              >
                Know what sold today, in one tap.
              </h1>

              <p className="text-[16px] sm:text-[18px] text-[#52525B] max-w-[54ch] leading-[1.55]">
                Give your business a calm, trusted page with real product photos, Naira prices, and direct WhatsApp orders—designed for phones first.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onExploreAll('all')}
                  className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-[16px] shadow-level-1 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore products &amp; services</span>
                  <ArrowRight size={20} strokeWidth={2.25} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('orders')}
                  className="interactive-btn inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-[14px] border-[2.5px] border-[#14261D] bg-white hover:bg-[#FAFAF9] text-[#18181B] font-semibold text-[16px] shadow-level-1 whitespace-nowrap cursor-pointer"
                >
                  Check today&apos;s sales
                </button>
              </div>
            </div>

            {/* Quick-jump sample Nigerian businesses */}
            <div className="pt-4 border-t border-[#14261D]/15 space-y-3">
              <p className="text-sm font-medium text-[#52525B]">
                Or jump straight into a sample Nigerian shop:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {BUSINESSES.map((biz) => (
                  <button
                    key={biz.id}
                    type="button"
                    onClick={() => onExploreAll(biz.id)}
                    className="interactive-card text-left p-3 rounded-[14px] border-2 border-[#14261D] bg-white shadow-level-1 min-h-[44px] cursor-pointer"
                  >
                    <span className="block font-display font-extrabold text-[15px] text-[#18181B] truncate">
                      {biz.name}
                    </span>
                    <span className="block text-xs text-[#52525B] mt-0.5 truncate">
                      {biz.category} · {biz.city}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right visual column */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-2 sm:p-3 shadow-level-2 flex flex-col justify-between">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px]"
              />
              <div className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-sm text-[#52525B]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#18181B]">
                  <MapPin size={16} strokeWidth={2.25} className="text-[#E8722C]" aria-hidden="true" />
                  <span>{HERO_IMAGE.caption}</span>
                </span>
                <span className="tabular-nums text-xs text-[#52525B]">
                  3-step mobile journey
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How it works (Three simple steps) */}
      <section
        id="how-it-works"
        aria-labelledby="how-heading"
        className="scroll-mt-24 space-y-6 animate-rise"
        style={{ animationDelay: '60ms' }}
      >
        <div className="space-y-2 max-w-[60ch]">
          <p className="text-sm font-semibold text-[#E8722C]">How it works</p>
          <h2
            id="how-heading"
            className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.5rem)] text-[#18181B] text-balance"
          >
            Three simple steps from photo to paid order
          </h2>
          <p className="text-[16px] text-[#52525B]">
            No coding, no complicated dashboard. Your customers move from link to WhatsApp in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <article
              key={step.number}
              className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-1 flex flex-col gap-3"
            >
              <span className="font-display font-extrabold text-[25px] text-[#E8722C] tabular-nums">
                {step.number}.
              </span>
              <h3 className="font-display font-extrabold text-[20px] text-[#18181B]">
                {step.title}
              </h3>
              <p className="text-[16px] text-[#52525B] leading-[1.55]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Features / Benefits (Asymmetric Bento Grid) */}
      <section
        aria-labelledby="benefits-heading"
        className="space-y-6 animate-rise"
        style={{ animationDelay: '120ms' }}
      >
        <div className="space-y-2 max-w-[60ch]">
          <p className="text-sm font-semibold text-[#E8722C]">What you get</p>
          <h2
            id="benefits-heading"
            className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.5rem)] text-[#18181B] text-balance"
          >
            Made for how small businesses actually sell in Nigeria
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {BENTO_BENEFITS.map((item) => (
            <article
              key={item.id}
              className={`${item.span} rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-1 flex flex-col justify-between gap-4`}
            >
              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#52525B]">{item.eyebrow}</p>
                <h3 className="font-display font-extrabold text-[22px] sm:text-[25px] text-[#18181B] text-balance">
                  {item.title}
                </h3>
                <p className="text-[16px] text-[#52525B] max-w-[56ch] leading-[1.55]">
                  {item.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#14261D]/15 flex items-center gap-2 text-sm font-semibold text-[#18181B]">
                <Check size={18} strokeWidth={2.25} className="text-[#E8722C] shrink-0" aria-hidden="true" />
                <span>{item.highlight}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Social Proof (Numbers + Attributable Nigerian Testimonials) */}
      <section
        aria-labelledby="proof-heading"
        className="space-y-6 animate-rise"
        style={{ animationDelay: '180ms' }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-[56ch]">
            <p className="text-sm font-semibold text-[#E8722C]">Trusted on the street</p>
            <h2
              id="proof-heading"
              className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.5rem)] text-[#18181B] text-balance"
            >
              Real Nigerian merchants using one clean link
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-4 shadow-level-1">
            {SOCIAL_PROOF_NUMBERS.map((stat) => (
              <div key={stat.label} className="space-y-0.5">
                <p className="font-display font-extrabold text-[22px] sm:text-[25px] text-[#18181B] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-[#52525B] leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-1 flex flex-col justify-between gap-5"
            >
              <p className="text-[16px] text-[#18181B] leading-[1.55]">
                “{t.quote}”
              </p>
              <div className="space-y-2 pt-3 border-t border-[#14261D]/15">
                <p className="text-sm font-semibold text-[#E8722C] tabular-nums">
                  {t.outcome}
                </p>
                <div>
                  <p className="font-display font-extrabold text-[16px] text-[#18181B]">
                    {t.name}
                  </p>
                  <p className="text-sm text-[#52525B]">
                    {t.role} · {t.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. FAQ (Answers that remove doubt) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-4 space-y-2">
          <p className="text-sm font-semibold text-[#E8722C]">Common questions</p>
          <h2
            id="faq-heading"
            className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.5rem)] text-[#18181B] text-balance"
          >
            Straight answers before you start
          </h2>
          <p className="text-[16px] text-[#52525B]">
            Still have a question for your business? Send us an enquiry directly.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[14px] border-[2.5px] border-[#14261D] bg-white text-[#18181B] font-semibold text-[15px] shadow-level-1 cursor-pointer"
            >
              <MessageCircle size={18} strokeWidth={2.25} aria-hidden="true" />
              <span>Ask us a question</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-3">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white shadow-level-1 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full min-h-[56px] px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display font-extrabold text-[18px] text-[#18181B]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={22}
                    strokeWidth={2.25}
                    aria-hidden="true"
                    className={`shrink-0 text-[#14261D] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-[16px] text-[#52525B] max-w-[60ch] leading-[1.55] border-t border-[#14261D]/10">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Final Call to Action */}
      <section aria-labelledby="final-cta-heading">
        <div className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-6 sm:p-10 shadow-level-2 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-[56ch]">
            <h2
              id="final-cta-heading"
              className="font-display font-extrabold text-[clamp(1.75rem,3.4vw,2.75rem)] text-[#18181B] text-balance"
            >
              See how your products look to a buyer today
            </h2>
            <p className="text-[16px] text-[#52525B]">
              Browse our three Nigerian sample storefronts, test out-of-stock and quote items, and preview a real WhatsApp order.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onExploreAll('all')}
              className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-[16px] shadow-level-1 whitespace-nowrap cursor-pointer"
            >
              <Store size={20} strokeWidth={2.25} aria-hidden="true" />
              <span>Explore products &amp; services</span>
            </button>
            <a
              href={`https://wa.me/${contactSettings.whatsappDigits}?text=${encodeURIComponent(
                'Hello Everyday Elegance, I would like to ask about your products and services.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-[14px] border-[2.5px] border-[#14261D] bg-white hover:bg-[#FAFAF9] text-[#18181B] font-semibold text-[16px] shadow-level-1 whitespace-nowrap"
            >
              <MessageCircle size={20} strokeWidth={2.25} aria-hidden="true" />
              <span>Text us on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};
