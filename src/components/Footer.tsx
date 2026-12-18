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
    <footer id="main-footer" className="bg-[#E0E5EC] pt-[84px] pb-10 border-t border-[#C4CBD6]/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start pb-12">
          {/* Column 1: Brand & Summary */}
          <div className="lg:col-span-5 space-y-5">
            <Logo size="lg" imgClassName="w-[56px]" logoSrc={navbarLogoImage} useReferenceTextStyle />
            <p className="text-base sm:text-lg font-bold text-[#FF434F] tracking-wide">
              Engineering Excellence • Mechanical Construction • Industrial Solutions
            </p>
            <p className="text-[17px] sm:text-lg text-[#3D4852] leading-relaxed max-w-md">
              Headquartered in Bhubaneswar, Odisha. Delivering high-precision structural steel fabrication, pressure vessels, process piping, and turnkey mechanical solutions pan India.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenBrochure}
                className="neu-btn-secondary px-5 py-3 rounded-xl text-base font-bold text-[#2C3848] hover:text-[#FF434F] flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#FF434F]" />
                <span>Company Profile PDF</span>
              </button>

              <button
                onClick={onOpenCareers}
                className="neu-btn-secondary px-5 py-3 rounded-xl text-base font-bold text-[#2C3848] hover:text-[#207A3B] flex items-center gap-2"
              >
                <Briefcase className="w-4 h-4 text-[#207A3B]" />
                <span>Careers</span>
              </button>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-base sm:text-lg font-extrabold uppercase tracking-[0.12em] text-[#2C3848] pb-3 mb-5 border-b border-[#C4CBD6]/80">
              Navigation
            </h4>
            <ul className="space-y-3.5 text-[17px] sm:text-lg font-semibold text-[#3D4852]">
              <li>
                <a href="#home" className="hover:text-[#FF434F] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FF434F] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF434F] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#FF434F] transition-colors">
                  Industries
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#FF434F] transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#FF434F] transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#sister-concern" className="hover:text-[#FF434F] transition-colors">
                  Sister Concern
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Headquarters & Offices */}
          <div className="lg:col-span-4 lg:border-l lg:border-[#C4CBD6]/80 lg:pl-8">
            <h4 className="font-display text-base sm:text-lg font-extrabold uppercase tracking-[0.12em] text-[#2C3848] pb-3 mb-5 border-b border-[#C4CBD6]/80">
              Our Offices
            </h4>
            <div className="space-y-4 text-[17px] sm:text-lg text-[#3D4852]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FF434F] flex-shrink-0 mt-1.5" />
                <div className="space-y-3">
                  {COMPANY_INFO.offices.map((office) => (
                    <div key={office.label}>
                      <div className="text-[15px] font-extrabold uppercase tracking-wider text-[#2C3848]">
                        {office.label}
                      </div>
                      <address className="not-italic text-[17px] leading-relaxed text-[#3D4852]">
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

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#FF434F] flex-shrink-0 mt-1.5" />
                <div className="flex flex-col gap-1.5">
                  {(COMPANY_INFO.phones || [COMPANY_INFO.phone]).map((num) => (
                    <div key={num} className="flex flex-wrap items-center gap-2">
                      <a
                        href={`tel:${num.replace(/[^+\d]/g, '') || num}`}
                        className="hover:text-[#FF434F] transition-colors tabular-nums font-semibold"
                      >
                        {num}
                      </a>
                      {num === COMPANY_INFO.whatsapp && (
                        <a
                          href={`https://wa.me/${COMPANY_INFO.whatsappDigits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base font-bold text-[#207A3B] hover:underline"
                        >
                          (WhatsApp)
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#FF434F] flex-shrink-0 mt-1.5" />
                <div className="flex flex-col gap-1.5">
                  {(COMPANY_INFO.emails || [COMPANY_INFO.email]).map((addr) => (
                    <a key={addr} href={`mailto:${addr}`} className="text-[#FF434F] font-bold hover:underline break-all">
                      {addr}
                    </a>
                  ))}
                </div>
              </div>

              <p className="text-base font-medium text-[#4B5563] pt-0.5">
                Mon – Sat: 9:00 AM – 6:00 PM
              </p>

              <button
                onClick={onOpenQuote}
                className="w-full neu-btn-primary py-3.5 rounded-xl text-base font-bold uppercase tracking-wider text-center block mt-2"
              >
                Request Quotation
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="border-t border-[#C4CBD6]/80 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[17px] font-medium text-[#3D4852]">
          <p>© 2026 Naturenesta Soluutions Private Limited. All Rights Reserved.</p>

          <div className="flex items-center gap-4">
            <span className="text-[17px] font-semibold text-[#3D4852]">Odisha (HO) &amp; Andhra Pradesh • India</span>
            <button
              onClick={scrollToTop}
              className="w-11 h-11 rounded-xl neu-btn-secondary flex items-center justify-center text-[#2C3848] hover:text-[#FF434F] transition-all"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
