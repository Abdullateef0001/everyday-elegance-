import React, { useState, useEffect } from 'react';
import { X, Copy, MessageCircle, Share2, Check } from 'lucide-react';

export interface ShareTarget {
  title: string;
  subtitle: string;
  url: string;
  whatsappText: string;
}

interface ShareModalProps {
  target: ShareTarget | null;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ target, onClose }) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [nativeShared, setNativeShared] = useState(false);

  useEffect(() => {
    setCopiedUrl(false);
    setCopiedCaption(false);
    setNativeShared(false);
  }, [target]);

  if (!target) return null;

  const fullWhatsAppShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${target.whatsappText}\n${target.url}`
  )}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(target.url);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(`${target.whatsappText}\n${target.url}`);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2500);
    } catch {
      setCopiedCaption(false);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: target.title,
          text: target.whatsappText,
          url: target.url,
        });
        setNativeShared(true);
      } catch {
        // User cancelled native share sheet
      }
    } else {
      await handleCopyCaption();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-50 bg-[#18181B]/50 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-lg rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-3 space-y-4 animate-rise">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#E8722C]">Share Everyday Elegance</p>
            <h2
              id="share-modal-title"
              className="font-display font-extrabold text-[22px] text-[#18181B]"
            >
              {target.title}
            </h2>
            <p className="text-sm text-[#52525B] mt-0.5">{target.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share window"
            className="w-11 h-11 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] flex items-center justify-center text-[#18181B] cursor-pointer shrink-0"
          >
            <X size={20} strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>

        {/* Shareable Link Box */}
        <div className="space-y-1.5">
          <label htmlFor="share-link-input" className="block text-sm font-semibold text-[#18181B]">
            Direct link
          </label>
          <div className="flex items-center gap-2">
            <input
              id="share-link-input"
              type="text"
              readOnly
              value={target.url}
              onFocus={(e) => e.target.select()}
              className="flex-1 min-h-[44px] px-3.5 py-2 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-sm text-[#18181B] truncate"
            />
            <button
              type="button"
              onClick={handleCopyUrl}
              className="interactive-btn min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-white text-[#18181B] font-semibold text-sm inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedUrl ? (
                <>
                  <Check size={16} strokeWidth={2.25} className="text-[#E8722C]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={16} strokeWidth={2.25} aria-hidden="true" />
                  <span>Copy link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Ready WhatsApp Status Caption */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-[#18181B]">Ready WhatsApp Status caption</p>
            <button
              type="button"
              onClick={handleCopyCaption}
              className="min-h-[36px] px-2.5 text-xs font-semibold text-[#E8722C] hover:underline cursor-pointer"
            >
              {copiedCaption ? 'Caption copied' : 'Copy caption'}
            </button>
          </div>
          <p className="text-sm text-[#52525B] bg-[#FAFAF9] border-2 border-[#14261D]/20 rounded-[14px] p-3.5 leading-relaxed">
            {target.whatsappText}
          </p>
        </div>

        {/* Primary Share Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <a
            href={fullWhatsAppShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-btn flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-[15px] shadow-level-1"
          >
            <MessageCircle size={18} strokeWidth={2.25} aria-hidden="true" />
            <span>Share on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleNativeShare}
            className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-white text-[#18181B] font-semibold text-[15px] shadow-level-1 cursor-pointer"
          >
            <Share2 size={18} strokeWidth={2.25} aria-hidden="true" />
            <span>{nativeShared ? 'Shared' : 'More options'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
