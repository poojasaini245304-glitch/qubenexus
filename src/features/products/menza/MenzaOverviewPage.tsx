import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChefHat,
  ChevronDown,
  LayoutGrid,
  MonitorSmartphone,
  Package,
  QrCode,
  ShieldCheck,
  Users
} from 'lucide-react';
import { SeoHead } from '../../../components/common/SeoHead';
import { MenzaMockup } from '../../../components/common/MenzaMockup';
import { MenzaInstagramQrCard } from '../../../components/common/MenzaInstagramQrCard';
import { Qube3D } from '../../../components/common/Qube3D';
import { Reveal3D } from '../../../components/common/Reveal3D';
import { Tilt3D } from '../../../components/common/Tilt3D';
import { MenzaSubNav } from './MenzaSubNav';
import { env } from '../../../config/env';
import { analyticsService } from '../../../services/analyticsService';

type GalleryTab = 'pos-billing' | 'qr-ordering' | 'kds-kitchen' | 'table-floor' | 'reports-analytics';

const GALLERY_TABS: Array<{ id: GalleryTab; label: string; caption: string }> = [
  {
    id: 'pos-billing',
    label: 'POS & Billing',
    caption: 'Fast dine-in, takeaway, and counter billing with CGST/SGST calculation and split payments.'
  },
  {
    id: 'qr-ordering',
    label: 'QR Ordering',
    caption: 'Contactless digital menu (MenzaOrderApp) allowing guests to browse and place orders directly from tables.'
  },
  {
    id: 'kds-kitchen',
    label: 'KOT & Kitchen',
    caption: 'Real-time Kitchen Order Tickets and prep status synchronization between dining floor and kitchen.'
  },
  {
    id: 'table-floor',
    label: 'Table & Floor',
    caption: 'Live occupancy status across floor zones—available, occupied, awaiting bill, or dirty/cleaning.'
  },
  {
    id: 'reports-analytics',
    label: 'Reports & Analytics',
    caption: 'GST-ready sales summaries, shift reconciliations, item-wise revenue, and outlet performance.'
  }
];

const VERIFIED_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: 'What is Menza?',
    answer:
      'Menza is QubeNexus Technologies’ SaaS Restaurant Management Platform uniting POS billing, table QR ordering, kitchen order ticket (KOT/KDS) routing, table & floor management, staff shift & PIN access control, GST reports, and smart inventory in one cloud platform.'
  },
  {
    question: 'Which restaurant types can use Menza?',
    answer:
      'Menza supports dine-in restaurants, cafes, cloud kitchens, quick-service restaurants (QSR / fast food), hotel dining outlets, and multi-outlet food businesses.'
  },
  {
    question: 'Does Menza support QR ordering?',
    answer:
      'Yes. Menza generates table-specific QR codes connected to MenzaOrderApp so guests can browse categories, check item availability, select modifiers/add-ons, and send orders directly to your POS and kitchen queue.'
  },
  {
    question: 'Can restaurants manage tables?',
    answer:
      'Yes. Operators can configure custom floor zones and table capacities, monitor real-time table states (Available, Occupied, Reserved, Billed), assign captains or waiters via MenzaServe, and split or merge table orders.'
  },
  {
    question: 'How does restaurant billing work?',
    answer:
      'Staff can create dine-in, takeaway, or counter orders from the Web POS or Menza POS Terminal App, generate KOT tickets, apply taxes (CGST/SGST) or flat/percentage discounts, accept UPI/card/cash/split payments, and issue printed or digital bills.'
  },
  {
    question: 'How can I request a demo?',
    answer:
      'Use the interactive two-step demo request form at /products/menza/demo. You will receive an immediate reference number, and our product team schedules a live walkthrough tailored to your restaurant workflow.'
  },
  {
    question: 'What are the subscription plans?',
    answer:
      'Menza offers transparent commercial tiers starting with a Free Trial, followed by KDS, billing, and smart inventory subscription plans tailored to single and multi-outlet restaurants. Visit the Pricing page for live plan comparisons and commercial confirmation details.'
  }
];

export function MenzaOverviewPage() {
  const [activeGallery, setActiveGallery] = useState<GalleryTab>('pos-billing');
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const selectedTab = GALLERY_TABS.find((t) => t.id === activeGallery) ?? GALLERY_TABS[0];

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Menza Restaurant Management Platform',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android',
    url: `${env.siteUrl}/products/menza`,
    provider: {
      '@type': 'Organization',
      name: 'QubeNexus Technologies',
      url: env.siteUrl
    },
    description:
      'One platform to manage restaurant billing, QR ordering, kitchen operations, tables, staff, inventory, and business performance.'
  };

  return (
    <>
      <SeoHead
        title="Menza — Smart Restaurant Management Platform | QubeNexus"
        description="Run your restaurant smarter with Menza: unified POS & billing, QR ordering, KOT & kitchen display, table management, staff controls, GST reports, and smart inventory."
        canonicalPath="/products/menza"
        schema={softwareSchema}
      />

      <MenzaSubNav />

      {/* Spatial 3D Menza Hero */}
      <section className="qn-dark-hero qn-spatial-grid-dark text-white overflow-hidden border-b border-slate-800 py-14 sm:py-22">
        <div aria-hidden="true" className="qn-3d-floor" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#19A58A]/20 border border-[#19A58A]/35 text-xs font-semibold text-[#4FD1B5]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Flagship SaaS by QubeNexus Technologies</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white leading-[1.1] tracking-tight">
              Run Your Restaurant.{' '}
              <span className="bg-gradient-to-r from-[#4FD1B5] to-[#60A5FA] bg-clip-text text-transparent">
                Smarter with Menza.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              One platform to manage restaurant billing, QR ordering, kitchen operations, tables, staff and business performance.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Link
                to="/products/menza/demo"
                onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'menza_hero' })}
                className="qn-btn-teal text-sm sm:text-base py-3.5 px-6"
              >
                <span>Book a Free Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products/menza/features"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/25 bg-white/8 hover:bg-white/15 backdrop-blur-md text-white font-semibold text-sm sm:text-base py-3.5 px-6 transition-all"
              >
                Explore Features
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                <span>Web &amp; Mobile POS</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                <span>Table QR Ordering</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                <span>GST-Ready Reports</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 right-6 w-60 h-60 rounded-full bg-[#19A58A]/30 blur-3xl qn-orbit-pulse"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-x-6 top-6 bottom-6 qn-orbital-ring"
            />
            <div className="hidden sm:block absolute -top-6 -right-3 z-20 opacity-90">
              <Qube3D size={46} accent="teal" />
            </div>
            <MenzaMockup variant="pos-billing" idleAnimation />
          </div>
        </div>
      </section>

      {/* Core Feature Pillars — Deep Sapphire Canvas */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#070E1B] to-[#0A162B] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#4FD1B5]">Complete Operations Suite</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Built for Speed on the Floor and Control at the Counter
              </h2>
            </div>
            <Link
              to="/products/menza/features"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-white transition-colors"
            >
              <span>Deep-dive all 8 modules</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#3989DA] to-[#2B75C2] text-white flex items-center justify-center qn-icon-3d">
                <MonitorSmartphone className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">Menza POS &amp; GST Billing</h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Handle busy rush hours effortlessly across dine-in, takeaway, and counter orders with instant item modifiers, CGST/SGST tax breakdowns, discounts, and multi-mode settlement.
              </p>
              <ul className="space-y-2 text-sm text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                  <span>Works across Web POS and Menza POS Terminal App</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                  <span>Cash, Card, UPI, and split payment tender tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                  <span>Reprint bills, audit voids, and reconcile daily cash drawers</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <MenzaMockup variant="pos-billing" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-4">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <MenzaMockup variant="qr-ordering" />
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1FB699] to-[#13856F] text-white flex items-center justify-center qn-icon-3d">
                <QrCode className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">Self-Service Table QR Ordering</h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Eliminate wait times and order-taking bottlenecks. Guests scan your table QR code to open MenzaOrderApp in their mobile browser—no app download required.
              </p>
              <ul className="space-y-2 text-sm text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                  <span>Live menu stock sync hides out-of-stock dishes automatically</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                  <span>Customizations, add-ons, spice notes, and allergen tags</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                  <span>Direct routing to cashier approval or kitchen KOT queue</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-4">
            <div className="lg:col-span-5 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#5B21B6] text-white flex items-center justify-center qn-icon-3d">
                <ChefHat className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">KOT &amp; Kitchen Operations</h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Keep cooks, captains, and cashiers synchronized with crisp Kitchen Order Tickets and live prep timers that reduce missed items and speed up table turns.
              </p>
              <ul className="space-y-2 text-sm text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                  <span>Route items automatically by kitchen station</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                  <span>Real-time Pending, Preparing, and Ready status transitions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                  <span>Instant alerts to waiter devices (MenzaServe / CaptainMenza)</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <MenzaMockup variant="kds-kitchen" />
            </div>
          </div>

          {/* Remaining Capabilities 3D Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
            {[
              {
                icon: LayoutGrid,
                title: 'Table & Floor Control',
                desc: 'Multi-zone floor layouts with live status indicators, table transfers, merge, and split checks.'
              },
              {
                icon: Users,
                title: 'Staff & PIN Access',
                desc: 'Role-based permissions, shift sign-in, quick POS terminal PIN locks, and waiter assignment.'
              },
              {
                icon: BarChart3,
                title: 'Reports & GST Analytics',
                desc: 'Daily settlement summaries, category margin breakdowns, tax reports, and outlet KPIs.'
              },
              {
                icon: Package,
                title: 'Smart Inventory & BOM',
                desc: 'Recipe-level stock deduction, low-stock alerts, purchase orders, and AI supplier invoice scanning.'
              }
            ].map((mod, idx) => {
              const Icon = mod.icon;
              return (
                <Reveal3D key={mod.title} delayMs={idx * 80}>
                  <Tilt3D maxTiltDeg={5}>
                    <div className="qn-card qn-card-interactive p-6 space-y-3 h-full">
                      <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 text-[#4FD1B5] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-heading text-base font-bold text-white">{mod.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{mod.desc}</p>
                    </div>
                  </Tilt3D>
                </Reveal3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 3D Screenshot Gallery */}
      <section className="py-16 sm:py-20 bg-[#081326] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-300">Interface Preview</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
              Designed for Clarity Across Screens
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Switch between core Menza workspaces across desktop POS, kitchen displays, and guest mobile ordering.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {GALLERY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveGallery(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeGallery === tab.id
                    ? 'bg-gradient-to-r from-[#19A58A] to-[#3989DA] text-white shadow-md -translate-y-0.5'
                    : 'bg-white/8 text-slate-300 border border-white/15 hover:text-white hover:bg-white/15'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto qn-dark-hero qn-spatial-grid-dark rounded-2xl p-6 sm:p-10 shadow-2xl border border-white/15 space-y-5 relative overflow-hidden">
            <div aria-hidden="true" className="qn-3d-floor" />
            <div className="relative z-10">
              <MenzaMockup variant={activeGallery} idleAnimation />
            </div>
            <p className="relative z-10 text-center text-sm text-slate-300">{selectedTab.caption}</p>
          </div>
        </div>
      </section>

      {/* Pricing Summary Teaser */}
      <section className="py-16 bg-[#070E1B] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="qn-glass-dark rounded-[20px] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#4FD1B5]">Subscription Plans</span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                Start with a Free Trial. Scale When You Grow.
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Synchronized live subscription tiers for POS billing, Kitchen Display (KDS), and Smart Inventory—with no hidden hardware lock-in.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link to="/products/menza/pricing" className="qn-btn-primary text-sm py-3 px-6">
                Compare Plans &amp; Pricing
              </Link>
              <Link
                to="/products/menza/demo"
                onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'menza_pricing_teaser' })}
                className="qn-btn-teal text-sm py-3 px-6"
              >
                Request Custom Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Verified FAQ Section */}
      <section className="py-16 sm:py-20 bg-[#081326] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-300">Frequently Asked Questions</span>
            <h2 className="font-heading text-3xl font-extrabold text-white">Everything About Menza</h2>
          </div>

          <div className="space-y-3">
            {VERIFIED_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="qn-card overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-heading font-bold text-white text-sm sm:text-base cursor-pointer hover:bg-white/6"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-300 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-sm text-slate-300 leading-relaxed border-t border-white/12">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Follow Menza on Instagram QR */}
      <section className="py-12 sm:py-16 bg-[#070E1B] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal3D>
            <MenzaInstagramQrCard variant="card" />
          </Reveal3D>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 bg-[#070E1B] border-t border-white/10 mb-14 lg:mb-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="qn-dark-hero qn-spatial-grid-dark rounded-2xl p-8 sm:p-14 text-center text-white space-y-6 shadow-2xl border border-white/15 overflow-hidden">
            <div aria-hidden="true" className="qn-3d-floor" />
            <div className="relative z-10 space-y-6">
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold">
                Ready to Simplify Your Restaurant Operations?
              </h2>
              <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
                Schedule a personalized live walkthrough of Menza tailored to your menu, seating layout, and outlet count.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3.5">
                <Link
                  to="/products/menza/demo"
                  onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'menza_final_cta' })}
                  className="qn-btn-teal py-3.5 px-7 text-sm sm:text-base"
                >
                  <span>Book Your Free Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products/menza/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 hover:bg-white/18 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors"
                >
                  See Subscription Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0A1529]/95 backdrop-blur-md border-t border-white/15 px-4 py-3 qn-sticky-mobile-bar flex items-center justify-between gap-3">
        <div>
          <p className="font-heading font-bold text-xs text-white">Menza Restaurant SaaS</p>
          <p className="text-[11px] text-slate-300">Free trial available</p>
        </div>
        <Link
          to="/products/menza/demo"
          onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'menza_sticky_mobile' })}
          className="qn-btn-teal text-xs py-2.5 px-4 shrink-0"
        >
          Book Free Demo
        </Link>
      </div>
    </>
  );
}
