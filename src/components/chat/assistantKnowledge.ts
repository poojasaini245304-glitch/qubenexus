import { env } from '../../config/env';
import { PublicMenzaPlan } from '../../services/leadService';

export interface AssistantActionLink {
  label: string;
  to?: string;
  externalHref?: string;
  triggerIntent?: AssistantIntentId;
}

export interface AssistantReply {
  intentId: AssistantIntentId;
  text: string;
  bullets?: string[];
  links?: AssistantActionLink[];
  openDemoForm?: boolean;
  loadPricing?: boolean;
}

export type AssistantIntentId =
  | 'welcome'
  | 'menza_features'
  | 'menza_pricing'
  | 'book_demo'
  | 'contact_team'
  | 'business_hours'
  | 'services'
  | 'instagram'
  | 'fallback';

export const QUICK_ACTIONS: Array<{ id: AssistantIntentId; label: string }> = [
  { id: 'menza_features', label: 'Menza Features' },
  { id: 'menza_pricing', label: 'Live Pricing' },
  { id: 'book_demo', label: 'Book Free Demo' },
  { id: 'contact_team', label: 'Contact Team' },
  { id: 'business_hours', label: 'Business Hours' }
];

export function formatInrPrice(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function buildPricingReply(plans?: PublicMenzaPlan[], isFallback = false): AssistantReply {
  if (!plans || plans.length === 0) {
    return {
      intentId: 'menza_pricing',
      text: 'Menza offers subscription tiers starting with a Free Trial, followed by monthly plans tailored for POS billing, Kitchen Display (KDS), and Smart Inventory.',
      bullets: [
        'Free Trial — ₹0 to evaluate POS & QR workflows',
        'Starter, Billing & KDS plans tailored to single or multi-outlet kitchens',
        'Smart Inventory & AI Supplier Invoice scanning tier available'
      ],
      links: [
        { label: 'View Full Pricing Page', to: '/products/menza/pricing' },
        { label: 'Book a Free Demo', triggerIntent: 'book_demo' }
      ]
    };
  }

  const bullets = plans.map((p) => {
    const priceLabel = p.finalPrice === 0 ? 'Free' : `${formatInrPrice(p.finalPrice)}/${p.isTrial ? `${p.durationInDays}d` : 'mo'}`;
    const creditNote = p.includedWalletCredit > 0 ? ` (+${formatInrPrice(p.includedWalletCredit)} wallet credit)` : '';
    return `${p.subscriptionName}: ${priceLabel}${creditNote}`;
  });

  return {
    intentId: 'menza_pricing',
    text: isFallback
      ? 'Here are Menza baseline subscription plans (final commercial terms & GST are confirmed during onboarding):'
      : 'Here are live Menza subscription plans directly from the Menza backend:',
    bullets,
    links: [
      { label: 'Compare All Plans', to: '/products/menza/pricing' },
      { label: 'Request Plan Demo', triggerIntent: 'book_demo' }
    ]
  };
}

export function getReplyByIntent(intentId: AssistantIntentId): AssistantReply {
  switch (intentId) {
    case 'menza_features':
      return {
        intentId: 'menza_features',
        text: 'Menza unifies restaurant front-desk, kitchen, and management operations across 8 verified modules:',
        bullets: [
          'POS & GST Billing (Web POS & Terminal App)',
          'Table QR Ordering (MenzaOrderApp)',
          'KOT & Kitchen Display System (CaptainMenza / KDS)',
          'Table & Floor Management, Staff PIN Access & MenzaServe',
          'Smart Inventory, Recipe BOM & AI Supplier Invoice Scanning',
          'Daily Settlements & GST Reports'
        ],
        links: [
          { label: 'Explore Menza Features', to: '/products/menza/features' },
          { label: 'Book a Free Demo', triggerIntent: 'book_demo' }
        ]
      };

    case 'menza_pricing':
      return {
        intentId: 'menza_pricing',
        text: 'Fetching live Menza subscription plans...',
        loadPricing: true
      };

    case 'book_demo':
      return {
        intentId: 'book_demo',
        text: 'Share your restaurant details below to submit a Menza demo request directly to our team and receive an instant reference number:',
        openDemoForm: true,
        links: [{ label: 'Open Full 2-Step Demo Page', to: '/products/menza/demo' }]
      };

    case 'contact_team':
      return {
        intentId: 'contact_team',
        text: 'You can reach QubeNexus Technologies directly or submit an enquiry online:',
        bullets: [
          `Phone: ${env.contactPhone}`,
          `Email: ${env.contactEmail}`,
          `Office: ${env.officeAddress}`
        ],
        links: [
          { label: 'Open Contact Page', to: '/contact' },
          { label: 'Follow Menza on Instagram', externalHref: env.menzaInstagramUrl }
        ]
      };

    case 'business_hours':
      return {
        intentId: 'business_hours',
        text: 'Our engineering and onboarding support hours (IST):',
        bullets: [
          'Mon–Fri: 10 AM – 7 PM IST',
          'Sat: 10 AM – 4 PM IST (Bhopal HQ)',
          `Direct Phone: ${env.contactPhone}`
        ],
        links: [{ label: 'Book a Menza Demo', triggerIntent: 'book_demo' }]
      };

    case 'services':
      return {
        intentId: 'services',
        text: 'QubeNexus Technologies engineers custom software products and SaaS platforms across four core practices:',
        bullets: [
          'Custom Software Development (Web, Mobile & APIs)',
          'Cloud & DevOps Engineering',
          'AI & Intelligent Automation (Document Parsing & NLP)',
          'Multi-Tenant SaaS Product Development'
        ],
        links: [
          { label: 'View Engineering Services', to: '/services' },
          { label: 'Discuss Your Project', to: '/contact' }
        ]
      };

    case 'instagram':
      return {
        intentId: 'instagram',
        text: 'Follow Menza on Instagram (@menza__restaurant_pos_software) for product reels, QR ordering demos, and updates.',
        links: [
          { label: 'Open Menza Instagram', externalHref: env.menzaInstagramUrl },
          { label: 'View Menza Overview & QR', to: '/products/menza' }
        ]
      };

    case 'welcome':
    default:
      return {
        intentId: 'fallback',
        text: 'I can help with Menza POS features, live subscription plans, QubeNexus software services, business hours, or booking a free demo right here.',
        links: [
          { label: 'See Menza Pricing', triggerIntent: 'menza_pricing' },
          { label: 'Explore Features', triggerIntent: 'menza_features' },
          { label: 'Book Free Demo', triggerIntent: 'book_demo' }
        ]
      };
  }
}

export function resolveAssistantIntent(rawInput: string): AssistantIntentId {
  const q = rawInput.trim().toLowerCase();
  if (!q) return 'fallback';

  if (/(price|pricing|plan|plans|cost|charge|subscription|trial|fee|rate|wallet|inr|₹)/.test(q)) {
    return 'menza_pricing';
  }
  if (/(demo|book|schedule|trial request|callback|walkthrough|sign up|register)/.test(q)) {
    return 'book_demo';
  }
  if (/(hour|hours|time|timing|open|when|saturday|sunday|monday|ist)/.test(q)) {
    return 'business_hours';
  }
  if (/(instagram|insta|social|qr follow|follow menza)/.test(q)) {
    return 'instagram';
  }
  if (/(contact|phone|call|email|address|office|bhopal|support|reach|talk)/.test(q)) {
    return 'contact_team';
  }
  if (/(feature|pos|billing|qr|kot|kds|kitchen|table|staff|inventory|invoice|report|gst|menza|restaurant|cafe|qsr)/.test(q)) {
    return 'menza_features';
  }
  if (/(service|custom software|cloud|devops|ai|automation|saas|build|develop|project|qubenexus)/.test(q)) {
    return 'services';
  }

  return 'fallback';
}
