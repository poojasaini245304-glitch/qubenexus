import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone
} from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { env } from '../../config/env';
import { leadService, LeadSubmissionResponse } from '../../services/leadService';
import { ApiError } from '../../services/apiClient';
import { isValidEmail, isValidMobile } from '../../utils/validation';
import { analyticsService } from '../../services/analyticsService';

const ENQUIRY_TYPES = [
  'Custom Software Development',
  'Menza Product Demo / Pricing',
  'Cloud & DevOps Engineering',
  'AI & Intelligent Automation',
  'General Partnership / Other'
];

interface ContactErrors {
  fullName?: string;
  email?: string;
  mobileNumber?: string;
  message?: string;
  privacyConsent?: string;
}

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<LeadSubmissionResponse | null>(null);

  const validate = (): boolean => {
    const nextErrors: ContactErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid work or personal email address.';
    }
    if (!mobileNumber.trim() || !isValidMobile(mobileNumber)) {
      nextErrors.mobileNumber = 'Enter a valid mobile number (e.g., +91 98765 43210).';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a brief description (at least 10 characters).';
    }
    if (!privacyConsent) {
      nextErrors.privacyConsent = 'Please accept the Privacy Policy to submit your enquiry.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await leadService.submitContactLead({
        fullName: fullName.trim(),
        email: email.trim(),
        mobileNumber: mobileNumber.trim(),
        companyName: companyName.trim() ? companyName.trim() : null,
        enquiryType,
        message: message.trim(),
        privacyConsent,
        website: websiteHoneypot
      });

      setSubmittedResult(response);
      analyticsService.track('contact_lead_submitted', {
        enquiry_type: enquiryType,
        is_duplicate: response.isDuplicate
      });
    } catch (err) {
      if (err instanceof ApiError) {
        setSubmitError(err.message);
      } else {
        setSubmitError('Unable to send your message right now. Please try again or reach us directly via phone/email.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Us — Discuss Your Project | QubeNexus Technologies"
        description="Get in touch with QubeNexus Technologies in Bhopal to discuss custom software, cloud engineering, or Menza restaurant SaaS."
        canonicalPath="/contact"
      />

      <section className="qn-hero-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-300">Contact QubeNexus</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-2 max-w-3xl">
            Let&apos;s Discuss Your Software or Product Goals
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mt-4 max-w-2xl">
            Whether you need a tailored enterprise platform or want to roll out Menza across your restaurants, our engineering team is ready to help.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#070E1B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Office & Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="qn-card p-6 sm:p-7 space-y-5">
              <h2 className="font-heading text-xl font-bold text-white">Direct Contact Details</h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#3989DA]/20 text-sky-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Registered Office</p>
                    <p className="text-slate-300 mt-0.5">{env.officeAddress}</p>
                    <a
                      href={env.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-semibold text-sky-300 hover:underline mt-1"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#19A58A]/20 text-[#4FD1B5] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <a href={`mailto:${env.contactEmail}`} className="text-slate-300 hover:text-white">
                      {env.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-violet-500/20 text-violet-300 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Phone</p>
                    <a
                      href={`tel:${env.contactPhone.replace(/[^+\d]/g, '')}`}
                      className="text-slate-300 hover:text-white"
                    >
                      {env.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 text-slate-300 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Business Hours</p>
                    <p className="text-slate-300">Monday – Saturday, 10:00 AM – 7:00 PM IST</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="qn-dark-hero rounded-2xl p-6 text-white space-y-3 border border-white/15">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4FD1B5]">Looking for Menza POS?</span>
              <h3 className="font-heading text-lg font-bold">Request a Dedicated Restaurant Demo</h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Use our two-step Menza demo form to share outlet count, city, and preferred modules for a faster walkthrough.
              </p>
              <Link to="/products/menza/demo" className="qn-btn-teal text-xs py-2.5 px-4 mt-1">
                Go to Menza Demo Form
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div id="enquiry-form" className="lg:col-span-7 scroll-mt-24">
            {submittedResult ? (
              <div className="qn-card p-8 sm:p-10 text-center space-y-5">
                <div className="w-14 h-14 rounded-full bg-[#19A58A]/20 text-[#4FD1B5] flex items-center justify-center mx-auto">
                  <ClipboardCheck className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-white">
                    Reference No: {submittedResult.leadReferenceNo}
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                    {submittedResult.isDuplicate ? 'Enquiry Already Logged' : 'Thank You for Reaching Out'}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto">
                    {submittedResult.message ||
                      'Your inquiry has been logged in our system. Our engineering team will review your requirements and get back to you.'}
                  </p>
                </div>
                <div className="pt-2">
                  <Link to="/" className="qn-btn-primary text-sm py-3 px-6">
                    Return to Home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="qn-card p-6 sm:p-9 space-y-5">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">Send an Enquiry</h2>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website-field">Website</label>
                  <input
                    id="contact-website-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteHoneypot}
                    onChange={(e) => setWebsiteHoneypot(e.target.value)}
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="bg-red-500/15 border border-red-400/40 rounded-lg p-3.5 flex items-start gap-2.5 text-sm text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-fullname" className="block text-sm font-semibold text-white mb-1.5">
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className={`qn-input ${errors.fullName ? 'is-invalid' : ''}`}
                    />
                    {errors.fullName && <p className="text-xs text-rose-400 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-mobile" className="block text-sm font-semibold text-white mb-1.5">
                      Mobile Number <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="contact-mobile"
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="+91 98765 43210"
                      className={`qn-input ${errors.mobileNumber ? 'is-invalid' : ''}`}
                    />
                    {errors.mobileNumber && <p className="text-xs text-rose-400 mt-1">{errors.mobileNumber}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-white mb-1.5">
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={`qn-input ${errors.email ? 'is-invalid' : ''}`}
                    />
                    {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-sm font-semibold text-white mb-1.5">
                      Company / Organization <span className="text-xs font-normal text-slate-400">(Optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Organization name"
                      className="qn-input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-enquiry-type" className="block text-sm font-semibold text-white mb-1.5">
                    Enquiry Area
                  </label>
                  <select
                    id="contact-enquiry-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="qn-input"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-white mb-1.5">
                    Project / Enquiry Details <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your goals, timeline, or questions..."
                    className={`qn-input ${errors.message ? 'is-invalid' : ''}`}
                  />
                  {errors.message && <p className="text-xs text-rose-400 mt-1">{errors.message}</p>}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyConsent}
                      onChange={(e) => setPrivacyConsent(e.target.checked)}
                      className="mt-1 rounded border-white/25 text-[#3989DA] focus:ring-[#3989DA]"
                    />
                    <span>
                      I accept the{' '}
                      <Link to="/privacy-policy" className="text-sky-300 underline hover:text-white">
                        Privacy Policy
                      </Link>{' '}
                      and consent to QubeNexus Technologies responding to this enquiry. <span className="text-rose-400">*</span>
                    </span>
                  </label>
                  {errors.privacyConsent && <p className="text-xs text-rose-400 mt-1">{errors.privacyConsent}</p>}
                </div>

                <button type="submit" disabled={isSubmitting} className="qn-btn-primary w-full py-3.5 text-sm">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
