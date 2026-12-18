import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { SITE_IMAGES } from '../config/siteContent';
import { ImageWithFallback } from './ImageWithFallback';
import { Factory, Users2, CheckCircle } from 'lucide-react';

export const SisterConcernSection: React.FC = () => {
  return (
    <section id="sister-concern" className="py-[62px] md:py-[70px] bg-[#E0E5EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="neu-extruded rounded-[32px] p-6 sm:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill-extruded text-xs font-bold uppercase tracking-widest text-[#207A3B] mb-4">
                <Factory className="w-3.5 h-3.5" />
                <span>SISTER CONCERN</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2C3848] tracking-tight mb-4">
                Brenco Engineering Equipments
              </h2>

              <p className="text-base sm:text-lg text-[#55606E] leading-relaxed mb-6">
                {COMPANY_INFO.sisterConcern.description}
              </p>

              {/* Integrated Synergies Pill Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="neu-inset p-3 rounded-2xl text-center">
                  <div className="text-xs font-extrabold text-[#2C3848]">Fabrication</div>
                  <div className="text-xs text-[#6B7280]">Shop & Site</div>
                </div>
                <div className="neu-inset p-3 rounded-2xl text-center">
                  <div className="text-xs font-extrabold text-[#2C3848]">Manpower</div>
                  <div className="text-xs text-[#6B7280]">Skilled & Certified</div>
                </div>
                <div className="neu-inset p-3 rounded-2xl text-center">
                  <div className="text-xs font-extrabold text-[#2C3848]">Erection</div>
                  <div className="text-xs text-[#6B7280]">Heavy Machinery</div>
                </div>
                <div className="neu-inset p-3 rounded-2xl text-center">
                  <div className="text-xs font-extrabold text-[#2C3848]">Commissioning</div>
                  <div className="text-xs text-[#6B7280]">Turnkey Testing</div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-[#207A3B]">
                <CheckCircle className="w-4 h-4" />
                <span>Complete single-point project execution from fabrication to commissioning</span>
              </div>
            </div>

            {/* Right Card / Visual */}
            <div className="lg:col-span-5">
              <div className="neu-extruded p-6 rounded-[32px] flex flex-col justify-between space-y-4">
                {/* Photo of Equipment Fabrication */}
                <div className="rounded-2xl overflow-hidden neu-inset p-1.5">
                  <div className="aspect-[16/9] rounded-xl overflow-hidden">
                    <ImageWithFallback
                      src={SITE_IMAGES.sisterConcern.url}
                      alt={SITE_IMAGES.sisterConcern.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center text-[#207A3B]">
                    <Users2 className="w-5 h-5 text-[#207A3B]" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#6B7280] neu-small-inset px-3 py-1 rounded-full">
                    Synergy Partnership
                  </span>
                </div>

                <div className="space-y-2.5">
                  <div className="p-3 rounded-xl neu-inset">
                    <div className="text-xs font-bold text-[#2C3848]">Naturenesta Soluutions Pvt Ltd</div>
                    <div className="text-xs text-[#6B7280]">Mechanical Construction & Turnkey Engineering</div>
                  </div>

                  <div className="flex justify-center text-[#FF434F]">
                    <span className="text-xs font-extrabold tracking-widest uppercase neu-pill-extruded px-3 py-0.5 rounded-full text-[#207A3B]">
                      + Integrated With +
                    </span>
                  </div>

                  <div className="p-3 rounded-xl neu-inset">
                    <div className="text-xs font-bold text-[#2C3848]">Brenco Engineering Equipments</div>
                    <div className="text-xs text-[#6B7280]">Equipment Fabrication, Manpower & Plant Solutions</div>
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
