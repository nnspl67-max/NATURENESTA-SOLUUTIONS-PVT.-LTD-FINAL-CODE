import React, { useState, useEffect, useCallback, useRef } from 'react';
import slideStructuralImg from '../assets/images/regenerated_image_1797573415815.png';
import slidePipingImg from '../assets/images/regenerated_image_1797573235938.png';
import slideVesselsImg from '../assets/images/regenerated_image_1797573807913.png';
import slideTurnkeyImg from '../assets/images/regenerated_image_1797574056843.png';
import { preloadImage, shouldBackgroundPreload } from '../utils/imagePreloader';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroProps {
  onOpenQuote?: () => void;
  onOpenBrochure?: () => void;
}

interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  title: string;
  highlightWord?: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref?: string;
  ctaAction?: 'quote' | 'brochure';
}

const SLIDE_TRANSLATE_CLASSES = [
  'translate-x-0',
  '-translate-x-full',
  '-translate-x-[200%]',
  '-translate-x-[300%]',
  '-translate-x-[400%]',
] as const;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'precision-engineering',
    image: '/assets/aistudio/construction_site_1920x800_realistic_e9820ee1.jpg',
    alt: 'Naturenesta Soluutions industrial structural steel erection with mobile cranes at plant site',
    title: 'Building the Future with Precision Engineering',
    highlightWord: 'Precision',
    subtitle:
      'Leading mechanical construction partner in Bhubaneswar delivering fabrication, piping, and turnkey industrial solutions across India.',
    ctaLabel: 'Know More',
    ctaHref: '#about',
  },
  {
    id: 'structural-steel',
    image: slideStructuralImg,
    alt: 'Heavy structural steel multi-bay frame fabrication and high-altitude crane erection',
    title: 'Heavy Structural Steel Fabrication & Erection',
    highlightWord: 'Structural Steel',
    subtitle:
      'High-altitude trusses, pipe racks, and heavy industrial structures built for enduring load performance.',
    ctaLabel: 'Explore Services',
    ctaHref: '#services',
  },
  {
    id: 'process-piping',
    image: slidePipingImg,
    alt: 'High-pressure industrial process piping manifold and flanged pump-house installation',
    title: 'Industrial Process Piping & Hydro Testing',
    highlightWord: 'Process Piping',
    subtitle:
      'Certified 6G TIG and ARC welding for utility headers, steam lines, and leak-tested plant networks.',
    ctaLabel: 'View Projects',
    ctaHref: '#projects',
  },
  {
    id: 'pressure-vessels',
    image: slideVesselsImg,
    alt: 'Custom fabricated shell-and-tube heat exchangers and pressure vessels inside workshop',
    title: 'Pressure Vessels & Bulk Storage Tanks',
    highlightWord: 'Pressure Vessels',
    subtitle:
      'Custom plate-rolled vessels, shell-and-tube heat exchangers, and storage tanks built to ASME and IS codes.',
    ctaLabel: 'Industries We Serve',
    ctaHref: '#industries',
  },
  {
    id: 'turnkey-execution',
    image: slideTurnkeyImg,
    alt: 'Turnkey PEB industrial plant shed erection, roofing and wall cladding with crane operations',
    title: 'Turnkey Plant Execution & Shutdown Overhauls',
    highlightWord: 'Turnkey',
    subtitle:
      'Single-window delivery with sister concern Brenco Engineering Equipments across major industrial corridors.',
    ctaLabel: 'Request a Quote',
    ctaAction: 'quote',
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenQuote, onOpenBrochure }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentSlide(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  useEffect(() => {
    if (!shouldBackgroundPreload()) return;
    HERO_SLIDES.slice(1).forEach((slide) => preloadImage(slide.image));
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0]?.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const renderHighlightedTitle = (title: string, highlightWord?: string) => {
    if (!highlightWord || !title.includes(highlightWord)) {
      return title;
    }
    const [before, after] = title.split(highlightWord);
    return (
      <>
        {before}
        <span className="text-[#FF434F]">{highlightWord}</span>
        {after}
      </>
    );
  };

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Naturenesta Soluutions Industrial Capabilities Slideshow"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full pt-[160px] sm:pt-[142px] bg-[#E0E5EC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF434F]"
    >
      <div className="relative w-full overflow-hidden group bg-[#0B1118]">
        {/* Horizontal Slide Track */}
        <div
          className={`flex w-full will-change-transform transition-transform duration-700 ease-out motion-reduce:transition-none ${
            SLIDE_TRANSLATE_CLASSES[currentSlide] ?? 'translate-x-0'
          }`}
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            const HeadingTag = index === 0 ? 'h1' : 'h2';

            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${totalSlides}: ${slide.title}`}
                aria-hidden={!isActive}
                className="relative w-full shrink-0 min-h-[68vh] sm:min-h-[72vh] lg:min-h-[78vh] flex items-end"
              >
                {/* Full-Bleed Industrial Photo / Fallback Surface */}
                <div className="absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#16202C] via-[#1C2836] to-[#0B1118]">
                  {!failedImages[slide.id] && (
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding={index === 0 ? 'sync' : 'async'}
                      fetchPriority={index === 0 ? 'high' : 'low'}
                      onError={() => handleImageError(slide.id)}
                      className={`w-full h-full object-cover ${
                        index === 0
                          ? 'object-[70%_center] sm:object-center'
                          : index === 1
                            ? 'object-[65%_center] sm:object-center'
                            : index === 2
                              ? 'object-[55%_center] sm:object-center'
                              : index === 3
                                ? 'object-[58%_center] sm:object-center'
                                : 'object-[58%_center] sm:object-center'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  )}
                  {/* Bottom & Left Measured Gradient Scrim for Guaranteed WCAG AA Text Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1118]/92 via-[#0B1118]/45 to-[#0B1118]/15" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0B1118]/75 via-[#0B1118]/25 to-transparent" />
                </div>

                {/* Bottom-Left Editorial Content Stack */}
                <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 pt-24">
                  <div
                    className={`max-w-[680px] transition-all duration-700 ease-out motion-reduce:transition-none ${
                      isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                  >
                    <HeadingTag className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] text-balance drop-shadow-md">
                      {renderHighlightedTitle(slide.title, slide.highlightWord)}
                    </HeadingTag>

                    <p className="mt-4 text-base sm:text-lg text-white/90 font-sans leading-relaxed max-w-[540px] drop-shadow">
                      {slide.subtitle}
                    </p>

                    <div className="mt-6">
                      {slide.ctaAction === 'quote' && onOpenQuote ? (
                        <button
                          type="button"
                          onClick={onOpenQuote}
                          tabIndex={isActive ? 0 : -1}
                          className="bg-gradient-to-br from-[#FF5560] to-[#FF434F] hover:from-[#FF6670] hover:to-[#FF434F] active:from-[#E63844] active:to-[#D82F3B] text-white shadow-none transition-all duration-200 px-6 py-3.5 rounded-2xl text-xs font-bold tracking-wider inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                        >
                          <span>{slide.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : slide.ctaAction === 'brochure' && onOpenBrochure ? (
                        <button
                          type="button"
                          onClick={onOpenBrochure}
                          tabIndex={isActive ? 0 : -1}
                          className="bg-gradient-to-br from-[#FF5560] to-[#FF434F] hover:from-[#FF6670] hover:to-[#FF434F] active:from-[#E63844] active:to-[#D82F3B] text-white shadow-none transition-all duration-200 px-6 py-3.5 rounded-2xl text-xs font-bold tracking-wider inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                        >
                          <span>{slide.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <a
                          href={slide.ctaHref || '#contact'}
                          tabIndex={isActive ? 0 : -1}
                          className="bg-gradient-to-br from-[#FF5560] to-[#FF434F] hover:from-[#FF6670] hover:to-[#FF434F] active:from-[#E63844] active:to-[#D82F3B] text-white shadow-none transition-all duration-200 px-6 py-3.5 rounded-2xl text-xs font-bold tracking-wider inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <span>{slide.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Edge Slide Navigation Arrows (Visible on Hover / Focus) */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center bg-transparent text-white/90 hover:text-[#FF434F] opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl cursor-pointer"
        >
          <ChevronLeft className="w-7 h-7 drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center bg-transparent text-white/90 hover:text-[#FF434F] opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl cursor-pointer"
        >
          <ChevronRight className="w-7 h-7 drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]" />
        </button>

        {/* Bottom Rectangular Progress Bar Indicators */}
        <div
          className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5"
          aria-label="Choose a hero slide"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={slide.id}
                type="button"
                aria-current={isActive ? 'true' : undefined}
                aria-label={`Slide ${index + 1}: ${slide.title}`}
                onClick={() => goToSlide(index)}
                className="py-3 px-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm cursor-pointer"
              >
                <span className="relative block w-8 sm:w-11 h-[5px] bg-white/40 hover:bg-white/70 overflow-hidden transition-colors">
                  {isActive && (
                    <span
                      key={currentSlide}
                      className={`absolute inset-0 bg-[#FF434F] hero-bar-progress ${
                        isPaused ? 'hero-bar-paused' : ''
                      }`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Region for Screen Readers */}
        <div className="sr-only" aria-live="polite">
          Showing slide {currentSlide + 1} of {totalSlides}: {HERO_SLIDES[currentSlide]?.title}
        </div>
      </div>
    </section>
  );
};
