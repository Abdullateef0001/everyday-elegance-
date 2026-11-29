import React from 'react';

interface LogoProps {
  monochrome?: boolean;
  size?: 'sm' | 'md';
}

export const Logo: React.FC<LogoProps> = ({ monochrome = false, size = 'md' }) => {
  const iconSize = size === 'sm' ? 20 : 28;

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Boutique portal arch + terracotta diamond: 3 clean shapes, crisp at 16px & monochrome */}
        <path
          d="M4.5 20.5V11C4.5 6.86 7.86 3.5 12 3.5C16.14 3.5 19.5 6.86 19.5 11V20.5H4.5Z"
          stroke={monochrome ? 'currentColor' : '#14261D'}
          strokeWidth="2.25"
          strokeLinejoin="round"
          fill={monochrome ? 'none' : '#FFFFFF'}
        />
        <path
          d="M12 7.5L15.75 12L12 16.5L8.25 12L12 7.5Z"
          fill={monochrome ? 'currentColor' : '#E8722C'}
        />
        <path
          d="M2.5 20.5H21.5"
          stroke={monochrome ? 'currentColor' : '#14261D'}
          strokeWidth="2.25"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display font-extrabold tracking-[-0.03em] text-[#18181B] ${
          size === 'sm' ? 'text-[17px]' : 'text-[19px] sm:text-[22px]'
        }`}
      >
        Everyday Elegance
      </span>
    </span>
  );
};
