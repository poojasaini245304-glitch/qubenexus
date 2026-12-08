import { Link } from 'react-router-dom';
import { SeoHead } from '../../components/common/SeoHead';

export function InsightsPage() {
  return (
    <>
      <SeoHead
        title="Insights — Engineering & SaaS Perspectives | QubeNexus Technologies"
        description="Technical articles and architectural notes from QubeNexus Technologies on cloud-native SaaS, restaurant POS reliability, SignalR synchronization, and applied AI."
        canonicalPath="/insights"
      />

      <section className="qn-hero-bg border-b border-white/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-300">Engineering Insights</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-2 max-w-3xl">
            Architecture Notes &amp; Product Engineering
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mt-4 max-w-2xl">
            Practical engineering perspectives from building multi-tenant SaaS systems, real-time kitchen orchestration, and AI-enabled operations.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#070E1B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-7">
          <article className="qn-card p-7 flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4FD1B5]">SaaS Architecture</span>
            <h2 className="font-heading font-bold text-xl text-white mt-2 mb-3">
              Designing Real-Time Table &amp; Kitchen Sync with SignalR and Outbox Patterns
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed flex-1 mb-5">
              How Menza keeps POS counters, Waiter handhelds, and multi-station KDS screens synchronized with ticket versioning and reliable KOT outbox delivery.
            </p>
            <Link to="/products/menza/features" className="text-sm font-semibold text-sky-300 hover:text-white hover:underline">
              Explore Menza KDS &rarr;
            </Link>
          </article>

          <article className="qn-card p-7 flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-300">Applied AI</span>
            <h2 className="font-heading font-bold text-xl text-white mt-2 mb-3">
              Multimodal Invoice Scanning &amp; Recipe-Level Inventory Costing
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed flex-1 mb-5">
              Connecting vendor purchase invoices directly to raw ingredient stock ledgers and dish-level BOM depletion for accurate food cost visibility.
            </p>
            <Link to="/products/menza/features#smart-inventory" className="text-sm font-semibold text-sky-300 hover:text-white hover:underline">
              See Inventory Capabilities &rarr;
            </Link>
          </article>

          <article className="qn-card p-7 flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">Cloud &amp; Compliance</span>
            <h2 className="font-heading font-bold text-xl text-white mt-2 mb-3">
              Two-Tier Subscription Entitlements &amp; GST Bifurcation in Multi-Tenant SaaS
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed flex-1 mb-5">
              Separating application channel licensing from feature-level controls while automating CGST/SGST bifurcation across wallet recharges and subscriptions.
            </p>
            <Link to="/contact" className="text-sm font-semibold text-sky-300 hover:text-white hover:underline">
              Talk to Our Architects &rarr;
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
