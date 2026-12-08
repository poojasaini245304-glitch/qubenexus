import { FormEvent, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  ShieldCheck
} from 'lucide-react';
import { SeoHead } from '../../../components/common/SeoHead';
import { MenzaInstagramQrCard } from '../../../components/common/MenzaInstagramQrCard';
import { MenzaSubNav } from './MenzaSubNav';
import { leadService, LeadSubmissionResponse } from '../../../services/leadService';
import { ApiError } from '../../../services/apiClient';
import { isValidEmail, isValidMobile } from '../../../utils/validation';
import { analyticsService } from '../../../services/analyticsService';

const BUSINESS_TYPES = ['Restaurant', 'Cafe', 'Cloud Kitchen', 'QSR / Fast Food', 'Hotel', 'Other'];
const OUTLET_COUNTS = ['1', '2-5', '6-10', '10+'];
const PRODUCT_INTEREST_OPTIONS = [
  'POS & Billing',
  'QR Ordering',
  'KOT & Kitchen Management',
  'Table Management',
  'Staff Management',
  'Reports & Analytics',
  'Inventory Management'
];

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  email?: string;
  restaurantName?: string;
  city?: string;
  businessType?: string;
  outletCount?: string;
  privacyConsent?: string;
}

export function MenzaDemoPage() {
  const [searchParams] = useSearchParams();
  const initialPlan = searchParams.get('plan');

  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [restaurantName, setRestaurantName] = useState('');

  const [city, setCity] = useState('');
  const [businessType, setBusinessType] = useState('Restaurant');
  const [outletCount, setOutletCount] = useState('1');
  const [productInterests, setProductInterests] = useState<string[]>(['POS & Billing', 'QR Ordering']);
  const [additionalRequirements, setAdditionalRequirements] = useState(
    initialPlan ? `Interested in plan: ${initialPlan}` : ''
  );
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<LeadSubmissionResponse | null>(null);

  const toggleInterest = (interest: string) => {
    setProductInterests((prev) =>
      prev.includes(interest) ? prev.filter((item) => item !== interest) : [...prev, interest]
    );
  };

  const validateStepOne = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!mobileNumber.trim() || !isValidMobile(mobileNumber)) {
      nextErrors.mobileNumber = 'Enter a valid 10-digit Indian mobile number or international format (+91...).';
    }
    if (email.trim() && !isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid business email address.';
    }
    if (!restaurantName.trim() || restaurantName.trim().length < 2) {
      nextErrors.restaurantName = 'Please enter your restaurant or brand name.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStepTwo = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!city.trim() || city.trim().length < 2) {
      nextErrors.city = 'Please enter your city.';
    }
    if (!businessType) {
      nextErrors.businessType = 'Please select your business type.';
    }
    if (!outletCount) {
      nextErrors.outletCount = 'Please select number of outlets.';
    }
    if (!privacyConsent) {
      nextErrors.privacyConsent = 'Please accept the Privacy Policy to continue.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextStep = () => {
    setSubmitError(null);
    if (validateStepOne()) {
      analyticsService.track('menza_demo_step1_complete', { business_name: restaurantName.trim() });
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);

    if (!validateStepOne()) {
      setStep(1);
      return;
    }
    if (!validateStepTwo()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await leadService.submitMenzaDemo({
        fullName: fullName.trim(),
        mobileNumber: mobileNumber.trim(),
        email: email.trim() ? email.trim() : null,
        restaurantName: restaurantName.trim(),
        city: city.trim(),
        businessType,
        outletCount,
        productInterests,
        additionalRequirements: additionalRequirements.trim() ? additionalRequirements.trim() : null,
        privacyConsent,
        website: websiteHoneypot
      });

      setSubmittedResult(response);
      analyticsService.track('menza_demo_submitted', {
        business_type: businessType,
        outlet_count: outletCount,
        is_duplicate: response.isDuplicate
      });
    } catch (err) {
      if (err instanceof ApiError) {
        setSubmitError(err.message);
      } else {
        setSubmitError('Unable to submit demo request right now. Please check your connection and try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Book a Free Menza Demo | QubeNexus"
        description="Request a personalized two-step Menza restaurant POS, QR ordering, KOT, and inventory demo from QubeNexus Technologies."
        canonicalPath="/products/menza/demo"
      />

      <MenzaSubNav />

      <section className="py-12 sm:py-16 bg-gradient-to-b from-[#070E1B] to-[#0A162C] min-h-[75vh] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#4FD1B5]">Live Product Walkthrough</span>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Book Your Free Menza Demo
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Complete this quick two-step form and receive an instant booking reference. Our product team tailors the walkthrough to your outlet count and service flow.
              </p>
            </div>

            <div className="qn-card p-6 space-y-4">
              <h2 className="font-heading font-bold text-base text-white">What We Cover in 25 Minutes</h2>
              <ul className="space-y-2.5 text-sm text-slate-200">
                {[
                  'Live POS billing, KOT dispatch & GST receipt flow',
                  'Guest Table QR menu & modifier experience',
                  'Table zone setup, staff PIN lock & role permissions',
                  'Inventory BOM setup & applicable commercial plan review'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <MenzaInstagramQrCard variant="compact" />

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" />
              <span>Your business details are stored securely and never shared with third parties.</span>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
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
                    {submittedResult.isDuplicate ? 'Demo Request Already Received' : 'Your Menza Demo Request Is Confirmed'}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto">
                    {submittedResult.message ||
                      'Thank you! Our Menza onboarding specialist has logged your restaurant details and will connect with you shortly.'}
                  </p>
                </div>

                <div className="bg-white/6 border border-white/12 rounded-xl p-4 text-left text-xs sm:text-sm text-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-400 block text-xs">Restaurant</span>
                    <span className="font-semibold text-white">{restaurantName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-xs">City &amp; Format</span>
                    <span className="font-semibold text-white">
                      {city} • {businessType} ({outletCount} outlet{outletCount === '1' ? '' : 's'})
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                  <Link to="/products/menza/features" className="qn-btn-primary text-sm py-3 px-6">
                    Explore Menza Modules
                  </Link>
                  <Link to="/" className="qn-btn-secondary text-sm py-3 px-6">
                    Back to Home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="qn-card p-6 sm:p-9 space-y-6">
                {/* Honeypot anti-spam */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="demo-website-field">Website</label>
                  <input
                    id="demo-website-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteHoneypot}
                    onChange={(e) => setWebsiteHoneypot(e.target.value)}
                  />
                </div>

                {/* Progress Stepper */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={step === 1 ? 'text-white' : 'text-[#4FD1B5]'}>
                      Step 1: Contact Information
                    </span>
                    <span className={step === 2 ? 'text-white' : 'text-slate-400'}>
                      Step 2: Restaurant Requirements
                    </span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#19A58A] transition-all duration-300"
                      style={{ width: step === 1 ? '50%' : '100%' }}
                    />
                  </div>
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

                {step === 1 ? (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="demo-fullname" className="block text-sm font-semibold text-white mb-1.5">
                        Full Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="demo-fullname"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Rohan Verma"
                        className={`qn-input ${errors.fullName ? 'is-invalid' : ''}`}
                      />
                      {errors.fullName && <p className="text-xs text-rose-400 mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="demo-mobile" className="block text-sm font-semibold text-white mb-1.5">
                        Mobile Number <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="demo-mobile"
                        type="tel"
                        required
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="+91 98765 43210"
                        className={`qn-input ${errors.mobileNumber ? 'is-invalid' : ''}`}
                      />
                      {errors.mobileNumber && <p className="text-xs text-rose-400 mt-1">{errors.mobileNumber}</p>}
                    </div>

                    <div>
                      <label htmlFor="demo-email" className="block text-sm font-semibold text-white mb-1.5">
                        Business Email <span className="text-xs font-normal text-slate-400">(Optional)</span>
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="owner@restaurant.in"
                        className={`qn-input ${errors.email ? 'is-invalid' : ''}`}
                      />
                      {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="demo-restaurant" className="block text-sm font-semibold text-white mb-1.5">
                        Restaurant Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="demo-restaurant"
                        type="text"
                        required
                        value={restaurantName}
                        onChange={(e) => setRestaurantName(e.target.value)}
                        placeholder="e.g., Spice Route Kitchen"
                        className={`qn-input ${errors.restaurantName ? 'is-invalid' : ''}`}
                      />
                      {errors.restaurantName && <p className="text-xs text-rose-400 mt-1">{errors.restaurantName}</p>}
                    </div>

                    <div className="pt-2">
                      <button type="button" onClick={handleNextStep} className="qn-btn-teal w-full py-3.5 text-sm">
                        <span>Continue to Restaurant Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="demo-city" className="block text-sm font-semibold text-white mb-1.5">
                        City <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="demo-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g., Bhopal, Pune, Bengaluru"
                        className={`qn-input ${errors.city ? 'is-invalid' : ''}`}
                      />
                      {errors.city && <p className="text-xs text-rose-400 mt-1">{errors.city}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="demo-business-type" className="block text-sm font-semibold text-white mb-1.5">
                          Business Type <span className="text-rose-400">*</span>
                        </label>
                        <select
                          id="demo-business-type"
                          value={businessType}
                          onChange={(e) => setBusinessType(e.target.value)}
                          className={`qn-input ${errors.businessType ? 'is-invalid' : ''}`}
                        >
                          {BUSINESS_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="demo-outlets" className="block text-sm font-semibold text-white mb-1.5">
                          Number of Outlets <span className="text-rose-400">*</span>
                        </label>
                        <select
                          id="demo-outlets"
                          value={outletCount}
                          onChange={(e) => setOutletCount(e.target.value)}
                          className={`qn-input ${errors.outletCount ? 'is-invalid' : ''}`}
                        >
                          {OUTLET_COUNTS.map((count) => (
                            <option key={count} value={count}>
                              {count} {count === '1' ? 'Outlet' : 'Outlets'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-white mb-2">
                        Product Interests <span className="text-xs font-normal text-slate-400">(Select all that apply)</span>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {PRODUCT_INTEREST_OPTIONS.map((option) => {
                          const selected = productInterests.includes(option);
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => toggleInterest(option)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#19A58A] text-white border-[#19A58A]'
                                  : 'bg-white/7 text-slate-300 border-white/15 hover:border-sky-400 hover:text-white'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="demo-notes" className="block text-sm font-semibold text-white mb-1.5">
                        Additional Requirements <span className="text-xs font-normal text-slate-400">(Optional)</span>
                      </label>
                      <textarea
                        id="demo-notes"
                        rows={3}
                        value={additionalRequirements}
                        onChange={(e) => setAdditionalRequirements(e.target.value)}
                        placeholder="Share your preferred demo timing, thermal printer hardware, or multi-outlet needs..."
                        className="qn-input"
                      />
                    </div>

                    <div>
                      <label className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={privacyConsent}
                          onChange={(e) => setPrivacyConsent(e.target.checked)}
                          className="mt-1 rounded border-white/25 text-[#19A58A] focus:ring-[#19A58A]"
                        />
                        <span>
                          I agree to the{' '}
                          <Link to="/privacy-policy" className="text-sky-300 underline hover:text-white">
                            Privacy Policy
                          </Link>{' '}
                          and consent to QubeNexus Technologies storing my inquiry to schedule a demo.{' '}
                          <span className="text-rose-400">*</span>
                        </span>
                      </label>
                      {errors.privacyConsent && <p className="text-xs text-rose-400 mt-1">{errors.privacyConsent}</p>}
                    </div>

                    <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        disabled={isSubmitting}
                        className="qn-btn-secondary sm:w-1/3 py-3.5 text-sm"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <button type="submit" disabled={isSubmitting} className="qn-btn-teal sm:w-2/3 py-3.5 text-sm">
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting Request...</span>
                          </>
                        ) : (
                          <>
                            <span>Book My Free Demo</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
