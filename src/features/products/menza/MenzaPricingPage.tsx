import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Info, Sparkles, Wallet } from 'lucide-react';
import { SeoHead } from '../../../components/common/SeoHead';
import { MenzaSubNav } from './MenzaSubNav';
import { leadService, PublicMenzaPlan } from '../../../services/leadService';
import { analyticsService } from '../../../services/analyticsService';

const VERIFIED_FALLBACK_PLANS: PublicMenzaPlan[] = [
  {
    subscriptionCode: 'FREE_TRIAL',
    subscriptionName: '14-Day Free Trial',
    description: 'Try Menza core POS, QR ordering, and KOT workflows in a live environment.',
    durationInDays: 14,
    billingCycle: '14 Days',
    subscriptionType: 'TRIAL',
    price: 0,
    discountAmount: 0,
    finalPrice: 0,
    baseCommissionPercentage: 0,
    minCommissionFloorPerOrder: 0,
    includedWalletCredit: 0,
    isInventory: false,
    isTrial: true,
    enabledFeatures: [
      'POS Billing & Order Management',
      'Table QR Menu & Ordering',
      'Kitchen Order Tickets (KOT)',
      'Basic Daily Sales Summary'
    ]
  },
  {
    subscriptionCode: 'STARTER_QR',
    subscriptionName: 'Starter QR',
    description: 'Ideal for cafes and growing dine-in outlets getting started with digital ordering.',
    durationInDays: 30,
    billingCycle: 'Monthly',
    subscriptionType: 'STANDARD',
    price: 499,
    discountAmount: 0,
    finalPrice: 499,
    baseCommissionPercentage: 4.5,
    minCommissionFloorPerOrder: 2,
    includedWalletCredit: 100,
    isInventory: false,
    isTrial: false,
    enabledFeatures: [
      'Web & Mobile POS Billing',
      'Table QR Ordering (MenzaOrderApp)',
      'KOT & Kitchen Status Flow',
      'Table & Floor Management',
      '₹100 Included Wallet Credit'
    ]
  },
  {
    subscriptionCode: 'PRO_GROWTH',
    subscriptionName: 'Pro Growth',
    description: 'Lower per-order wallet fees, staff controls, and smart inventory for high-volume outlets.',
    durationInDays: 30,
    billingCycle: 'Monthly',
    subscriptionType: 'PRO',
    price: 1299,
    discountAmount: 0,
    finalPrice: 1299,
    baseCommissionPercentage: 2.5,
    minCommissionFloorPerOrder: 2,
    includedWalletCredit: 250,
    isInventory: true,
    isTrial: false,
    enabledFeatures: [
      'Everything in Starter QR',
      'Lower 2.5% QR Commission (min ₹2/order)',
      'Smart Inventory & Recipe BOM',
      'Staff Roles & Terminal PIN Access',
      'GST Reports & Item Margin Analytics',
      '₹250 Included Wallet Credit'
    ]
  },
  {
    subscriptionCode: 'ENTERPRISE_FLAT',
    subscriptionName: 'Enterprise Flat',
    description: 'Predictable flat monthly pricing with 0% commission for busy single or multi-outlet brands.',
    durationInDays: 30,
    billingCycle: 'Monthly',
    subscriptionType: 'ENTERPRISE',
    price: 2499,
    discountAmount: 0,
    finalPrice: 2499,
    baseCommissionPercentage: 0,
    minCommissionFloorPerOrder: 0,
    includedWalletCredit: 500,
    isInventory: true,
    isTrial: false,
    enabledFeatures: [
      '0% Commission on QR Orders',
      'Full Inventory & AI Supplier Invoice OCR',
      'Multi-Outlet Owner Visibility',
      'CaptainMenza & MenzaServe Apps',
      'Priority Onboarding Support',
      '₹500 Included Wallet Credit'
    ]
  }
];

const FEATURE_LABELS: Record<string, string> = {
  IsMobilePosEnabled: 'Mobile POS',
  IsPosWebEnabled: 'Web POS',
  IsPosTerminalEnabled: 'POS Terminal',
  IsTableOrderingEnabled: 'Table Ordering',
  IsCounterOrderingEnabled: 'Counter Ordering',
  IsSelfPickupEnabled: 'Self-Pickup',
  IsDeliveryEnabled: 'Delivery Orders',
  IsKdsEnabled: 'Kitchen Display (KDS)',
  IsInventoryEnabled: 'Smart Inventory',
  IsReportsEnabled: 'Reports & Analytics',
  IsStaffPinLockEnabled: 'Staff PIN Security',
  IsReservationEnabled: 'Table Reservations',
  IsMenuOrderingEnabled: 'Digital Menu Ordering',
  IsWaiterAppEnabled: 'Waiter App Access',
  IsKdsAppEnabled: 'KDS App Access',
  IsPosOrderWebEnabled: 'Web Order Portal',
  IsCaptainMenzaAppEnabled: 'CaptainMenza App',
  IsMenzaPosTerminalAppEnabled: 'Menza POS Terminal App',
  IsMenzaPosWebAppEnabled: 'Menza POS Web App',
  IsMenzaServeAppEnabled: 'MenzaServe App',
  IsMenzaOrderAppEnabled: 'MenzaOrder QR App',
  AllowOnlinePayment: 'Online Payments'
};

function formatFeatureLabel(raw: string): string {
  if (FEATURE_LABELS[raw]) return FEATURE_LABELS[raw];
  return raw
    .replace(/^Is/, '')
    .replace(/Enabled$/, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .trim();
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function MenzaPricingPage() {
  const [plans, setPlans] = useState<PublicMenzaPlan[]>(VERIFIED_FALLBACK_PLANS);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let active = true;
    leadService
      .fetchPublicMenzaPlans()
      .then((res) => {
        if (!active) return;
        if (res.success && Array.isArray(res.plans) && res.plans.length > 0) {
          setPlans(res.plans);
          setUsingFallback(false);
        } else {
          setUsingFallback(true);
        }
      })
      .catch(() => {
        if (!active) return;
        setUsingFallback(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <SeoHead
        title="Menza Pricing & Subscription Plans | QubeNexus"
        description="View verified Menza restaurant SaaS subscription tiers: 14-Day Free Trial, Starter QR (₹499/mo), Pro Growth (₹1,299/mo), and Enterprise Flat (₹2,499/mo) with wallet credits."
        canonicalPath="/products/menza/pricing"
      />

      <MenzaSubNav />

      <section className="qn-hero-bg border-b border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#4FD1B5]">Transparent SaaS Pricing</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-2">
            Plans Built for Cafes, Restaurants &amp; Multi-Outlet Brands
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mt-4">
            Start with a Free Trial and upgrade to the monthly subscription tier that fits your order volume.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#070E1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-amber-500/12 border border-amber-400/30 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-100">
            <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <strong className="text-amber-200">Commercial Terms Confirmation Notice:</strong> Plan rates and wallet credits shown below reflect verified Menza configuration defaults
              {loading ? ' (syncing live API pricing...)' : usingFallback ? ' (configured baseline rates; live API offline)' : ' (synchronized from live Menza backend)'}
              . Applicable GST, multi-outlet volume terms, and wallet top-up thresholds are confirmed during your onboarding demo.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {plans.map((plan) => {
              const isHighlighted = plan.subscriptionCode === 'PRO_GROWTH' || plan.subscriptionCode === 'MZKDS';
              return (
                <article
                  key={plan.subscriptionCode}
                  className={`qn-card p-6 sm:p-7 flex flex-col justify-between relative ${
                    isHighlighted ? 'border-2 border-[#19A58A] shadow-xl' : ''
                  }`}
                >
                  {isHighlighted && (
                    <div className="absolute -top-3 left-6 inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#19A58A] text-white text-[11px] font-bold">
                      <Sparkles className="w-3 h-3" />
                      <span>Popular</span>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {plan.isTrial ? 'Evaluation Plan' : plan.billingCycle}
                      </span>
                      <h2 className="font-heading text-xl font-extrabold text-white mt-1">
                        {plan.subscriptionName}
                      </h2>
                      {plan.description && (
                        <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{plan.description}</p>
                      )}
                    </div>

                    <div className="pt-2 border-t border-white/12">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-heading text-3xl font-extrabold text-white">
                          {plan.finalPrice === 0 ? '₹0' : formatInr(plan.finalPrice)}
                        </span>
                        <span className="text-xs text-slate-300">
                          / {plan.isTrial ? `${plan.durationInDays} days` : 'month'}
                        </span>
                      </div>
                      {plan.discountAmount > 0 && (
                        <p className="text-xs text-[#4FD1B5] font-semibold mt-0.5">
                          Standard {formatInr(plan.price)} — Save {formatInr(plan.discountAmount)}
                        </p>
                      )}
                    </div>

                    {/* Wallet & Commission Box */}
                    <div className="bg-white/6 border border-white/12 rounded-lg p-3 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between text-slate-100">
                        <span className="flex items-center gap-1.5 text-slate-300">
                          <Wallet className="w-3.5 h-3.5 text-sky-300" />
                          Wallet Credit
                        </span>
                        <span className="font-bold text-white">
                          {plan.includedWalletCredit > 0 ? formatInr(plan.includedWalletCredit) : 'None'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-100">
                        <span className="text-slate-300">QR Order Charge</span>
                        <span className="font-bold text-white">
                          {plan.baseCommissionPercentage > 0
                            ? `${plan.baseCommissionPercentage}% (min ₹${plan.minCommissionFloorPerOrder})`
                            : '0% Commission'}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2 pt-1 text-xs sm:text-sm text-slate-200">
                      {(plan.enabledFeatures?.length ? plan.enabledFeatures : ['Core POS & Billing', 'Table & KOT Workflows'])
                        .slice(0, 8)
                        .map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#4FD1B5] shrink-0 mt-0.5" />
                            <span>{formatFeatureLabel(feat)}</span>
                          </li>
                        ))}
                      {(plan.enabledFeatures?.length ?? 0) > 8 && (
                        <li className="text-xs text-slate-400 pl-6">
                          + {(plan.enabledFeatures?.length ?? 0) - 8} more capabilities included
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="pt-6">
                    <Link
                      to={`/products/menza/demo?plan=${encodeURIComponent(plan.subscriptionCode)}`}
                      onClick={() =>
                        analyticsService.track('menza_demo_click', {
                          cta_location: 'menza_pricing_card',
                          plan: plan.subscriptionCode
                        })
                      }
                      className={`w-full text-sm py-3 ${isHighlighted ? 'qn-btn-teal' : 'qn-btn-primary'}`}
                    >
                      <span>Request a Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="qn-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
              <div className="text-sm text-slate-300">
                <strong className="text-white">Operating 5+ Outlets or Custom Hardware?</strong>{' '}
                Speak with our engineering &amp; sales team for centralized multi-branch pricing and onboarding assistance.
              </div>
            </div>
            <Link to="/contact" className="qn-btn-secondary text-sm py-2.5 px-5 shrink-0">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
