import { SeoHead } from '../../components/common/SeoHead';
import { env } from '../../config/env';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | QubeNexus Technologies"
        description="Privacy Policy explaining how QubeNexus Technologies collects, uses, and protects enquiry and demo request information."
        canonicalPath="/privacy-policy"
      />

      <section className="py-14 sm:py-20 bg-[#070E1B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="qn-card p-8 sm:p-12 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-sky-300">Legal</span>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-1">Privacy Policy</h1>
              <p className="text-xs text-slate-400 mt-2">Effective Date: April 2026 • QubeNexus Technologies</p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-200 leading-relaxed">
              <p>
                QubeNexus Technologies (&quot;QubeNexus&quot;, &quot;we&quot;, &quot;our&quot;) respects your privacy. This policy outlines what information we collect through qubenexus.co.in, including general project enquiries and Menza demo requests, and how we protect it.
              </p>

              <h2 className="font-heading text-lg font-bold text-white pt-2">1. Information We Collect</h2>
              <p className="text-slate-300">
                When you submit our Contact Us or Menza Demo Request forms, we collect only the details you voluntarily provide: your name, mobile number, email address, organization or restaurant name, city, business format, and stated project or product requirements.
              </p>

              <h2 className="font-heading text-lg font-bold text-white pt-2">2. How We Use Information</h2>
              <p className="text-slate-300">
                We use submitted information strictly to respond to your enquiry, schedule live Menza product demonstrations, prepare technical proposals, and improve website reliability. We never sell or rent contact records to third parties.
              </p>

              <h2 className="font-heading text-lg font-bold text-white pt-2">3. Analytics &amp; Security</h2>
              <p className="text-slate-300">
                Where analytics is enabled via configuration, anonymized traffic events help measure page performance. Form submissions are protected by HTTPS transport, rate limiting, and server-side validation.
              </p>

              <h2 className="font-heading text-lg font-bold text-white pt-2">4. Data Requests &amp; Contact</h2>
              <p className="text-slate-300">
                To update or remove your submitted contact record, email us at{' '}
                <a href={`mailto:${env.contactEmail}`} className="text-sky-300 hover:underline">
                  {env.contactEmail}
                </a>{' '}
                or write to {env.officeAddress}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
