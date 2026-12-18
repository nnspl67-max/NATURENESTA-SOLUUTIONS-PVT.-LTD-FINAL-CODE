import React, { useState, useEffect } from 'react';
import { INDUSTRIES_DATA } from '../data/companyData';
import { IndustryItem } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { preloadImage } from '../utils/imagePreloader';
import {
  Flame,
  FlaskConical,
  Fuel,
  HardHat,
  Wine,
  GlassWater,
  Atom,
  Utensils,
  Zap,
  Factory,
  ArrowRight,
  Sparkles,
  Check,
  X,
} from 'lucide-react';

interface IndustriesSectionProps {
  onOpenQuote: (industryName?: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onOpenQuote }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem | null>(null);

  useEffect(() => {
    if (!selectedIndustry) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndustry(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndustry]);

  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame':
        return <Flame className="w-6 h-6" />;
      case 'FlaskConical':
        return <FlaskConical className="w-6 h-6" />;
      case 'Fuel':
        return <Fuel className="w-6 h-6" />;
      case 'HardHat':
        return <HardHat className="w-6 h-6" />;
      case 'Wine':
        return <Wine className="w-6 h-6" />;
      case 'GlassWater':
        return <GlassWater className="w-6 h-6" />;
      case 'Atom':
        return <Atom className="w-6 h-6" />;
      case 'Utensils':
        return <Utensils className="w-6 h-6" />;
      case 'Zap':
        return <Zap className="w-6 h-6" />;
      case 'Factory':
        return <Factory className="w-6 h-6" />;
      default:
        return <Factory className="w-6 h-6" />;
    }
  };

  return (
    <section id="industries" className="py-[62px] md:py-[70px] bg-[#E0E5EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill-extruded text-xs font-bold uppercase tracking-widest text-[#FF434F] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SECTOR EXPERTISE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2C3848] tracking-tight">
            Industries We Serve
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#6B7280]">
            Providing specialized mechanical engineering, fabrication, and erection across key national industrial sectors.
          </p>
        </div>

        {/* 10 Industries Tactile Neumorphic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {INDUSTRIES_DATA.map((ind) => {
            const isSelected = selectedIndustry?.id === ind.id;
            return (
              <div
                key={ind.id}
                id={`industry-card-${ind.id}`}
                onMouseEnter={() => preloadImage(ind.imageUrl)}
                onFocus={() => preloadImage(ind.imageUrl)}
                onClick={() => setSelectedIndustry(ind)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIndustry(ind);
                  }
                }}
                aria-label={`Open ${ind.name} details`}
                className={`h-full rounded-3xl p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 group select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF434F] ${
                  isSelected
                    ? 'neu-deep-inset ring-2 ring-[#FF434F]'
                    : 'neu-extruded hover:-translate-y-1 hover:neu-extruded-hover'
                }`}
              >
                <div>
                  {/* Top Row: Icon in Inset Well & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-13 h-13 rounded-2xl flex items-center justify-center transition-all duration-300 neu-inset text-[#FF434F] group-hover:scale-105">
                      {getIndustryIcon(ind.iconName)}
                    </div>
                    <span
                      className={`text-xs font-bold uppercase tracking-wider text-[#6B7280] neu-small-inset px-2.5 py-0.5 rounded-full ${
                        ind.id === 'oil-gas' ? 'ml-0 mt-0 -mr-[12px] text-center' : ''
                      }`}
                    >
                      {ind.tag.split(' ')[0]}
                    </span>
                  </div>

                  {/* Industry Title */}
                  <h3 className="font-display text-base font-bold text-[#2C3848] group-hover:text-[#FF434F] transition-colors mb-2 min-h-[2.5rem] leading-snug">
                    {ind.name}
                  </h3>

                  {/* Short description */}
                  <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-3">
                    {ind.description}
                  </p>
                </div>

                {/* Footer Trigger */}
                <div className="mt-4 pt-3 border-t border-[#C4CBD6]/40 flex items-center justify-between text-xs font-semibold">
                  <span className="text-xs text-[#FF434F] group-hover:underline flex items-center gap-1">
                    <span>View Scope</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Small Pop-up Window with Related Picture & Sub-Divisions */}
      {selectedIndustry && (
        <div
          id="industry-detail-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="industry-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C3848]/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedIndustry(null)}
        >
          <div
            className="neu-extruded bg-[#E0E5EC] rounded-[32px] p-6 sm:p-7 max-w-lg w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedIndustry(null)}
              className="absolute top-5 right-5 w-10 h-10 rounded-2xl neu-btn-secondary flex items-center justify-center text-[#3D4852] hover:text-[#FF434F] focus:outline-none focus:ring-2 focus:ring-[#FF434F]"
              aria-label="Close industry details"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3.5 pr-12 mb-5">
              <div className="w-13 h-13 rounded-2xl neu-inset flex items-center justify-center text-[#FF434F] shrink-0">
                {getIndustryIcon(selectedIndustry.iconName)}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF434F]">
                  {selectedIndustry.tag}
                </span>
                <h3
                  id="industry-modal-title"
                  className="font-display text-xl sm:text-2xl font-extrabold text-[#2C3848] leading-tight"
                >
                  {selectedIndustry.name}
                </h3>
              </div>
            </div>

            {/* Related Picture */}
            {selectedIndustry.imageUrl && (
              <div className="rounded-2xl overflow-hidden neu-inset p-1.5 mb-5 bg-[#D7DDE6]">
                <div className="aspect-[16/9] w-full rounded-xl overflow-hidden">
                  <ImageWithFallback
                    src={selectedIndustry.imageUrl}
                    alt={selectedIndustry.imageAlt || selectedIndustry.name}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}

            {/* Description */}
            <p className="text-sm text-[#55606E] leading-relaxed mb-5">
              {selectedIndustry.description}
            </p>

            {/* Sub-Divisions List */}
            <div className="neu-inset p-4 rounded-2xl mb-6">
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#2C3848] mb-2.5">
                Key Sub-Divisions & Applications
              </h4>
              <div className="space-y-2">
                {selectedIndustry.typicalProjects.map((sub, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-[#3D4852]">
                    <Check className="w-4 h-4 text-[#207A3B] shrink-0" />
                    <span>{sub}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const industryName = selectedIndustry.name;
                  setSelectedIndustry(null);
                  onOpenQuote(industryName);
                }}
                className="flex-1 neu-btn-primary py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Inquire for {selectedIndustry.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setSelectedIndustry(null)}
                className="neu-btn-secondary px-5 py-3 rounded-2xl text-xs font-bold uppercase"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
