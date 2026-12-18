import React from 'react';
import { SAFETY_QUALITY_DATA } from '../data/companyData';
import {
  FileCheck,
  SearchCheck,
  Shield,
  UserCheck,
  Cog,
  Award,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

export const SafetyQualitySection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileCheck':
        return <FileCheck className="w-6 h-6 text-[#FF434F]" />;
      case 'SearchCheck':
        return <SearchCheck className="w-6 h-6 text-[#FF434F]" />;
      case 'Shield':
        return <Shield className="w-6 h-6 text-[#FF434F]" />;
      case 'UserCheck':
        return <UserCheck className="w-6 h-6 text-[#FF434F]" />;
      case 'Cog':
        return <Cog className="w-6 h-6 text-[#FF434F]" />;
      case 'Award':
        return <Award className="w-6 h-6 text-[#FF434F]" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-[#FF434F]" />;
    }
  };

  return (
    <section id="safety-quality" className="py-[62px] md:py-[70px] bg-[#E0E5EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill-extruded text-xs font-bold uppercase tracking-widest text-[#FF434F] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>STANDARDS & COMPLIANCE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2C3848] tracking-tight">
            Safety & Quality
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#6B7280]">
            Our unwavering commitment to rigorous industrial HSE compliance, multi-tier quality checks, and flawless execution.
          </p>
        </div>

        {/* 6 Commitments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SAFETY_QUALITY_DATA.map((item, index) => (
            <div
              key={index}
              className="neu-extruded rounded-3xl p-6 flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-13 h-13 rounded-2xl neu-inset flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6B7280] neu-small-inset px-2.5 py-1 rounded-full">
                    Pillar 0{index + 1}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#2C3848] group-hover:text-[#FF434F] transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#55606E] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#C4CBD6]/30 flex items-center gap-1.5 text-xs font-bold text-[#FF434F]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Strict Compliance Enforced</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
