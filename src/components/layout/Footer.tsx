import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import logoImg from '../../assets/images/qubenexus-logo.jpg';
import { env } from '../../config/env';
import { analyticsService } from '../../services/analyticsService';
import { MenzaInstagramQrCard } from '../common/MenzaInstagramQrCard';

export function Footer() {
  return (
    <footer className="relative bg-[#091221] text-slate-300 border-t border-white/10 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3989DA]/50 to-transparent"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src={logoImg} alt="QubeNexus Technologies" className="w-10 h-10 rounded-xl object-cover border border-slate-700" />
              <div>
                <span className="font-heading font-bold text-lg text-white block">QubeNexus Technologies</span>
                <span className="text-xs text-slate-400">Pvt Limited</span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-5">
              Engineering scalable software products, cloud-native architectures, and intelligent SaaS platforms for modern enterprises across India.
            </p>
            <Link
              to="/products/menza/demo"
              onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'footer' })}
              className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-lg bg-[#19A58A]/15 text-[#4FD1B5] border border-[#19A58A]/30 hover:bg-[#19A58A]/25 transition"
            >
              <span>Book a Menza Product Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <div>
              <MenzaInstagramQrCard variant="footer" />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link to="/industries" className="hover:text-white transition">Industries</Link></li>
              <li><Link to="/insights" className="hover:text-white transition">Insights</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact Us</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">Services &amp; Products</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/services" className="hover:text-white transition">Custom Software Development</Link></li>
              <li><Link to="/services#cloud" className="hover:text-white transition">Cloud &amp; DevOps Engineering</Link></li>
              <li><Link to="/products/menza" className="text-[#4FD1B5] hover:text-white font-medium transition">Menza — Restaurant SaaS</Link></li>
              <li><Link to="/products/menza/features" className="hover:text-white transition">Menza Features</Link></li>
              <li><Link to="/products/menza/pricing" className="hover:text-white transition">Menza Pricing Plans</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#3989DA] shrink-0 mt-1" />
                <span>{env.officeAddress}</span>
              </li>
              <li>
                <a href={`mailto:${env.contactEmail}`} className="flex items-center gap-2.5 hover:text-white transition">
                  <Mail className="w-4 h-4 text-[#3989DA] shrink-0" />
                  <span>{env.contactEmail}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${env.contactPhone.replace(/\s+/g, '')}`} className="flex items-center gap-2.5 hover:text-white transition">
                  <Phone className="w-4 h-4 text-[#3989DA] shrink-0" />
                  <span>{env.contactPhone}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#3989DA] shrink-0" />
                <span>Mon–Fri: 10 AM – 7 PM IST</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>&copy; 2026 QubeNexus Technologies Pvt Limited. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
