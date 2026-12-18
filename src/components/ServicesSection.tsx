import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/companyData';
import { ServiceItem } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { preloadImage } from '../utils/imagePreloader';
import {
  Wrench,
  Building2,
  GitBranch,
  Boxes,
  Layers,
  ShieldAlert,
  CheckCircle,
  ArrowRight,
  Sparkles,
  X,
  Send,
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenQuote: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench':
        return <Wrench className="w-7 h-7 text-[#FF434F]" />;
      case 'Building2':
        return <Building2 className="w-7 h-7 text-[#FF434F]" />;
      case 'GitBranch':
        return <GitBranch className="w-7 h-7 text-[#FF434F]" />;
      case 'Boxes':
        return <Boxes className="w-7 h-7 text-[#FF434F]" />;
      case 'Layers':
        return <Layers className="w-7 h-7 text-[#FF434F]" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-7 h-7 text-[#FF434F]" />;
      default:
        return <Wrench className="w-7 h-7 text-[#FF434F]" />;
    }
  };

  return (
    <section id="services" className="py-[62px] md:py-[70px] bg-[#E0E5EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill-extruded text-xs font-bold uppercase tracking-widest text-[#FF434F] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR SERVICES</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2C3848] tracking-tight">
            Comprehensive Industrial Engineering
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#6B7280]">
            Delivering end-to-end fabrication, erection, piping, and mechanical solutions for industrial clients across India.
          </p>
        </div>

        {/* 6 Services Grid with authentic Neumorphic Depth: Extruded card -> Inset icon well -> Accent icon */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, idx) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              onMouseEnter={() => preloadImage(service.imageUrl)}
              onFocus={() => preloadImage(service.imageUrl)}
              className="neu-extruded rounded-[32px] p-7 flex flex-col justify-between group hover:translate-y-[-4px] transition-all duration-300 relative overflow-hidden"
            >
              <div>
                {/* Header with Inset Icon Well */}
                <div className="flex items-center justify-between mb-6">
                  {/* Nested Depth: Extruded Card -> Inset Well -> Accent Icon */}
                  <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-extrabold font-display text-[#6B7280] neu-small-inset px-3 py-1 rounded-full">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-[#2C3848] group-hover:text-[#FF434F] transition-colors mb-3 leading-snug">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
                  {service.shortDesc}
                </p>

                {/* Sub-items List (from client doc) */}
                <div className="space-y-2 mb-6 p-4 rounded-2xl neu-inset">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#FF434F] mb-1.5">
                    Core Deliverables:
                  </div>
                  {service.subItems.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#55606E]">
                      <CheckCircle className="w-3.5 h-3.5 text-[#FF434F] flex-shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  id={`service-details-btn-${service.id}`}
                  onClick={() => setSelectedService(service)}
                  className="flex-1 neu-btn-secondary py-2.5 px-4 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 group/btn"
                >
                  <span>Explore Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform text-[#FF434F]" />
                </button>

                <button
                  id={`service-inquire-btn-${service.id}`}
                  onClick={() => onOpenQuote(service.title)}
                  className="neu-btn-primary p-2.5 rounded-2xl flex items-center justify-center"
                  title={`Request Quote for ${service.title}`}
                  aria-label={`Request Quote for ${service.title}`}
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          id="service-detail-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C3848]/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="neu-extruded bg-[#E0E5EC] rounded-[32px] p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 w-11 h-11 rounded-2xl neu-btn-secondary flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#FF434F]"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center">
                {getServiceIcon(selectedService.iconName)}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF434F]">
                  Service Specification
                </span>
                <h3 className="font-display text-2xl font-extrabold text-[#2C3848]">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            {/* Visual Image */}
            <div className="rounded-2xl overflow-hidden neu-inset p-1.5 mb-6">
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden">
                <ImageWithFallback
                  src={selectedService.imageUrl}
                  alt={selectedService.imageAlt || selectedService.title}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Content Details */}
            <p className="text-sm text-[#55606E] leading-relaxed mb-6">
              {selectedService.fullDesc}
            </p>

            {/* Scope Items */}
            <div className="neu-inset p-5 rounded-2xl mb-6">
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#2C3848] mb-3">
                Scope & Capabilities Included
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedService.subItems.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-medium text-[#3D4852]">
                    <CheckCircle className="w-4 h-4 text-[#FF434F] flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Quality Assurances */}
            <div className="flex flex-wrap gap-2 mb-8">
              {selectedService.keyHighlights.map((hl, i) => (
                <span
                  key={i}
                  className="neu-small-extruded px-3 py-1.5 rounded-full text-xs font-bold text-[#2C3848]"
                >
                  ✓ {hl}
                </span>
              ))}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  const serviceName = selectedService.title;
                  setSelectedService(null);
                  onOpenQuote(serviceName);
                }}
                className="flex-1 neu-btn-primary py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Request Project Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setSelectedService(null)}
                className="neu-btn-secondary px-6 py-3.5 rounded-2xl text-xs font-bold uppercase"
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
