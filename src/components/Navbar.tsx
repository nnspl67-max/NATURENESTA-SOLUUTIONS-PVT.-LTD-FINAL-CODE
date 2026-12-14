import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { TopBar } from './TopBar';
import { Menu, X, FileText, Phone, MessageSquareQuote, ArrowRight } from 'lucide-react';
import navbarLogoImage from '../assets/optimized/navbar_logo.webp';

interface NavbarProps {
  onOpenQuote: () => void;
  onOpenBrochure: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote, onOpenBrochure }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Industries', href: '#industries' },
    { name: 'Projects', href: '#projects' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Sister Concern', href: '#sister-concern' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrolled = () => {
      rafId = null;
      const next = window.scrollY > 10;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrolled);
    };

    updateScrolled();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const sectionIds = navLinks.map((link) => link.href.substring(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && elements.length > 0) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible?.target?.id) {
            setActiveSection(visible.target.id);
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0, 0.2, 0.5],
        }
      );
      elements.forEach((el) => observer?.observe(el));
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#E0E5EC]/95 backdrop-blur-md shadow-[0_10px_25px_rgba(163,177,198,0.5)]'
          : 'bg-[#E0E5EC]'
      }`}
    >
      {/* 1. Top Utility Social & Contact Bar */}
      <TopBar isScrolled={isScrolled} />

      {/* 2. Main Navigation Bar */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300 ${isScrolled ? 'py-2 sm:py-3' : 'py-2.5 sm:py-4'}`}>
        <div className="flex items-center justify-between gap-2">
          {/* Logo */}
          <Logo size="md" imgClassName="w-[45px]" logoSrc={navbarLogoImage} useReferenceTextStyle isNavbar />

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1.5 p-1.5 rounded-full neu-inset">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF434F] ${
                    isActive
                      ? 'text-[#FF434F] font-bold neu-small-inset'
                      : 'text-[#3D4852] hover:text-[#FF434F] hover:bg-[#E0E5EC]/60'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls + Section Menu Toggle (always shown whenever inline nav is hidden) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-2.5 lg:gap-3">
              <button
                id="navbar-brochure-btn"
                onClick={onOpenBrochure}
                className="neu-btn-secondary px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#FF434F]"
                title="Download Naturenesta Soluutions Corporate Profile"
              >
                <FileText className="w-3.5 h-3.5 text-[#FF434F]" />
                <span>Brochure</span>
              </button>

              <button
                id="navbar-get-quote-btn"
                onClick={onOpenQuote}
                className="neu-btn-primary px-5 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#FF434F]"
              >
                <MessageSquareQuote className="w-4 h-4" />
                <span>Get a Quote</span>
              </button>
            </div>

            <button
              id="mobile-quote-trigger-btn"
              onClick={onOpenQuote}
              className="flex md:hidden neu-btn-primary px-3 py-1.5 rounded-2xl text-xs font-bold uppercase tracking-wider items-center gap-1"
            >
              <span>Quote</span>
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden neu-btn-secondary w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 focus:outline-none focus:ring-2 focus:ring-[#FF434F]"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Zoomed Slide-down Section Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-panel"
            className="xl:hidden mt-4 p-5 rounded-3xl neu-extruded bg-[#E0E5EC] flex flex-col gap-3 animate-in fade-in slide-in-from-top-4 duration-300"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-2xl neu-small-extruded text-sm font-semibold text-[#3D4852] hover:text-[#FF434F] hover:neu-inset transition-all text-center"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="md:hidden pt-3 border-t border-[#C4CBD6]/50 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full neu-btn-primary py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Request Project Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBrochure();
                }}
                className="w-full neu-btn-secondary py-2.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#FF434F]" />
                <span>View Company Profile PDF</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-[#6B7280] pt-1">
                <Phone className="w-3.5 h-3.5 text-[#FF434F]" />
                <span>Bhubaneswar, Odisha, India</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
