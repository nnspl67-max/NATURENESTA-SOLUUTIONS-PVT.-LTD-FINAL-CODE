import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { MessageSquareQuote, ArrowUp } from 'lucide-react';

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
        className="pointer-events-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-[#25D366] to-[#1DA851] hover:from-[#2CE06F] hover:to-[#1EB856] active:from-[#1FA853] active:to-[#168A43] text-white flex items-center justify-center hover:scale-105 transition-all duration-200 relative shadow-xl shadow-[#25D366]/35 group"
        title={`Chat with Naturenesta Soluutions on WhatsApp (${COMPANY_INFO.whatsapp})`}
        aria-label={`Chat with Naturenesta Soluutions on WhatsApp at ${COMPANY_INFO.whatsapp}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8 fill-current"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" />
        </svg>
        {/* Pulsating online indicator */}
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#128C7E] border-2 border-[#E0E5EC] flex items-center justify-center">
          <span className="w-2 h-2 rounded-full bg-white animate-ping motion-reduce:animate-none"></span>
        </span>
      </a>
    </div>
  );
};
