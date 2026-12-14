import React, { useState } from 'react';
import { submitInquiryEmail, type InquiryResult } from '../utils/inquiryClient';
import { X, Briefcase, Send, CheckCircle2, MapPin, Mail, Loader2, AlertCircle } from 'lucide-react';

interface CareersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CareersModal: React.FC<CareersModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [deliveryInfo, setDeliveryInfo] = useState<InquiryResult | null>(null);
  const [applicant, setApplicant] = useState({
    name: '',
    phone: '',
    email: '',
    role: 'Mechanical Engineer (Site Execution)',
    experience: '3-5 Years',
    website: '',
  });

  if (!isOpen) return null;

  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitInquiryEmail({
        source: 'career',
        name: applicant.name,
        phone: applicant.phone,
        email: applicant.email,
        role: applicant.role,
        message: `Role Applied: ${applicant.role}\nExperience: ${applicant.experience}`,
        website: applicant.website,
      });

      if (!result.ok) {
        setSubmitError(result.error || 'Could not submit application. Please try again.');
        setDeliveryInfo(result);
        return;
      }

      setDeliveryInfo(result);
      setSubmitted(true);
    } catch {
      setSubmitError('Network error while sending application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const roles = [
    { title: 'Mechanical Project Engineer', dept: 'Site Execution', location: 'Pan India Sites / Odisha' },
    { title: 'Structural Steel Supervisor', dept: 'Fabrication & Erection', location: 'Plant Sites' },
    { title: 'Certified 6G TIG & ARC Welder', dept: 'Piping & Vessels', location: 'Fabrication Yard' },
    { title: 'HSE Safety Officer', dept: 'Safety & Quality', location: 'Industrial Sites' },
    { title: 'Piping Rigging Foreman', dept: 'Erection & Hydro Testing', location: 'Process Plants' },
  ];

  return (
    <div
      id="careers-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C3848]/65 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="neu-extruded bg-[#E0E5EC] rounded-[32px] p-6 sm:p-8 max-w-2xl w-full max-h-[92vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close careers modal"
          className="absolute top-6 right-6 w-11 h-11 rounded-2xl neu-btn-secondary flex items-center justify-center text-[#3D4852] hover:text-[#FF434F] transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full neu-pill-extruded text-xs font-bold text-[#207A3B] uppercase tracking-wider mb-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Careers at Naturenesta Soluutions</span>
          </div>
          <h3 className="font-display text-2xl font-extrabold text-[#2C3848]">
            Join Our Industrial Engineering Team
          </h3>
          <p className="text-xs text-[#6B7280] mt-1">
            Build your career with India's growing mechanical construction and turnkey engineering projects.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-[#207A3B] mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display text-xl font-bold text-[#2C3848] mb-2">
              {deliveryInfo?.delivered === 'mailto_fallback'
                ? 'Application Ready to Send'
                : 'Application Received'}
            </h4>
            <p className="text-xs text-[#6B7280] mb-6">
              {deliveryInfo?.delivered === 'mailto_fallback' ? (
                <>
                  Click <strong>Open Email App</strong> below to send your application directly to{' '}
                  <strong>{deliveryInfo.recipient}</strong>.
                </>
              ) : (
                <>
                  Thank you for expressing interest. Your profile has been emailed to our HR team (
                  <strong>{deliveryInfo?.recipient || 'naturenestabbsr@gmail.com'}</strong>).
                </>
              )}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {deliveryInfo?.delivered === 'mailto_fallback' && deliveryInfo.mailtoUrl && (
                <a
                  href={deliveryInfo.mailtoUrl}
                  className="neu-btn-primary px-6 py-2.5 rounded-2xl text-xs font-bold uppercase inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open Email App</span>
                </a>
              )}
              <button
                onClick={() => {
                  setSubmitted(false);
                  setDeliveryInfo(null);
                  onClose();
                }}
                className="neu-btn-secondary px-6 py-2.5 rounded-2xl text-xs font-bold uppercase"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Open Roles Listing */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#2C3848] mb-3">
                Active Industrial Openings:
              </div>
              <div className="space-y-2">
                {roles.map((r, i) => (
                  <div key={i} className="neu-inset p-3 rounded-2xl flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-[#2C3848]">{r.title}</div>
                      <div className="text-xs text-[#6B7280] flex items-center gap-1 mt-0.5">
                        <span>{r.dept}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5 text-[#FF434F]" /> {r.location}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setApplicant({ ...applicant, role: r.title })}
                      className="neu-btn-secondary px-3 py-1.5 rounded-2xl text-xs font-bold text-[#FF434F]"
                    >
                      Select
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Application Form */}
            <form
              onSubmit={handleCareerSubmit}
              className="neu-small-extruded p-5 rounded-2xl space-y-3 bg-[#E0E5EC]"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="career-website">Website</label>
                <input
                  id="career-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={applicant.website}
                  onChange={(e) => setApplicant({ ...applicant, website: e.target.value })}
                />
              </div>
              <div className="text-xs font-bold text-[#2C3848]">Quick Profile Submission:</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={applicant.name}
                  onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-2xl neu-input text-xs"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number (+91-XXXXXXXXXX)"
                  value={applicant.phone}
                  onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-2xl neu-input text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={applicant.email}
                  onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-2xl neu-input text-xs"
                />
                <input
                  type="text"
                  placeholder="Applying for Role"
                  value={applicant.role}
                  onChange={(e) => setApplicant({ ...applicant, role: e.target.value })}
                  className="w-full px-3 py-2 rounded-2xl neu-input text-xs"
                />
              </div>

              {submitError && (
                <div className="p-3 rounded-2xl neu-inset bg-[#FFF1F2] text-xs font-semibold text-[#B91C1C] flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#FF434F]" />
                  <div className="space-y-1">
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

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full neu-btn-primary py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Sending Application...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Candidacy</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
