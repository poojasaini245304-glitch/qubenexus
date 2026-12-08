import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Blocks,
  Building2,
  CheckCircle2,
  Cloud,
  CloudCog,
  Code2,
  Compass,
  Factory,
  Handshake,
  Layers3,
  Network,
  ShoppingBag,
  Sparkles,
  Target,
  Utensils,
  UtensilsCrossed,
  Workflow
} from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { HeroSpatialScene } from '../../components/common/HeroSpatialScene';
import { MenzaMockup } from '../../components/common/MenzaMockup';
import { Qube3D } from '../../components/common/Qube3D';
import { Reveal3D } from '../../components/common/Reveal3D';
import { Tilt3D } from '../../components/common/Tilt3D';
import { env } from '../../config/env';
import { analyticsService } from '../../services/analyticsService';

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'QubeNexus Technologies Pvt Limited',
  url: env.siteUrl,
  email: env.contactEmail,
  telephone: env.contactPhone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plot no 31, Sage Suncity Phase 2, Near Sahara Bypass',
    addressLocality: 'Bhopal',
    postalCode: '462033',
    addressCountry: 'IN'
  },
  areaServed: 'IN'
};

const CAPABILITIES = [
  {
    icon: Code2,
    gradient: 'from-[#4BA0F2] to-[#2563EB]',
    glowBorder: 'hover:border-sky-400/50',
    topBar: 'from-[#3989DA] to-[#60A5FA]',
    linkColor: 'text-sky-300 hover:text-white',
    title: 'Custom Software Development',
    desc: 'Robust web, mobile, and API-driven enterprise applications engineered for maintainability and scale.',
    to: '/services#custom-software'
  },
  {
    icon: CloudCog,
    gradient: 'from-[#A78BFA] to-[#6D28D9]',
    glowBorder: 'hover:border-violet-400/50',
    topBar: 'from-[#8B5CF6] to-[#C084FC]',
    linkColor: 'text-violet-300 hover:text-white',
    title: 'Cloud & DevOps Engineering',
    desc: 'Cloud infrastructure, container orchestration, CI/CD pipelines, and resilient microservices.',
    to: '/services#cloud'
  },
  {
    icon: Sparkles,
    gradient: 'from-[#F472B6] to-[#DB2777]',
    glowBorder: 'hover:border-pink-400/50',
    topBar: 'from-[#EC4899] to-[#F472B6]',
    linkColor: 'text-pink-300 hover:text-white',
    title: 'AI & Intelligent Automation',
    desc: 'Practical AI workflows including document extraction, voice ordering pipelines, and predictive analytics.',
    to: '/services#ai'
  },
  {
    icon: Blocks,
    gradient: 'from-[#22C2A4] to-[#0D9488]',
    glowBorder: 'hover:border-emerald-400/50',
    topBar: 'from-[#19A58A] to-[#4FD1B5]',
    linkColor: 'text-[#4FD1B5] hover:text-white',
    title: 'SaaS Product Development',
    desc: 'Multi-tenant SaaS architecture, subscription licensing, payment gateway integration, and telemetry.',
    to: '/services#saas'
  }
];

const MENZA_MODULES = [
  { label: 'POS & Billing', dot: 'bg-sky-400' },
  { label: 'QR Ordering', dot: 'bg-pink-400' },
  { label: 'KOT & Kitchen Management', dot: 'bg-amber-400' },
  { label: 'Table Management', dot: 'bg-violet-400' },
  { label: 'Staff Management', dot: 'bg-cyan-400' },
  { label: 'Reports & Analytics', dot: 'bg-emerald-400' }
];

const INDUSTRIES = [
  {
    to: '/industries#hospitality',
    icon: UtensilsCrossed,
    badgeBg: 'bg-gradient-to-br from-[#22C2A4] to-[#0D9488] text-white',
    glowHover: 'hover:border-emerald-400/45',
    title: 'Restaurant & Hospitality',
    desc: 'POS billing, QR dining, KDS routing, and outlet operations powered by Menza.'
  },
  {
    to: '/industries#manufacturing',
    icon: Factory,
    badgeBg: 'bg-gradient-to-br from-[#4BA0F2] to-[#2563EB] text-white',
    glowHover: 'hover:border-sky-400/45',
    title: 'Manufacturing',
    desc: 'Inventory telemetry, supplier tracking, and production workflow automation.'
  },
  {
    to: '/industries#enterprise',
    icon: Building2,
    badgeBg: 'bg-gradient-to-br from-[#A78BFA] to-[#6D28D9] text-white',
    glowHover: 'hover:border-violet-400/45',
    title: 'Enterprise',
    desc: 'Multi-branch portals, role-based access control, and cloud modernization.'
  },
  {
    to: '/industries#ecommerce',
    icon: ShoppingBag,
    badgeBg: 'bg-gradient-to-br from-[#F472B6] to-[#E11D48] text-white',
    glowHover: 'hover:border-pink-400/45',
    title: 'E-commerce',
    desc: 'Digital storefronts, payment gateway orchestration, and order fulfillment APIs.'
  },
  {
    to: '/industries#operations',
    icon: Workflow,
    badgeBg: 'bg-gradient-to-br from-[#FBBF24] to-[#D97706] text-white',
    glowHover: 'hover:border-amber-400/45',
    title: 'Business Operations',
    desc: 'Real-time reporting dashboards, billing compliance, and process automation.',
    wideOnSm: true
  }
];

const WHY_PILLARS = [
  {
    icon: Compass,
    iconBox: 'bg-sky-500/20 text-sky-300 border-sky-400/30',
    title: 'Engineering-First Approach',
    desc: 'Clean domain separation, strong typing, automated testing, and maintainable codebases.'
  },
  {
    icon: Network,
    iconBox: 'bg-violet-500/20 text-violet-300 border-violet-400/30',
    title: 'Scalable Architecture',
    desc: 'Multi-tenant systems backed by caching, asynchronous queues, and indexed relational schemas.'
  },
  {
    icon: Cloud,
    iconBox: 'bg-emerald-500/20 text-[#4FD1B5] border-emerald-400/30',
    title: 'Cloud-Native Solutions',
    desc: 'Designed for resilient cloud services, managed databases, real-time sync, and observability.'
  },
  {
    icon: Target,
    iconBox: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    title: 'Business-Focused Technology',
    desc: 'Every feature maps to operational efficiency, GST compliance, or faster customer turnaround.'
  },
  {
    icon: Layers3,
    iconBox: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30',
    title: 'Product Engineering Experience',
    desc: 'Proven experience running live multi-app SaaS ecosystems across web, mobile, and POS.'
  },
  {
    icon: Handshake,
    iconBox: 'bg-rose-500/20 text-rose-300 border-rose-400/30',
    title: 'Long-Term Technology Partnership',
    desc: 'Dedicated post-launch support, continuous iteration, and transparent technical governance.'
  }
];

export function HomePage() {
  return (
    <>
      <SeoHead
        title="QubeNexus Technologies — Enterprise Software Engineering & Menza SaaS Platform"
        description="We design and build scalable software products, intelligent business platforms and cloud-native solutions that solve real-world business challenges."
        canonicalPath="/"
        schema={ORG_SCHEMA}
      />

      {/* Section 1: Spatial Multi-Hue 3D Aurora Hero */}
      <section className="qn-dark-hero qn-spatial-grid-dark text-white overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="qn-3d-floor" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="relative z-20 lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#3989DA]/25 via-[#8B5CF6]/25 to-[#19A58A]/25 border border-white/20 backdrop-blur-md text-xs font-semibold text-white">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#4FD1B5] to-[#60A5FA] shadow-[0_0_12px_#4FD1B5]" />
                <span>Enterprise Software &amp; SaaS Product Engineering</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white leading-[1.08]">
                Engineering Digital Solutions.{' '}
                <span className="bg-gradient-to-r from-[#60A5FA] via-[#C084FC] to-[#4FD1B5] bg-clip-text text-transparent">
                  Enabling Business Growth.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                We design and build scalable software products, intelligent business platforms and cloud-native solutions that solve real-world business challenges.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Link to="/products" className="qn-btn-teal text-sm sm:text-base py-3.5 px-6">
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/25 bg-white/10 hover:bg-white/18 backdrop-blur-md text-white font-semibold text-sm sm:text-base py-3.5 px-6 transition-all"
                >
                  <span>Discuss Your Project</span>
                </Link>
              </div>

              <div className="pt-4 grid grid-cols-3 gap-3 max-w-lg text-xs">
                <div className="rounded-xl bg-emerald-500/12 border border-emerald-400/25 px-3.5 py-2.5 backdrop-blur-sm">
                  <div className="text-emerald-200 text-[10px] uppercase tracking-wider">Flagship SaaS</div>
                  <div className="font-heading font-bold text-white mt-0.5">Menza POS</div>
                </div>
                <div className="rounded-xl bg-violet-500/12 border border-violet-400/25 px-3.5 py-2.5 backdrop-blur-sm">
                  <div className="text-violet-200 text-[10px] uppercase tracking-wider">Engineering</div>
                  <div className="font-heading font-bold text-white mt-0.5">Custom SaaS</div>
                </div>
                <div className="rounded-xl bg-amber-500/12 border border-amber-400/25 px-3.5 py-2.5 backdrop-blur-sm">
                  <div className="text-amber-200 text-[10px] uppercase tracking-wider">Delivery</div>
                  <div className="font-heading font-bold text-amber-200 mt-0.5">Pan-India</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroSpatialScene />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Technology Capabilities — Deep Obsidian Glass */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-[#070F1E] via-[#0B172D] to-[#081326] text-white relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-10 w-96 h-96 rounded-full bg-[#7C3AED]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 w-96 h-96 rounded-full bg-[#19A58A]/18 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-gradient-to-r from-[#3989DA]/25 to-[#8B5CF6]/25 border border-white/15 text-xs font-bold uppercase tracking-widest text-sky-300">
              What We Do
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-3">
              Enterprise Technology Capabilities
            </h2>
            <p className="text-slate-300 mt-3">
              Full-lifecycle software engineering built around reliability, clean architecture, and measurable business outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal3D key={cap.title} delayMs={idx * 90} className="h-full">
                  <Tilt3D maxTiltDeg={6} className="h-full">
                    <article className={`qn-dark-card qn-sheen p-6 h-full flex flex-col overflow-hidden ${cap.glowBorder}`}>
                      <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cap.topBar}`} />
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cap.gradient} text-white flex items-center justify-center mb-5 qn-icon-3d`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading font-bold text-lg text-white mb-2">{cap.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed flex-1 mb-5">{cap.desc}</p>
                      <Link
                        to={cap.to}
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${cap.linkColor}`}
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </article>
                  </Tilt3D>
                </Reveal3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Flagship Menza Showcase — Rich Sapphire & Emerald Aurora */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-[#061520] via-[#0B1D35] to-[#081224] text-white border-b border-white/10 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-1/4 w-96 h-96 rounded-full bg-[#19A58A]/22 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-[#3989DA]/20 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#19A58A]/20 border border-[#19A58A]/40 text-xs font-bold uppercase tracking-widest text-[#4FD1B5]">
              Flagship Product
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-3">
              Menza — Restaurant Management Platform
            </h2>
            <p className="text-slate-300 mt-3">
              Commercially deployed SaaS platform engineered and operated by QubeNexus Technologies.
            </p>
          </div>

          <Reveal3D>
            <Tilt3D maxTiltDeg={3}>
              <article className="qn-glass-dark rounded-[22px] p-7 sm:p-10 border border-[#19A58A]/35 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center overflow-hidden relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#19A58A] via-[#3989DA] to-[#8B5CF6]"
                />
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3.5">
                        <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#22C2A4] via-[#19A58A] to-[#0D9488] text-white flex items-center justify-center qn-icon-3d">
                          <Utensils className="w-6 h-6" />
                        </span>
                        <div>
                          <h3 className="font-heading font-extrabold text-2xl text-white">Menza</h3>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#4FD1B5]">
                            Restaurant Management Platform
                          </p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-[#19A58A]/30 to-[#3989DA]/30 text-white border border-white/20">
                        Flagship SaaS
                      </span>
                    </div>

                    <p className="text-slate-300 text-base leading-relaxed mb-6">
                      One unified platform to manage restaurant counter billing, table QR ordering, kitchen order tickets (KOT), floor operations, staff shifts, and business performance analytics.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-sm">
                      {MENZA_MODULES.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center gap-2.5 text-slate-100 font-medium bg-white/7 px-3.5 py-2.5 rounded-xl border border-white/12"
                        >
                          <span className={`w-2 h-2 rounded-full ${item.dot} shrink-0`} />
                          <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/12">
                    <Link to="/products/menza" className="qn-btn-teal text-sm py-3 px-6">
                      <span>Explore Menza</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/products/menza/demo"
                      onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'home_featured' })}
                      className="qn-btn-primary text-sm py-3 px-6"
                    >
                      <span>Book a Free Demo</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <MenzaMockup variant="pos-billing" enable3D={false} />
                </div>
              </article>
            </Tilt3D>
          </Reveal3D>
        </div>
      </section>

      {/* Section 4: Industries — Deep Midnight Indigo */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-[#081223] to-[#0A1830] text-white border-b border-white/10 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-72 rounded-full bg-[#3989DA]/12 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-xs font-bold uppercase tracking-widest text-violet-300">
                Sectors We Serve
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-3">
                Industries Built on Our Platforms
              </h2>
            </div>
            <Link to="/industries" className="text-sm font-semibold text-sky-300 hover:text-white inline-flex items-center gap-1.5 transition-colors">
              <span>View Industry Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {INDUSTRIES.map((sector, idx) => {
              const Icon = sector.icon;
              return (
                <Reveal3D
                  key={sector.title}
                  delayMs={idx * 80}
                  className={`h-full ${sector.wideOnSm ? 'sm:col-span-2 lg:col-span-1' : ''}`}
                >
                  <Tilt3D maxTiltDeg={5} className="h-full">
                    <Link to={sector.to} className={`qn-dark-card p-6 block h-full ${sector.glowHover}`}>
                      <span className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 qn-icon-3d ${sector.badgeBg}`}>
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="font-heading font-bold text-base text-white mb-1.5">{sector.title}</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">{sector.desc}</p>
                    </Link>
                  </Tilt3D>
                </Reveal3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Why QubeNexus — Deep Carbon Sapphire */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-[#060E1C] to-[#081326] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-xs font-bold uppercase tracking-widest text-sky-300">
              Why QubeNexus
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-3">
              Built with Engineering Discipline
            </h2>
            <p className="text-slate-300 mt-3">
              We treat every client platform and internal SaaS product with the same architectural rigor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal3D key={pillar.title} delayMs={idx * 70}>
                  <div className="qn-dark-card p-6 h-full">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${pillar.iconBox}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-base text-white mb-1.5">{pillar.title}</h3>
                    <p className="text-sm text-slate-300">{pillar.desc}</p>
                  </div>
                </Reveal3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Spatial Multi-Hue Contact CTA */}
      <section className="py-16 sm:py-24 qn-dark-hero qn-spatial-grid-dark text-white overflow-hidden relative">
        <div aria-hidden="true" className="qn-3d-floor" />
        <div className="hidden md:block absolute top-10 left-12 opacity-90">
          <Qube3D size={48} accent="violet" />
        </div>
        <div className="hidden md:block absolute bottom-10 right-14 opacity-90">
          <Qube3D size={44} accent="amber" />
        </div>
        <div className="hidden lg:block absolute top-12 right-24 opacity-80">
          <Qube3D size={34} accent="teal" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold">
            Have a Business Challenge?{' '}
            <span className="bg-gradient-to-r from-[#60A5FA] via-[#C084FC] to-[#4FD1B5] bg-clip-text text-transparent">
              Let&apos;s Build the Solution.
            </span>
          </h2>
          <p className="text-slate-200/90 text-base sm:text-lg max-w-2xl mx-auto">
            Partner with QubeNexus Technologies for custom software engineering, cloud modernization, or a live walkthrough of Menza for your restaurant.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link to="/contact" className="qn-btn-primary text-sm sm:text-base py-3.5 px-7">
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/products/menza/demo"
              onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'home_bottom_cta' })}
              className="qn-btn-teal text-sm sm:text-base py-3.5 px-7"
            >
              <span>Book Menza Demo</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
