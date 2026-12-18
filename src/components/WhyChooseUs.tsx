import React from 'react';
import { WHY_CHOOSE_US_DATA } from '../data/companyData';
import { Users, CheckCircle2, ShieldCheck, Clock, MapPin, Sparkles, Layers } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-6 h-6 text-[#FF434F]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-[#FF434F]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#FF434F]" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-[#FF434F]" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-[#FF434F]" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-[#FF434F]" />;
    }
  };

  return (
    <section id="why-us" className="py-[62px] md:py-[70px] bg-[#E0E5EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill-extruded text-xs font-bold uppercase tracking-widest text-[#FF434F] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VALUE PROPOSITION</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2C3848] tracking-tight">
            Why Choose Us?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#6B7280]">
            Combining experienced technical manpower, rigorous quality standards, and zero-accident safety practices across India.
          </p>
        </div>

        {/* 5 Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US_DATA.map((item, index) => (
            <div
              key={item.id}
              id={`why-us-card-${item.id}`}
              className={`neu-extruded rounded-[32px] p-7 flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-300 ${
                index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  {/* Inset Icon Well */}
                  <div className="w-14 h-14 rounded-2xl neu-inset flex items-center justify-center">
                    {getPillarIcon(item.iconName)}
                  </div>
                  <span className="text-xs font-bold text-[#6B7280] neu-small-inset px-3 py-1 rounded-full">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#2C3848] mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-[#55606E] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#C4CBD6]/40 flex items-center gap-2 text-xs font-bold text-[#FF434F]">
                <span>✓ Verified Commitment</span>
              </div>
            </div>
          ))}

          {/* Quick Sister Concern Integration Box on 6th Slot */}
          <div
            id="why-us-card-synergy"
            className="neu-extruded rounded-[32px] p-7 flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                {/* Inset Icon Well */}
                <div className="w-14 h-14 rounded-2xl neu-inset flex items-center justify-center">
                  <Layers className="w-6 h-6 text-[#FF434F]" />
                </div>
                <span className="text-xs font-bold text-[#6B7280] neu-small-inset px-3 py-1 rounded-full">
                  06
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#2C3848] mb-3">
                Complete Project Synergy
              </h3>

              <p className="text-sm text-[#55606E] leading-relaxed">
                Seamless coordination with sister concern <strong>Brenco Engineering Equipments</strong> for single-window turnkey execution.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#C4CBD6]/40 flex items-center gap-2 text-xs font-bold text-[#FF434F]">
              <span>✓ Verified Commitment</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
