import { Link } from 'react-router-dom';
import { Building2, Factory, ShoppingBag, Workflow } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';

export function IndustriesPage() {
  return (
    <>
      <SeoHead
        title="Industries — Software Solutions Across Sectors | QubeNexus"
        description="QubeNexus Technologies builds digital solutions for Restaurant & Hospitality, Manufacturing, Enterprise, E-commerce, and Business Operations."
        canonicalPath="/industries"
      />

      <section className="qn-hero-bg border-b border-white/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-300">Industries</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-2 max-w-3xl">
            Domain-Focused Platforms Built for Real Operations
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mt-4 max-w-2xl">
            We translate complex industry workflows into dependable, easy-to-adopt digital systems.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#070E1B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <article id="hospitality" className="qn-card p-8 md:col-span-2 border-2 border-[#19A58A]/45 flex flex-col lg:flex-row justify-between gap-6 items-start lg:items-center">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4FD1B5]">Primary Vertical</span>
              <h2 className="font-heading text-2xl font-extrabold text-white">Restaurant &amp; Hospitality</h2>
              <p className="text-slate-300 leading-relaxed">
                Powered by Menza — unifying front-desk POS billing, table QR ordering, kitchen display routing, waiter apps, table reservations, and GST sales analytics for restaurants, cafes, QSRs, and hotels.
              </p>
            </div>
            <Link to="/products/menza" className="qn-btn-teal shrink-0">Explore Menza</Link>
          </article>

          <article id="manufacturing" className="qn-card p-8 space-y-3">
            <Factory className="w-7 h-7 text-sky-300" />
            <h2 className="font-heading text-xl font-bold text-white">Manufacturing</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Raw material inventory ledgers, bill-of-materials tracking, automated invoice ingestion, and plant operational dashboards.
            </p>
          </article>

          <article id="enterprise" className="qn-card p-8 space-y-3">
            <Building2 className="w-7 h-7 text-violet-300" />
            <h2 className="font-heading text-xl font-bold text-white">Enterprise</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Multi-branch administration, audit logging, Microsoft Azure cloud migration, and secure API integration across internal systems.
            </p>
          </article>

          <article id="ecommerce" className="qn-card p-8 space-y-3">
            <ShoppingBag className="w-7 h-7 text-pink-300" />
            <h2 className="font-heading text-xl font-bold text-white">E-commerce</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              High-speed ordering storefronts, real-time order status tracking, Razorpay/Cashfree payment orchestration, and automated alerts.
            </p>
          </article>

          <article id="operations" className="qn-card p-8 space-y-3">
            <Workflow className="w-7 h-7 text-[#4FD1B5]" />
            <h2 className="font-heading text-xl font-bold text-white">Business Operations</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Commission ledgers, partner onboarding workflows, shift management, and real-time operational reporting.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
