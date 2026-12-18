import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { submitInquiryEmail, type InquiryResult } from '../utils/inquiryClient';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';

interface ContactSectionProps {
  onOpenQuote: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenQuote }) => {
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    requirement: 'Heavy Structure Fabrication & Erection',
    message: '',
    website: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [deliveryInfo, setDeliveryInfo] = useState<InquiryResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitInquiryEmail({
        source: 'contact',
        name: formState.name,
        company: formState.company,
        email: formState.email,
        phone: formState.phone,
        requirement: formState.requirement,
        message: formState.message,
        website: formState.website,
      });

      if (!result.ok) {
        setSubmitError(result.error || 'Could not send inquiry. Please try again.');
        setDeliveryInfo(result);
        return;
      }

      setDeliveryInfo(result);
      setIsSubmitted(true);
    } catch {
      setSubmitError('Network error while sending inquiry. Please try WhatsApp or try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getWhatsAppDirectUrl = () => {
    const text = `*Industrial Project Inquiry - Naturenesta Soluutions*
*Name:* ${formState.name || 'Industrial Client'}
*Company:* ${formState.company || 'Not specified'}
*Phone:* ${formState.phone || 'Provided in form'}
*Service:* ${formState.requirement}
*Message:* ${formState.message || 'Please connect for project execution discussion.'}`;

    return `https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(text)}`;
  };

  const bannerWhatsAppUrl = `https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(
    'Hello Naturenesta Soluutions, I would like to inquire about an industrial project.'
  )}`;

  return (
    <section id="contact" className="py-[62px] md:py-[70px] bg-[#E0E5EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Pre-Contact High Impact Industrial Banner */}
        <div className="neu-extruded rounded-[32px] p-6 sm:p-10 mb-8 md:mb-10 text-center relative overflow-hidden bg-gradient-to-b from-[#E0E5EC] to-[#D9DFE8]">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill-extruded text-xs font-bold uppercase tracking-widest text-[#FF434F] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>START YOUR PROJECT</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2C3848] tracking-tight max-w-2xl mx-auto mb-4">
            Have an Industrial Project in Mind?{' '}
            <span className="text-[#FF434F] block mt-1">Let's Build It Together.</span>
          </h2>

          <p className="text-base text-[#6B7280] max-w-xl mx-auto mb-8">
            Consult with our engineering and project managers in Bhubaneswar for structural fabrication, piping networks, storage tanks, and turnkey plant erections.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              id="contact-banner-get-quote-btn"
              onClick={onOpenQuote}
              className="neu-btn-primary px-8 py-4 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <span>GET A QUOTE</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              id="contact-banner-whatsapp-btn"
              href={bannerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-btn-secondary px-8 py-4 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#207A3B]" />
              <span>WHATSAPP CHAT</span>
            </a>
          </div>
        </div>

        {/* 2-Column Contact Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Official Contact Data */}
          <div className="lg:col-span-5 space-y-6">
            <div className="neu-extruded rounded-[32px] p-7">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF434F]">
                Corporate Headquarters
              </span>
              <h3 className="font-display text-2xl font-extrabold text-[#2C3848] mt-1 mb-6">
                Naturenesta Soluutions Private Limited
              </h3>

              <div className="space-y-5">
                {/* Office Addresses */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl neu-inset flex items-center justify-center text-[#FF434F] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-3.5">
                    {COMPANY_INFO.offices.map((office) => (
                      <div key={office.label}>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#FF434F]">
                          {office.label}
                        </div>
                        <address className="not-italic text-sm font-semibold text-[#55606E] mt-0.5 leading-snug">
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

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl neu-inset flex items-center justify-center text-[#FF434F] flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#FF434F]">
                      Official Email
                    </div>
                    <div className="mt-0.5 flex flex-col gap-0.5">
                      {(COMPANY_INFO.emails || [COMPANY_INFO.email]).map((addr) => (
                        <a
                          key={addr}
                          href={`mailto:${addr}`}
                          className="text-sm font-bold text-[#55606E] hover:underline block"
                        >
                          {addr}
                        </a>
                      ))}
                    </div>
                    <div className="text-xs text-[#6B7280] mt-0.5">
                      Direct RFQs & Engineering Tenders
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl neu-inset flex items-center justify-center text-[#FF434F] flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2C3848]">
                      Phone Numbers
                    </div>
                    <div className="mt-0.5 flex flex-col gap-1">
                      {(COMPANY_INFO.phones || [COMPANY_INFO.phone]).map((num) => (
                        <div key={num} className="flex flex-wrap items-center gap-2">
                          <a
                            href={`tel:${num.replace(/[^+\d]/g, '') || num}`}
                            className="text-sm font-semibold text-[#55606E] hover:text-[#FF434F] transition-colors tabular-nums"
                          >
                            {num}
                          </a>
                          {num === COMPANY_INFO.whatsapp && (
                            <a
                              href={bannerWhatsAppUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#207A3B] hover:underline"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>(WhatsApp)</span>
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="text-xs text-[#6B7280] mt-0.5">
                      Direct Engineering & Project Desk
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl neu-inset flex items-center justify-center text-[#207A3B] flex-shrink-0">
                    <Clock className="w-5 h-5 text-[#FF434F]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2C3848]">
                      Business Hours
                    </div>
                    <div className="text-sm font-semibold text-[#55606E] mt-0.5">
                      Monday – Saturday
                    </div>
                    <div className="text-xs text-[#6B7280]">
                      9:00 AM – 6:00 PM IST
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Area (Bhubaneswar, Odisha) */}
            <div className="neu-extruded rounded-[32px] p-5">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2C3848] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#FF434F]" />
                  <span>Satya Vihar, Rasulgarh • Bhubaneswar</span>
                </span>
                <span className="text-xs font-bold text-[#FF434F] neu-small-inset px-3 py-1 rounded-full">
                  Odisha 751010
                </span>
              </div>

              <div className="neu-inset p-1.5 rounded-2xl overflow-hidden bg-[#DCE2E9]">
                <iframe
                  title="Naturenesta Soluutions Headquarters Map - Satya Vihar, Rasulgarh, Bhubaneswar"
                  src="https://maps.google.com/maps?q=Satya+Vihar,+Rasulgarh,+Bhubaneswar,+Odisha+751010&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-48 rounded-xl border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Column: Inset Neumorphic Contact Form */}
          <div className="lg:col-span-7">
            <div className="neu-extruded rounded-[32px] p-7 sm:p-9 relative">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF434F]">
                  Inquiry & Technical Tender
                </span>
                <h3 className="font-display text-2xl font-extrabold text-[#2C3848] mt-1">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-[#6B7280] mt-1">
                  Our engineering team will assess your structural, piping, or turnkey requirement and provide a comprehensive proposal.
                </p>
              </div>

              {isSubmitted ? (
                <div className="text-center py-10 neu-inset rounded-2xl p-6">
                  <div className="w-16 h-16 rounded-2xl neu-small-extruded flex items-center justify-center text-[#207A3B] mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-[#2C3848] mb-2">
                    {deliveryInfo?.delivered === 'mailto_fallback'
                      ? 'Inquiry Ready to Send'
                      : 'Inquiry Sent to Our Mail'}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6B7280] max-w-md mx-auto mb-6">
                    {deliveryInfo?.delivered === 'mailto_fallback' ? (
                      <>
                        Thank you, {formState.name}. Click <strong>Open Email App</strong> below to send directly to{' '}
                        <strong>{deliveryInfo.recipient}</strong>, or message us on WhatsApp.
                      </>
                    ) : (
                      <>
                        Thank you, {formState.name}. Your inquiry has been emailed to our engineering desk (
                        <strong>{deliveryInfo?.recipient || 'naturenestabbsr@gmail.com'}</strong>).
                      </>
                    )}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {deliveryInfo?.delivered === 'mailto_fallback' && deliveryInfo.mailtoUrl && (
                      <a
                        href={deliveryInfo.mailtoUrl}
                        className="neu-btn-primary px-5 py-2.5 rounded-2xl text-xs font-bold uppercase flex items-center gap-2"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open Email App</span>
                      </a>
                    )}
                    <a
                      href={getWhatsAppDirectUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${
                        deliveryInfo?.delivered === 'mailto_fallback'
                          ? 'neu-btn-secondary'
                          : 'neu-btn-primary'
                      } px-5 py-2.5 rounded-2xl text-xs font-bold uppercase flex items-center gap-2`}
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Ping on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setDeliveryInfo(null);
                      }}
                      className="neu-btn-secondary px-5 py-2.5 rounded-2xl text-xs font-bold uppercase"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Anti-spam honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formState.website}
                      onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Swapnajeet Nayak"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] placeholder-[#94A3B8]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enterprise / Industrial Corp"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] placeholder-[#94A3B8]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="swapnajeet@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] placeholder-[#94A3B8]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                        Phone / Mobile *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91-XXXXXXXXXX"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] placeholder-[#94A3B8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                      Project / Requirement Scope *
                    </label>
                    <select
                      value={formState.requirement}
                      onChange={(e) => setFormState({ ...formState, requirement: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] bg-[#E0E5EC]"
                    >
                      <option value="Mechanical Construction">Mechanical Construction</option>
                      <option value="Heavy Structure Fabrication & Erection">Heavy Structure Fabrication & Erection</option>
                      <option value="Industrial Piping & Hydro Testing">Industrial Piping & Hydro Testing</option>
                      <option value="Pressure Vessels & Tanks">Pressure Vessels & Tanks</option>
                      <option value="PEB Solutions & Cladding">PEB Solutions & Cladding</option>
                      <option value="Shutdown & Maintenance Services">Shutdown & Maintenance Services</option>
                      <option value="Complete Turnkey Industrial Project">Complete Turnkey Industrial Project</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                      Message & Technical Details
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Specify project location, estimated structural tonnage, pipe schedules, design pressure, or drawings available..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] placeholder-[#94A3B8]"
                    ></textarea>
                  </div>

                  {submitError && (
                    <div className="p-3.5 rounded-2xl neu-inset bg-[#FFF1F2] text-xs font-semibold text-[#B91C1C] flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#FF434F]" />
                      <div className="space-y-1.5">
                        <p>{submitError}</p>
                        {deliveryInfo?.mailtoUrl && (
                          <a
                            href={deliveryInfo.mailtoUrl}
                            className="inline-flex items-center gap-1 font-bold text-[#FF434F] underline"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Send directly via Email App</span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:flex-1 neu-btn-primary py-4 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Project Inquiry</span>
                        </>
                      )}
                    </button>

                    <a
                      href={getWhatsAppDirectUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto neu-btn-secondary py-4 px-6 rounded-2xl text-xs font-bold flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4 text-[#207A3B]" />
                      <span>WhatsApp Direct</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
