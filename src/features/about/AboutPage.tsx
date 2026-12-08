import arvindImg from '../../assets/images/arvind-kumar.jpg';
import ravindraImg from '../../assets/images/ravindra-kumar.jpg';
import ankurImg from '../../assets/images/ankur-pathak.jpg';
import { SeoHead } from '../../components/common/SeoHead';
import { env } from '../../config/env';

const DIRECTORS = [
  {
    name: 'Arvind Kumar',
    role: 'Director',
    image: arvindImg,
    bio: 'Accomplished marketing professional with extensive expertise in developing and executing impactful marketing strategies, brand positioning, and digital transformation across diverse industries.'
  },
  {
    name: 'Ravindra Kumar',
    role: 'Director',
    image: ravindraImg,
    bio: 'Seasoned Software Technical Consultant with over 11 years of software engineering experience, delivering scalable enterprise technology solutions for global clients.'
  },
  {
    name: 'Ankur Pathak',
    role: 'Director',
    image: ankurImg,
    bio: 'Experienced management leader specializing in organizational leadership, strategic planning, corporate governance, process optimization, and sustainable business operations.'
  }
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us — QubeNexus Technologies Pvt Ltd"
        description="Learn about QubeNexus Technologies Pvt Limited, our engineering-first leadership team, and our mission to build reliable enterprise software across India."
        canonicalPath="/about"
      />

      <section className="qn-hero-bg border-b border-white/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-300">About QubeNexus</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-2 max-w-3xl">
            Engineering Scalable Software &amp; Commercial SaaS Platforms
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mt-4 max-w-3xl leading-relaxed">
            Headquartered in Bhopal, Madhya Pradesh, QubeNexus Technologies Pvt Limited delivers custom software engineering, cloud-native systems, and commercial SaaS platforms built for real operational reliability across India.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#081326] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">Our Engineering Philosophy</h2>
            <p className="text-slate-300 leading-relaxed">
              We build software around clean domain architecture, measurable performance, and long-term maintainability. From high-throughput restaurant POS and kitchen display systems in Menza to custom enterprise platforms, our focus is reliable production engineering.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/6 border border-white/12">
                <div className="font-heading font-bold text-sm text-white">Clean Architecture</div>
                <p className="text-xs text-slate-300 mt-1">Modular separation of domain, application, and cloud infrastructure.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/6 border border-white/12">
                <div className="font-heading font-bold text-sm text-white">Security &amp; Compliance</div>
                <p className="text-xs text-slate-300 mt-1">Encrypted data paths, role-based authorization, and GST-ready reporting.</p>
              </div>
            </div>
          </div>

          <div className="qn-card p-7 space-y-4">
            <h3 className="font-heading font-bold text-lg text-white">Corporate Headquarters</h3>
            <p className="text-sm text-slate-300">{env.officeAddress}</p>
            <div className="space-y-2 text-sm text-slate-200 pt-2 border-t border-white/12">
              <div>
                <strong className="text-white">Email:</strong>{' '}
                <a href={`mailto:${env.contactEmail}`} className="text-sky-300 hover:underline">
                  {env.contactEmail}
                </a>
              </div>
              <div>
                <strong className="text-white">Phone:</strong>{' '}
                <a href={`tel:${env.contactPhone.replace(/\s+/g, '')}`} className="text-sky-300 hover:underline">
                  {env.contactPhone}
                </a>
              </div>
              <div>
                <strong className="text-white">Hours:</strong> Mon–Fri 10:00 AM – 7:00 PM IST &bull; Sat 10:00 AM – 4:00 PM IST
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#070E1B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-300">Leadership</span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white mt-2">Board of Directors</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DIRECTORS.map((d) => (
              <article key={d.name} className="qn-card overflow-hidden flex flex-col">
                <div className="aspect-[4/5] bg-[#0B172B] overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.name} — Director at QubeNexus Technologies`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-heading font-bold text-xl text-white">{d.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4FD1B5] mt-1 mb-3">{d.role}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{d.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
