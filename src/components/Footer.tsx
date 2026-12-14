import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Logo } from './Logo';
import { MapPin, Mail, Phone, ArrowUp, FileText, Briefcase } from 'lucide-react';
import navbarLogoImage from '../assets/optimized/navbar_logo.webp';

interface FooterProps {
  onOpenQuote: () => void;
  onOpenBrochure: () => void;
  onOpenCareers: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenQuote,
  onOpenBrochure,
  onOpenCareers,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#E0E5EC] pt-16 pb-12 border-t border-[#C4CBD6]/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="neu-extruded rounded-[32px] p-8 sm:p-12 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
            {/* Column 1: Brand & Tagline */}
            <div className="lg:col-span-5 space-y-4">
              <Logo size="md" imgClassName="w-[45px]" logoSrc={navbarLogoImage} useReferenceTextStyle />
              <p className="text-xs sm:text-sm font-semibold text-[#FF434F] tracking-wide">
                Engineering Excellence • Mechanical Construction • Industrial Solutions
              </p>
              <p className="text-xs text-[#6B7280] leading-relaxed max-w-sm">
                Headquartered in Bhubaneswar, Odisha. Delivering high-precision structural steel fabrication, pressure vessels, process piping, and turnkey mechanical solutions pan India.
              </p>

              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={onOpenBrochure}
                  className="neu-btn-secondary px-4 py-2 rounded-2xl text-xs font-bold text-[#3D4852] hover:text-[#FF434F] flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-[#FF434F]" />
                  <span>Company Profile PDF</span>
                </button>

                <button
                  onClick={onOpenCareers}
                  className="neu-btn-secondary px-4 py-2 rounded-2xl text-xs font-bold text-[#3D4852] hover:text-[#207A3B] flex items-center gap-1.5"
                >
                  <Briefcase className="w-3.5 h-3.5 text-[#207A3B]" />
                  <span>Careers</span>
                </button>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-widest text-[#2C3848]">
                Navigation
              </h4>
              <ul className="space-y-2 text-xs font-semibold text-[#55606E]">
                <li>
                  <a href="#about" className="hover:text-[#FF434F] transition-colors">
                    About Naturenesta Soluutions
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#FF434F] transition-colors">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="#industries" className="hover:text-[#FF434F] transition-colors">
                    Industries We Serve
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-[#FF434F] transition-colors">
                    Projects & Execution
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="hover:text-[#FF434F] transition-colors">
                    Why Choose Us
                  </a>
                </li>
                <li>
                  <a href="#sister-concern" className="hover:text-[#FF434F] transition-colors">
                    Sister Concern (Brenco)
                  </a>
                </li>
                <li>
                  <a href="#safety-quality" className="hover:text-[#FF434F] transition-colors">
                    Safety & Quality
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Summary */}
            <div className="lg:col-span-4 space-y-3">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-widest text-[#2C3848]">
                Our Offices
              </h4>
              <div className="neu-inset p-4 rounded-2xl space-y-3 text-xs text-[#55606E]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#FF434F] flex-shrink-0 mt-0.5" />
                  <div className="space-y-2.5">
                    {COMPANY_INFO.offices.map((office) => (
                      <div key={office.label}>
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#2C3848]">
                          {office.label}
                        </div>
                        <address className="not-italic leading-relaxed text-[#55606E]">
                          {office.lines.map((line, i) => (
                            <span key={i} className="block">
                              {line}
                            </span>
                          ))}
                        </address>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-[#FF434F] flex-shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5">
                    {(COMPANY_INFO.emails || [COMPANY_INFO.email]).map((addr) => (
                      <a key={addr} href={`mailto:${addr}`} className="text-[#FF434F] font-bold hover:underline">
                        {addr}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[#FF434F] flex-shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5">
                    {(COMPANY_INFO.phones || [COMPANY_INFO.phone]).map((num) => (
                      <div key={num} className="flex flex-wrap items-center gap-1.5">
                        <a
                          href={`tel:${num.replace(/[^+\d]/g, '') || num}`}
                          className="hover:text-[#FF434F] transition-colors tabular-nums"
                        >
                          {num}
                        </a>
                        {num === COMPANY_INFO.whatsapp && (
                          <a
                            href={`https://wa.me/${COMPANY_INFO.whatsappDigits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold text-[#207A3B] hover:underline"
                          >
                            (WhatsApp)
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-xs text-[#6B7280] pt-1">
                  Monday – Saturday: 9:00 AM – 6:00 PM
                </div>
              </div>

              <button
                onClick={onOpenQuote}
                className="w-full neu-btn-primary py-3 rounded-2xl text-xs font-bold uppercase tracking-wider text-center block mt-2"
              >
                Request Quotation
              </button>
            </div>
          </div>
        </div>

        {/* Required Industrial Capability Strip */}
        <div className="neu-inset p-4 rounded-2xl mb-8 text-center text-xs font-semibold text-[#55606E]">
          <span className="text-[#FF434F] font-bold">Industrial Scope: </span>
          Heavy Structure Fabrication | Tanks | Pressure Vessels | Industrial Piping | PEB Solutions | Shutdown Maintenance
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280] pt-4">
          <p>© 2026 Naturenesta Soluutions Private Limited. All Rights Reserved.</p>

          <div className="flex items-center gap-4">
            <span className="text-xs">Odisha (HO) &amp; Andhra Pradesh • India</span>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-2xl neu-btn-secondary flex items-center justify-center text-[#3D4852] hover:text-[#FF434F] transition-all"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
