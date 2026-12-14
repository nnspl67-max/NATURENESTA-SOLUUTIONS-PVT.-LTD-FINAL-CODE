import React, { useState, useEffect } from 'react';
import { SERVICES_DATA, INDUSTRIES_DATA, COMPANY_INFO } from '../data/companyData';
import { submitInquiryEmail, type InquiryResult } from '../utils/inquiryClient';
import { X, Send, CheckCircle2, MessageCircle, Mail, Loader2, AlertCircle } from 'lucide-react';

interface QuoteEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledService?: string;
  prefilledIndustry?: string;
}

export const QuoteEstimatorModal: React.FC<QuoteEstimatorModalProps> = ({
  isOpen,
  onClose,
  prefilledService = '',
  prefilledIndustry = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceCategory: prefilledService || 'Mechanical Construction',
    industry: prefilledIndustry || 'Steel Plants',
    projectLocation: '',
    scopeEstimate: 'Turnkey Fabrication & Erection',
    timeline: 'Immediate / Next 30 Days',
    message: '',
    website: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [deliveryInfo, setDeliveryInfo] = useState<InquiryResult | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (prefilledService || prefilledIndustry) {
      setFormData((prev) => ({
        ...prev,
        serviceCategory: prefilledService || prev.serviceCategory,
        industry: prefilledIndustry || prev.industry,
      }));
    }
  }, [isOpen, prefilledService, prefilledIndustry]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitInquiryEmail({
        source: 'quote',
        name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: formData.phone,
        serviceCategory: formData.serviceCategory,
        industry: formData.industry,
        projectLocation: formData.projectLocation,
        timeline: formData.timeline,
        message: formData.message,
        website: formData.website,
      });

      if (!result.ok) {
        setSubmitError(result.error || 'Could not submit inquiry. Please try again.');
        setDeliveryInfo(result);
        return;
      }

      setDeliveryInfo(result);
      setIsSubmitted(true);
    } catch {
      setSubmitError('Network error while sending quote inquiry. Please try WhatsApp or try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getWhatsAppQuoteUrl = () => {
    const text = `*New Industrial Project Inquiry - Naturenesta Soluutions*
*Name:* ${formData.name || 'Industrial Client'}
*Company:* ${formData.company || 'Not Specified'}
*Phone:* ${formData.phone || 'Provided in form'}
*Service:* ${formData.serviceCategory}
*Industry:* ${formData.industry}
*Location:* ${formData.projectLocation || 'India'}
*Scope:* ${formData.scopeEstimate}
*Timeline:* ${formData.timeline}
*Requirement:* ${formData.message || 'Please provide technical quote & capability details.'}`;

    return `https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      id="quote-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C3848]/65 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="neu-extruded bg-[#E0E5EC] rounded-[32px] p-6 sm:p-8 max-w-2xl w-full max-h-[92vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close quote modal"
          className="absolute top-6 right-6 w-11 h-11 rounded-2xl neu-btn-secondary flex items-center justify-center text-[#3D4852] hover:text-[#FF434F] transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8">
            <div className="w-20 h-20 rounded-3xl neu-inset flex items-center justify-center text-[#207A3B] mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-display text-2xl font-extrabold text-[#2C3848] mb-2">
              {deliveryInfo?.delivered === 'mailto_fallback'
                ? 'Quote Request Ready to Send'
                : 'Inquiry Sent Successfully'}
            </h3>

            <p className="text-sm text-[#6B7280] max-w-md mx-auto mb-6">
              {deliveryInfo?.delivered === 'mailto_fallback' ? (
                <>
                  Click <strong>Open Email App</strong> below to send your RFQ directly to{' '}
                  <strong>{deliveryInfo.recipient}</strong>, or forward via WhatsApp.
                </>
              ) : (
                <>
                  Thank you for contacting Naturenesta Soluutions. Your RFQ has been emailed to{' '}
                  <strong>{deliveryInfo?.recipient || 'naturenestabbsr@gmail.com'}</strong> and our engineering team will contact you promptly.
                </>
              )}
            </p>

            <div className="p-4 rounded-2xl neu-inset text-left text-xs space-y-2 mb-8 bg-[#DCE2E9]">
              <div><strong>Client:</strong> {formData.name} ({formData.company})</div>
              <div><strong>Selected Service:</strong> {formData.serviceCategory}</div>
              <div><strong>Industry Sector:</strong> {formData.industry}</div>
              <div><strong>Location:</strong> {formData.projectLocation || 'Pan India'}</div>
            </div>

            <div className="flex flex-wrap flex-col sm:flex-row items-center justify-center gap-3">
              {deliveryInfo?.delivered === 'mailto_fallback' && deliveryInfo.mailtoUrl && (
                <a
                  href={deliveryInfo.mailtoUrl}
                  className="w-full sm:w-auto neu-btn-primary px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open Email App</span>
                </a>
              )}

              <a
                href={getWhatsAppQuoteUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full sm:w-auto ${
                  deliveryInfo?.delivered === 'mailto_fallback' ? 'neu-btn-secondary' : 'neu-btn-primary'
                } px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2`}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Forward via WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setDeliveryInfo(null);
                  onClose();
                }}
                className="w-full sm:w-auto neu-btn-secondary px-6 py-3 rounded-2xl text-xs font-bold uppercase"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF434F]">
                Project Scope Estimator & RFQ
              </span>
              <h3 className="font-display text-2xl font-extrabold text-[#2C3848] mt-1">
                Request an Engineering Quote
              </h3>
              <p className="text-xs text-[#6B7280] mt-1">
                Fill in your project specifications for technical review by our engineers in Bhubaneswar, Odisha.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Anti-spam honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="quote-website">Website</label>
                <input
                  id="quote-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Swapnajeet Nayak"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] placeholder-[#94A3B8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                    Company / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jindal Steel / Vedanta"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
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
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] placeholder-[#94A3B8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91-XXXXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] placeholder-[#94A3B8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                    Primary Service Requirement
                  </label>
                  <select
                    value={formData.serviceCategory}
                    onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] bg-[#E0E5EC]"
                  >
                    {SERVICES_DATA.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                    Industry Sector
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] bg-[#E0E5EC]"
                  >
                    {INDUSTRIES_DATA.map((ind) => (
                      <option key={ind.id} value={ind.name}>
                        {ind.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                    Project Site / Location (State / City)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Jharsuguda, Odisha / Jamshedpur"
                    value={formData.projectLocation}
                    onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] placeholder-[#94A3B8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                    Target Mobilization Timeline
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] bg-[#E0E5EC]"
                  >
                    <option value="Immediate / Emergency Mobilization">Immediate / Emergency Mobilization</option>
                    <option value="Within 30 Days">Within 30 Days</option>
                    <option value="1 - 3 Months">1 - 3 Months</option>
                    <option value="Shutdown Window Scheduled">Shutdown Window Scheduled</option>
                    <option value="Budgetary / Planning Stage">Budgetary / Planning Stage</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#3D4852] mb-1.5">
                  Scope Details / Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Detail structural tonnage, piping diameter/material (SS/CS), vessel volume, or site conditions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl neu-input text-xs font-medium text-[#2C3848] placeholder-[#94A3B8]"
                />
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
                  className="w-full sm:flex-1 neu-btn-primary py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>

                <a
                  href={getWhatsAppQuoteUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto neu-btn-secondary py-3.5 px-5 rounded-2xl text-xs font-bold flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#207A3B]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
