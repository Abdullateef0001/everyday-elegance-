import React, { useState } from 'react';
import { ImageOff, Scissors, UtensilsCrossed, Sun } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  aspectClass?: string;
  serviceIllustration?: 'tailoring' | 'pastry-box' | 'solar-audit';
  itemTitle?: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  serviceIllustration,
  itemTitle,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (serviceIllustration && !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClass} w-full rounded-[14px] border-2 border-[#14261D]/15 bg-[#FAFAF9] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, rgba(20, 38, 29, 0.14) 1px, transparent 0)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-[14px] border-2 border-[#14261D] bg-white shadow-level-1 flex items-center justify-center text-[#14261D]">
            {serviceIllustration === 'tailoring' && (
              <Scissors size={24} strokeWidth={2.25} aria-hidden="true" />
            )}
            {serviceIllustration === 'pastry-box' && (
              <UtensilsCrossed size={24} strokeWidth={2.25} aria-hidden="true" />
            )}
            {serviceIllustration === 'solar-audit' && (
              <Sun size={24} strokeWidth={2.25} aria-hidden="true" />
            )}
          </div>
          <span className="text-sm font-medium text-[#18181B] max-w-[24ch] leading-snug">
            {itemTitle ?? alt}
          </span>
          <span className="text-xs text-[#52525B]">Custom service booking</span>
        </div>
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClass} w-full rounded-[14px] border-2 border-[#14261D]/15 bg-[#F4F3F0] flex flex-col items-center justify-center p-6 text-center gap-2 ${className}`}
      >
        <ImageOff size={24} strokeWidth={2.25} className="text-[#52525B]" aria-hidden="true" />
        <p className="text-sm font-medium text-[#52525B] max-w-[26ch]">
          {itemTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden rounded-[14px] bg-[#F4F3F0] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-center transition-transform duration-300 ease-out"
        style={{ filter: 'sepia(0.06) saturate(1.04) contrast(1.01)' }}
      />
    </div>
  );
};
