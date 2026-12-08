import { SeoHead } from '../../components/common/SeoHead';
import { env } from '../../config/env';

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | QubeNexus Technologies"
        description="Terms and Conditions governing use of the QubeNexus Technologies website and software inquiry channels."
        canonicalPath="/terms"
      />

      <section className="py-14 sm:py-20 bg-[#070E1B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="qn-card p-8 sm:p-12 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-sky-300">Legal</span>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-1">
                Terms &amp; Conditions
              </h1>
              <p className="text-xs text-slate-400 mt-2">Effective Date: April 2026 • QubeNexus Technologies</p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-200 leading-relaxed">
              <p>
                By accessing or using qubenexus.co.in, you agree to these Terms &amp; Conditions. Commercial use of Menza or custom enterprise software solutions is governed by applicable subscription agreements or Master Services Agreements.
              </p>

              <h2 className="font-heading text-lg font-bold text-white pt-2">1. Website Content &amp; Product Details</h2>
              <p className="text-slate-300">
                Product descriptions, feature overviews, and baseline pricing plans shown on this website are provided for informational evaluation. Final commercial terms, taxes (GST), wallet top-ups, and service-level commitments are confirmed at onboarding.
              </p>

              <h2 className="font-heading text-lg font-bold text-white pt-2">2. Intellectual Property</h2>
              <p className="text-slate-300">
                All QubeNexus Technologies and Menza trademarks, logos, interface designs, and source code remain the exclusive intellectual property of QubeNexus Technologies.
              </p>

              <h2 className="font-heading text-lg font-bold text-white pt-2">3. Acceptable Use</h2>
              <p className="text-slate-300">
                You agree not to submit automated spam, malicious payloads, or misleading enquiries through public contact or demo booking endpoints.
              </p>

              <h2 className="font-heading text-lg font-bold text-white pt-2">4. Contact</h2>
              <p className="text-slate-300">
                Questions regarding these terms may be sent to{' '}
                <a href={`mailto:${env.contactEmail}`} className="text-sky-300 hover:underline">
                  {env.contactEmail}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
