import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { MessageCircle, MessageSquareQuote, ArrowUp } from 'lucide-react';

interface FloatingActionsProps {
  onOpenQuote: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenQuote }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const next = window.scrollY > 400;
        setShowScrollTop((prev) => (prev === next ? prev : next));
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappText =
    'Hello Naturenesta Soluutions, I would like to inquire about industrial mechanical construction and fabrication services.';
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="pointer-events-auto w-12 h-12 rounded-2xl neu-btn-secondary flex items-center justify-center text-[#2C3848] hover:text-[#FF434F] transition-all duration-300 shadow-xl"
          title="Scroll to Top"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Quote Trigger on Mobile / Tablet */}
      <button
        onClick={onOpenQuote}
        className="pointer-events-auto hidden sm:flex items-center gap-2 bg-gradient-to-br from-[#FF5560] to-[#FF434F] hover:from-[#FF6670] hover:to-[#FF434F] active:from-[#E63844] active:to-[#D82F3B] text-white shadow-none px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
      >
        <MessageSquareQuote className="w-4 h-4" />
        <span>Quick RFQ</span>
      </button>

      {/* Direct WhatsApp CTA Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto neu-btn-secondary w-14 h-14 rounded-2xl flex items-center justify-center hover:scale-105 transition-all relative shadow-2xl group"
        title={`Chat with Naturenesta Soluutions on WhatsApp (${COMPANY_INFO.whatsapp})`}
        aria-label={`Chat with Naturenesta Soluutions on WhatsApp at ${COMPANY_INFO.whatsapp}`}
      >
        <MessageCircle className="w-7 h-7 text-[#207A3B]" />
        {/* Pulsating online indicator */}
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#207A3B] border-2 border-[#E0E5EC] flex items-center justify-center">
          <span className="w-2 h-2 rounded-full bg-white animate-ping motion-reduce:animate-none"></span>
        </span>
      </a>
    </div>
  );
};
