import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';

const SERVICES = [
  {
    id: 'custom-software',
    badge: '01 • Application Engineering',
    title: 'Custom Software Development',
    description:
      'We architect and deliver bespoke enterprise applications using ASP.NET Core, React, Angular, and SQL Server—built around clean domain boundaries, strict security controls, and high-throughput APIs.',
    points: ['RESTful APIs & Real-Time SignalR Hubs', 'Role-Based Security & Audit Logging', 'Payment Gateway & ERP Integrations']
  },
  {
    id: 'cloud',
    badge: '02 • Cloud Infrastructure',
    title: 'Cloud & DevOps Engineering',
    description:
      'Modernize legacy workloads on Microsoft Azure with automated CI/CD pipelines, Docker containers, Key Vault secret management, Redis caching, and Application Insights observability.',
    points: ['Azure App Service & Container Pipelines', 'Managed Identity & Zero-Trust Secrets', 'Redis Distributed Caching & Service Bus']
  },
  {
    id: 'ai',
    badge: '03 • Applied AI',
    title: 'AI & Intelligent Automation',
    description:
      'Integrate practical AI capabilities directly into business workflows—from multimodal vendor invoice extraction and voice-assisted ordering to predictive operational reporting.',
    points: ['Multimodal Document & Invoice Parsing', 'Voice-to-Order & NLP Pipelines', 'Predictive Demand & Cost Analytics']
  },
  {
    id: 'saas',
    badge: '04 • SaaS Platforms',
    title: 'SaaS Product Development',
    description:
      'Launch and scale multi-tenant SaaS products with tiered subscription licensing, feature gating, automated GST invoicing, and multi-channel notifications.',
    points: ['Multi-Tenant Isolation & Feature Gates', 'Subscription Billing & Wallet Ledgers', 'Web, Mobile & Dedicated Terminal Apps']
  }
];

export function ServicesPage() {
  return (
    <>
      <SeoHead
        title="Services — Custom Software, Cloud, AI & SaaS Engineering | QubeNexus"
        description="Explore QubeNexus Technologies engineering services: custom software development, Microsoft Azure cloud & DevOps, AI automation, and SaaS product development."
        canonicalPath="/services"
      />

      <section className="qn-hero-bg border-b border-white/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-300">Engineering Services</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mt-2 max-w-3xl">
            Technology Capabilities Designed for Enterprise Scale
          </h1>
          <p className="text-base sm:text-lg text-slate-300 mt-4 max-w-2xl">
            From initial system architecture to cloud deployment and ongoing optimization, our engineering teams build software built to last.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#070E1B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((svc) => (
            <article key={svc.id} id={svc.id} className="qn-card p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-300">{svc.badge}</span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">{svc.title}</h2>
                <p className="text-slate-300 leading-relaxed">{svc.description}</p>
              </div>
              <ul className="lg:col-span-5 space-y-2.5 text-sm text-slate-100 bg-white/6 p-6 rounded-xl border border-white/12">
                {svc.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4FD1B5] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center">
          <Link to="/contact" className="qn-btn-primary py-3.5 px-8">
            Discuss Your Engineering Project
          </Link>
        </div>
      </section>
    </>
  );
}
