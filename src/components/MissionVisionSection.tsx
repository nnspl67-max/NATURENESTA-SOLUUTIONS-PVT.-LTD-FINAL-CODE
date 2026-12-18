import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Target, Compass, Sparkles, Shield, Lightbulb } from 'lucide-react';

export const MissionVisionSection: React.FC = () => {
  return (
    <section id="mission-vision" className="py-[62px] md:py-[70px] bg-[#E0E5EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Mission Card */}
          <div className="neu-extruded rounded-[32px] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group hover:translate-y-[-3px] transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-[#FF434F]">
                  <Target className="w-8 h-8 [&_circle:first-of-type]:text-[#FF434F]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF434F] neu-pill-extruded px-3.5 py-1 rounded-full">
                  Our Purpose
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2C3848] mb-4">
                Our Mission
              </h3>

              <blockquote className="text-base sm:text-lg text-[#55606E] leading-relaxed font-medium neu-inset p-6 rounded-2xl border-l-4 border-[#FF434F]">
                "{COMPANY_INFO.mission}"
              </blockquote>
            </div>

            <div className="mt-8 pt-4 flex items-center gap-4 text-xs font-bold text-[#6B7280]">
              <span className="flex items-center gap-1.5 text-[#2C3848]">
                <Shield className="w-4 h-4 text-[#FF434F]" /> Trust & Safety
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-[#2C3848]">
                <Sparkles className="w-4 h-4 text-[#FF434F]" /> Quality Excellence
              </span>
            </div>
          </div>

          {/* Vision Card */}
          <div className="neu-extruded rounded-[32px] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group hover:translate-y-[-3px] transition-all duration-300 text-[#FF434F]">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-[#FF434F]">
                  <Compass className="w-8 h-8 text-[#FF434F]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF434F] neu-pill-extruded px-3.5 py-1 rounded-full">
                  Our Horizon
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2C3848] mb-4">
                Our Vision
              </h3>

              <blockquote className="text-base sm:text-lg text-[#55606E] leading-relaxed font-medium neu-inset p-6 rounded-2xl border-l-4 border-[#FF434F]">
                "{COMPANY_INFO.vision}"
              </blockquote>
            </div>

            <div className="mt-8 pt-4 flex items-center gap-4 text-xs font-bold text-[#6B7280]">
              <span className="flex items-center gap-1.5 text-[#2C3848]">
                <Lightbulb className="w-4 h-4 text-[#FF434F]" /> Innovation
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-[#2C3848]">
                <Sparkles className="w-4 h-4 text-[#FF434F]" /> Sustainability
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
