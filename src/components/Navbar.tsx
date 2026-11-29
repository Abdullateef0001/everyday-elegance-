import React, { useState } from 'react';
import { Menu, X, Store } from 'lucide-react';
import { Logo } from './Logo';

export type PageRoute = 'home' | 'explore' | 'detail' | 'orders' | 'contact';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF9]/95 backdrop-blur-sm border-b-[2.5px] border-[#14261D]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="whitespace-nowrap shrink-0 rounded-[8px] py-1"
          aria-label="Everyday Elegance home"
        >
          <Logo />
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6 text-[16px] font-medium text-[#52525B]"
        >
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
              currentRoute === 'home'
                ? 'text-[#18181B] border-[#E8722C] font-semibold'
                : 'border-transparent hover:text-[#18181B] hover:border-[#14261D]/40'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('explore')}
            className={`whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
              currentRoute === 'explore' || currentRoute === 'detail'
                ? 'text-[#18181B] border-[#E8722C] font-semibold'
                : 'border-transparent hover:text-[#18181B] hover:border-[#14261D]/40'
            }`}
          >
            Explore
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('orders')}
            className={`whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
              currentRoute === 'orders'
                ? 'text-[#18181B] border-[#E8722C] font-semibold'
                : 'border-transparent hover:text-[#18181B] hover:border-[#14261D]/40'
            }`}
          >
            Today&apos;s sales
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className={`whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
              currentRoute === 'contact'
                ? 'text-[#18181B] border-[#E8722C] font-semibold'
                : 'border-transparent hover:text-[#18181B] hover:border-[#14261D]/40'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('explore')}
            className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-[15px] shadow-level-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Store size={20} strokeWidth={2.25} aria-hidden="true" />
            <span>Explore shops</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[14px] border-[2.5px] border-[#14261D] bg-white text-[#18181B] shadow-level-1 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X size={24} strokeWidth={2.25} aria-hidden="true" />
            ) : (
              <Menu size={24} strokeWidth={2.25} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t-[2.5px] border-[#14261D] bg-white shadow-level-2 px-4 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`min-h-[44px] px-4 rounded-[14px] text-left font-medium flex items-center justify-between cursor-pointer ${
                currentRoute === 'home'
                  ? 'bg-[#FAFAF9] border-2 border-[#14261D] text-[#18181B] font-semibold'
                  : 'text-[#18181B] hover:bg-[#FAFAF9]'
              }`}
            >
              <span>Home</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('explore')}
              className={`min-h-[44px] px-4 rounded-[14px] text-left font-medium flex items-center justify-between cursor-pointer ${
                currentRoute === 'explore' || currentRoute === 'detail'
                  ? 'bg-[#FAFAF9] border-2 border-[#14261D] text-[#18181B] font-semibold'
                  : 'text-[#18181B] hover:bg-[#FAFAF9]'
              }`}
            >
              <span>Explore products &amp; services</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('orders')}
              className={`min-h-[44px] px-4 rounded-[14px] text-left font-medium flex items-center justify-between cursor-pointer ${
                currentRoute === 'orders'
                  ? 'bg-[#FAFAF9] border-2 border-[#14261D] text-[#18181B] font-semibold'
                  : 'text-[#18181B] hover:bg-[#FAFAF9]'
              }`}
            >
              <span>Today&apos;s sales &amp; confirmations</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`min-h-[44px] px-4 rounded-[14px] text-left font-medium flex items-center justify-between cursor-pointer ${
                currentRoute === 'contact'
                  ? 'bg-[#FAFAF9] border-2 border-[#14261D] text-[#18181B] font-semibold'
                  : 'text-[#18181B] hover:bg-[#FAFAF9]'
              }`}
            >
              <span>Contact us</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
