import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChefHat,
  ClipboardList,
  LayoutGrid,
  MonitorSmartphone,
  Package,
  QrCode,
  Users
} from 'lucide-react';
import { SeoHead } from '../../../components/common/SeoHead';
import { MenzaMockup } from '../../../components/common/MenzaMockup';
import { MenzaSubNav } from './MenzaSubNav';
import { analyticsService } from '../../../services/analyticsService';

interface FeatureModule {
  id: string;
  title: string;
  badge: string;
  icon: typeof MonitorSmartphone;
  summary: string;
  benefits: string[];
  mockup?: 'pos-billing' | 'qr-ordering' | 'kds-kitchen' | 'table-floor' | 'reports-analytics';
}

const FEATURE_MODULES: FeatureModule[] = [
  {
    id: 'pos-billing',
    title: 'Menza POS & Billing',
    badge: 'Front Desk & Counter',
    icon: MonitorSmartphone,
    summary:
      'Fast web and Android terminal billing built for peak service hours—supporting dine-in, takeaway, counter pickup, split tender settlements, and automated GST calculation.',
    benefits: [
      'Works on desktop Web POS and Menza POS Terminal App',
      'CGST/SGST calculation, item modifiers, and controlled discounts',
      'Instant thermal receipt printing and digital bill sharing',
      'Complete bill audit trail, voids, and payment reconciliations'
    ],
    mockup: 'pos-billing'
  },
  {
    id: 'qr-ordering',
    title: 'QR Code Ordering (MenzaOrderApp)',
    badge: 'Guest Self-Service',
    icon: QrCode,
    summary:
      'Give every dining table a unique QR menu. Customers scan from any phone browser to browse dishes, customize add-ons, and send orders directly into your workflow.',
    benefits: [
      'Table-specific QR codes with real-time item availability',
      'Supports veg/non-veg filters, spice preferences, and add-on groups',
      'Cashier approval or auto-KOT routing based on outlet preference',
      'Reduces order delays and lifts average table turnover'
    ],
    mockup: 'qr-ordering'
  },
  {
    id: 'kot-kitchen',
    title: 'Kitchen Order Ticket (KOT & KDS)',
    badge: 'Back-of-House',
    icon: ChefHat,
    summary:
      'Replace lost paper slips with synchronized digital kitchen tickets and status tracking from order placement to plated pickup.',
    benefits: [
      'Instant ticket dispatch on new dine-in, QR, or takeaway orders',
      'Station-wise grouping and modifier/allergy highlights',
      'Live status updates: Pending, Preparing, Ready, Served',
      'Automatic Ready notifications to floor staff via MenzaServe'
    ],
    mockup: 'kds-kitchen'
  },
  {
    id: 'table-floor',
    title: 'Table & Floor Management',
    badge: 'Dining Room Control',
    icon: LayoutGrid,
    summary:
      'Visualize floor zones, table capacities, and real-time seating states so hosts and captains always know which table is ready next.',
    benefits: [
      'Custom floor plans (Indoor Hall, Patio, VIP, Terrace)',
      'Live Occupied, Available, Reserved, and Billed status badges',
      'Merge or transfer running table bills with full item history',
      'Captain and waiter table assignment for accountable service'
    ],
    mockup: 'table-floor'
  },
  {
    id: 'staff-management',
    title: 'Staff Management & PIN Security',
    badge: 'Team & Permissions',
    icon: Users,
    summary:
      'Control who discounts bills, views daily totals, or operates specific terminals using granular role permissions and fast terminal PIN switching.',
    benefits: [
      'Role-based access across Owner, Manager, Cashier, Waiter, and Chef',
      'Quick PIN lock and multi-staff shift handover on shared counters',
      'Waiter & Captain app access via MenzaServe and CaptainMenza',
      'Accountability logs on refunds, voids, and shift cash closings'
    ]
  },
  {
    id: 'order-management',
    title: 'Unified Order Management',
    badge: 'Omnichannel Queue',
    icon: ClipboardList,
    summary:
      'Track every active order from a single command view—across table QR, counter takeaway, and waiter-punched tickets—without switching screens.',
    benefits: [
      'Filter open, preparing, ready, and settled orders in real time',
      'Append add-on items to running dine-in orders seamlessly',
      'Split bills evenly or by selected items at checkout',
      'Preserve customer order history linked to bill receipts'
    ]
  },
  {
    id: 'reports-analytics',
    title: 'Reports & GST Analytics',
    badge: 'Business Intelligence',
    icon: BarChart3,
    summary:
      'Make daily and monthly decisions backed by real outlet numbers—from payment mode splits and tax summaries to best-selling menu items.',
    benefits: [
      'Daily closing summary across Cash, Card, UPI, and Wallet credits',
      'GST tax breakdown reports ready for accounting review',
      'Top-performing items, categories, and peak hour demand trends',
      'Multi-outlet visibility for owners managing several branches'
    ],
    mockup: 'reports-analytics'
  },
  {
    id: 'smart-inventory',
    title: 'Smart Inventory & AI Invoice Scanning',
    badge: 'Stock & Food Cost Control',
    icon: Package,
    summary:
      'Control food cost and eliminate manual stock entry using ingredient-level recipe BOM deductions, purchase orders, wastage tracking, and AI supplier invoice OCR.',
    benefits: [
      'Automatic raw material deduction per sold dish via recipe BOM',
      'Low-stock threshold alerts and vendor purchase order tracking',
      'AI-powered supplier invoice upload to extract line items & GST',
      'Wastage, variance, and stock valuation reports across outlets'
    ]
  }
];

export function MenzaFeaturesPage() {
  return (
    <>
      <SeoHead
        title="Menza Features — POS, QR Ordering, KOT, Inventory & GST Reports | QubeNexus"
        description="Explore verified capabilities of Menza Restaurant Management Platform: POS & Billing, QR Ordering, KOT/KDS, Table & Floor Management, Staff PIN Security, Order Management, GST Reports, and Smart Inventory."
        canonicalPath="/products/menza/features"
      />

      <MenzaSubNav />

      <section className="qn-hero-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#4FD1B5]">Platform Capabilities</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-2 max-w-3xl">
            Every Module Needed to Operate a Modern Restaurant
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mt-4 max-w-2xl">
            Eight tightly integrated operational modules built on QubeNexus’s cloud-native architecture—no patched-together plugins required.
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {FEATURE_MODULES.map((m) => (
              <a
                key={m.id}
                href={`#${m.id}`}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/8 border border-white/15 text-slate-200 hover:border-[#4FD1B5] hover:text-white transition-colors"
              >
                {m.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#070E1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {FEATURE_MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            const hasMockup = Boolean(mod.mockup);
            const reverseOrder = idx % 2 === 1;

            if (!hasMockup) {
              return (
                <article key={mod.id} id={mod.id} className="qn-card p-7 sm:p-9">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5 space-y-3">
                      <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                        <Icon className="w-4 h-4" />
                        <span>{mod.badge}</span>
                      </div>
                      <h2 className="font-heading text-2xl font-extrabold text-white">{mod.title}</h2>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{mod.summary}</p>
                    </div>
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {mod.benefits.map((b) => (
                        <div key={b} className="bg-white/6 border border-white/12 rounded-xl p-4 flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-100">{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article key={mod.id} id={mod.id} className="qn-card p-7 sm:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className={`lg:col-span-5 space-y-4 ${reverseOrder ? 'lg:order-2' : ''}`}>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4FD1B5]">
                      <Icon className="w-4 h-4" />
                      <span>{mod.badge}</span>
                    </div>
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">{mod.title}</h2>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{mod.summary}</p>
                    <ul className="space-y-2.5 pt-1">
                      {mod.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-slate-100">
                          <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`lg:col-span-7 ${reverseOrder ? 'lg:order-1' : ''}`}>
                    {mod.mockup && <MenzaMockup variant={mod.mockup} />}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-14 bg-[#0A1529] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
            See These Modules Configured for Your Outlet
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Book a live product demonstration or compare subscription plans to pick the right tier for your team.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              to="/products/menza/demo"
              onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'menza_features_bottom' })}
              className="qn-btn-teal py-3.5 px-6 text-sm"
            >
              <span>Book a Free Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/products/menza/pricing" className="qn-btn-secondary py-3.5 px-6 text-sm">
              Compare Subscription Plans
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
