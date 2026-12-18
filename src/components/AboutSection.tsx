import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { SITE_IMAGES } from '../config/siteContent';
import { ImageWithFallback } from './ImageWithFallback';
import { MapPin, CheckCircle2, Factory, HardHat, Compass } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-[62px] md:py-[70px] bg-[#E0E5EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill-extruded text-xs font-bold uppercase tracking-widest text-[#FF434F] mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>ABOUT US</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2C3848] tracking-tight">
            Engineering Beyond Expectations
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#6B7280]">
            Trusted industrial mechanical construction and turnkey engineering partner across India.
          </p>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Authentic Story & Key Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="neu-extruded p-6 sm:p-8 rounded-[32px]">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2C3848] mb-4">
                Delivering High-Quality Engineering & Turnkey Mechanical Solutions
              </h3>
              <p className="text-base text-[#55606E] leading-relaxed mb-4">
                {COMPANY_INFO.aboutDescription}
              </p>
              <p className="text-base text-[#55606E] leading-relaxed">
                {COMPANY_INFO.aboutExtended}
              </p>
            </div>

            {/* Pan India & Sister Concern Tactile Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="neu-extruded p-5 rounded-3xl flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl neu-inset flex items-center justify-center text-[#FF434F] flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#2C3848] tracking-wide">
                    Pan India Services
                  </h4>
                  <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
                    Successfully executing demanding industrial mechanical projects across multiple states in India.
                  </p>
                </div>
              </div>

              <div className="neu-extruded p-5 rounded-3xl flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl neu-inset flex items-center justify-center text-[#207A3B] flex-shrink-0">
                  <Factory className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#2C3848] tracking-wide">
                    Sister Concern Strength
                  </h4>
                  <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
                    Jointly with <strong className="text-[#3D4852]">Brenco Engineering Equipments</strong> for integrated fabrication & commissioning.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Values Bullet Row */}
            <div className="p-4 rounded-2xl neu-inset flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-[#3D4852]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FF434F]" />
                <span>Highest Standards of Safety</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FF434F]" />
                <span>Strict Quality Protocols</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FF434F]" />
                <span>Timely Project Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Industrial Imagery & Neumorphic Geometry */}
          <div className="lg:col-span-5 relative">
            <div className="neu-extruded p-5 rounded-[32px]">
              <div className="neu-inset p-2 rounded-3xl overflow-hidden bg-[#D7DDE6]">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] w-full">
                  <ImageWithFallback
                    src={SITE_IMAGES.about.url}
                    alt={SITE_IMAGES.about.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C2D42]/90 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#FF434F] bg-white/90 px-3 py-1 rounded-full w-max mb-2">
                      <HardHat className="w-3.5 h-3.5" />
                      <span>Certified Industrial Specialists</span>
                    </div>
                    <h4 className="font-display text-lg font-bold">
                      Process Piping, Heavy Fabrication & Turnkey Erection
                    </h4>
                  </div>
                </div>
              </div>

              {/* Inset Stats / Footprint Badge */}
              <div className="mt-4 p-4 rounded-2xl neu-inset flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                    Offices
                  </div>
                  <div className="text-sm font-extrabold text-[#2C3848]">
                    Odisha (HO) &amp; Andhra Pradesh
                  </div>
                </div>
                <div className="h-8 w-px bg-[#C4CBD6]"></div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                    Project Reach
                  </div>
                  <div className="text-sm font-extrabold text-[#FF434F]">
                    All Major States
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
