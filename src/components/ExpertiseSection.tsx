import React from 'react';
import { EXPERTISE_LIST } from '../data/companyData';
import { Sparkles, CheckSquare, Layers, ShieldCheck, Wrench } from 'lucide-react';

export const ExpertiseSection: React.FC = () => {
  return (
    <section id="expertise" className="py-[62px] md:py-[70px] bg-[#E0E5EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill-extruded text-xs font-bold uppercase tracking-widest text-[#FF434F] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CORE CAPABILITIES</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2C3848] tracking-tight">
            Our Industrial Expertise
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#6B7280]">
            Integrated mechanical engineering capabilities executing complex industrial infrastructure from shop fabrication to on-site commissioning.
          </p>
        </div>

        {/* Sophisticated Neumorphic Mosaic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {EXPERTISE_LIST.map((item) => (
            <div
              key={item.id}
              id={`expertise-card-${item.id}`}
              className="neu-extruded rounded-3xl p-6 flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center text-[#FF434F] group-hover:scale-110 transition-transform">
                    <CheckSquare className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6B7280] neu-small-inset px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-[#2C3848] group-hover:text-[#FF434F] transition-colors leading-snug">
                  {item.title}
                </h3>
              </div>

              <div className="mt-4 pt-3 border-t border-[#C4CBD6]/30 flex items-center justify-between text-xs font-semibold text-[#6B7280]">
                <span>Standard Compliant</span>
                <span className="text-[#207A3B]">✓ Assured</span>
              </div>
            </div>
          ))}
        </div>

        {/* Integrated Engineering Delivery Banner */}
        <div className="mt-8 p-6 sm:p-8 rounded-[32px] neu-inset flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl neu-small-extruded flex items-center justify-center text-[#FF434F] flex-shrink-0">
              <Layers className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-display text-lg sm:text-xl font-bold text-[#2C3848]">
                Complete Lifecycle Industrial Execution
              </h4>
              <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
                From plate rolling and 6G welding to heavy lifting, hydro-testing, and pre-commissioning handover.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="neu-small-extruded px-4 py-2 rounded-xl text-xs font-bold text-[#2C3848] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#207A3B]" />
              <span>Rigorous Inspection</span>
            </div>
            <div className="neu-small-extruded px-4 py-2 rounded-xl text-xs font-bold text-[#2C3848] flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#FF434F]" />
              <span>Turnkey Capability</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
