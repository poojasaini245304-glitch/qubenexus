import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Utensils } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { MenzaMockup } from '../../components/common/MenzaMockup';
import { Tilt3D } from '../../components/common/Tilt3D';
import { analyticsService } from '../../services/analyticsService';

export function ProductsPage() {
  return (
    <>
      <SeoHead
        title="Products — Menza Restaurant Management Platform | QubeNexus"
        description="Explore Menza, QubeNexus Technologies’ flagship Restaurant Management SaaS Platform for POS billing, QR ordering, KOT/KDS, and analytics."
        canonicalPath="/products"
      />

      <section className="qn-dark-hero qn-spatial-grid-dark text-white border-b border-white/10 py-16 sm:py-22 overflow-hidden">
        <div aria-hidden="true" className="qn-3d-floor" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#4FD1B5]">Software Products</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-2 max-w-3xl">
            Commercial SaaS &amp; Enterprise Platforms
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mt-4 max-w-2xl">
            Purpose-built software products engineered and maintained by QubeNexus Technologies.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#070E1B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Tilt3D maxTiltDeg={3}>
            <article className="qn-glass-dark rounded-[20px] p-7 sm:p-10 border border-[#19A58A]/45 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#19A58A]/20 text-[#4FD1B5] text-xs font-semibold border border-[#19A58A]/35">
                  <Utensils className="w-3.5 h-3.5" />
                  <span>Flagship SaaS Product</span>
                </div>
                <h2 className="font-heading text-3xl font-extrabold text-white">
                  Menza — Restaurant Management Platform
                </h2>
                <p className="text-slate-300 leading-relaxed">
                  Built for modern restaurants, cafes, cloud kitchens, and QSRs. Unifies Web &amp; Mobile POS billing, table QR ordering, Kitchen Display System (KDS), waiter service, staff duty &amp; PIN lock, smart inventory, and GST reports.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link to="/products/menza" className="qn-btn-teal text-sm py-3 px-6">
                    Explore Menza
                  </Link>
                  <Link
                    to="/products/menza/demo"
                    onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'products_page' })}
                    className="qn-btn-primary text-sm py-3 px-6"
                  >
                    Book Free Demo
                  </Link>
                  <Link to="/products/menza/pricing" className="qn-btn-secondary text-sm py-3 px-5">
                    View Pricing
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6">
                <MenzaMockup variant="pos-billing" enable3D={false} />
              </div>
            </article>
          </Tilt3D>

          <article className="qn-dark-hero rounded-[20px] p-7 sm:p-10 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-white/15 shadow-xl">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                <Layers className="w-4 h-4" />
                <span>Custom Engineering</span>
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                Need a Dedicated SaaS or Enterprise Platform?
              </h2>
              <p className="text-slate-300 leading-relaxed max-w-2xl">
                Beyond Menza, our engineering team partners with organizations to architect custom multi-tenant SaaS products, cloud-native APIs, and intelligent business workflows.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link to="/contact" className="qn-btn-primary text-sm py-3 px-6">
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/services" className="qn-btn-secondary text-sm py-3 px-6">
                Explore Engineering Services
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
