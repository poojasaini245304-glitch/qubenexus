import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Utensils, X } from 'lucide-react';
import logoImg from '../../assets/images/qubenexus-logo.jpg';
import { analyticsService } from '../../services/analyticsService';
import { focusContactEnquiryForm } from '../../utils/navigation';

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isMenzaSection = pathname.startsWith('/products/menza');
  const isProductsActive = pathname.startsWith('/products');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  const handleDiscussProjectClick = () => {
    setMobileOpen(false);
    setProductsOpen(false);
    if (pathname === '/contact') {
      focusContactEnquiryForm();
    }
  };

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setProductsOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'text-[#4FD1B5] font-semibold'
      : 'text-slate-200 hover:text-white font-medium transition-colors';

  return (
    <header className={`qn-header fixed top-0 inset-x-0 z-50 ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16 sm:h-[72px] gap-4" aria-label="Primary Navigation">
          <Link to="/" className="flex items-center gap-3 min-w-0 shrink-0">
            <img
              src={logoImg}
              alt="QubeNexus Technologies"
              className="w-10 h-10 rounded-xl object-cover border border-white/20 shadow-md"
            />
            <div className="leading-tight">
              <span className="font-heading font-bold text-base sm:text-lg text-white block">QubeNexus</span>
              <span className="hidden sm:block text-[11px] font-medium text-slate-400">Technologies Pvt Ltd</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-7 text-sm">
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navClass}>
              About Us
            </NavLink>
            <NavLink to="/services" className={navClass}>
              Services
            </NavLink>
            <NavLink to="/industries" className={navClass}>
              Industries
            </NavLink>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-haspopup="true"
                onClick={() => setProductsOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 text-sm py-2 cursor-pointer ${
                  isProductsActive
                    ? 'text-[#4FD1B5] font-semibold'
                    : 'text-slate-200 hover:text-white font-medium transition-colors'
                }`}
              >
                <span>Products</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
              </button>

              {productsOpen && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="bg-[#0D1A30] rounded-xl border border-white/15 shadow-2xl p-3 space-y-1 text-white">
                    <Link
                      to="/products/menza"
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/8 transition-colors"
                    >
                      <span className="w-9 h-9 rounded-lg bg-[#19A58A]/20 text-[#4FD1B5] flex items-center justify-center shrink-0 mt-0.5">
                        <Utensils className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-heading font-bold text-sm text-white">Menza</span>
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#19A58A]/20 text-[#4FD1B5]">
                            Flagship
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-0.5">Restaurant Management SaaS Platform</p>
                      </div>
                    </Link>

                    <div className="pl-12 pr-3 pb-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-sky-300">
                      <Link to="/products/menza/features" className="hover:underline">
                        Features
                      </Link>
                      <Link to="/products/menza/pricing" className="hover:underline">
                        Pricing
                      </Link>
                      <Link
                        to="/products/menza/demo"
                        onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'header_dropdown' })}
                        className="hover:underline text-[#4FD1B5] font-semibold"
                      >
                        Request Demo
                      </Link>
                    </div>

                    <Link
                      to="/products"
                      className="block text-center text-xs font-semibold text-sky-300 hover:text-white py-2 border-t border-white/10 mt-1"
                    >
                      View All Products &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/insights" className={navClass}>
              Insights
            </NavLink>
            <NavLink to="/contact" className={navClass}>
              Contact Us
            </NavLink>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {isMenzaSection ? (
              <Link
                to="/products/menza/demo"
                onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'header' })}
                className="hidden sm:inline-flex qn-btn-teal text-sm py-2.5 px-4"
              >
                Book Free Demo
              </Link>
            ) : (
              <Link
                to="/contact"
                onClick={handleDiscussProjectClick}
                className="hidden sm:inline-flex qn-btn-primary text-sm py-2.5 px-4"
              >
                Discuss Your Project
              </Link>
            )}

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/15"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0A1426] border-t border-white/10 shadow-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto text-slate-200">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1 text-sm">
            <Link to="/" className="block px-3 py-2.5 rounded-lg font-medium text-white hover:bg-white/10">
              Home
            </Link>
            <Link to="/about" className="block px-3 py-2.5 rounded-lg font-medium text-slate-200 hover:bg-white/10">
              About Us
            </Link>
            <Link to="/services" className="block px-3 py-2.5 rounded-lg font-medium text-slate-200 hover:bg-white/10">
              Services
            </Link>
            <Link to="/industries" className="block px-3 py-2.5 rounded-lg font-medium text-slate-200 hover:bg-white/10">
              Industries
            </Link>

            <div className="px-3 py-2 bg-white/5 rounded-xl border border-white/10 my-2 space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1 py-1">Products</div>
              <Link
                to="/products/menza"
                className="flex items-center justify-between px-2 py-2 rounded-lg font-semibold text-white hover:bg-white/10"
              >
                <span>Menza — Restaurant Platform</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#19A58A]/20 text-[#4FD1B5]">Flagship</span>
              </Link>
              <div className="grid grid-cols-3 gap-1.5 pl-2 pt-1 pb-1.5 text-xs">
                <Link to="/products/menza/features" className="px-2 py-1.5 rounded-md bg-white/10 border border-white/15 text-center font-medium text-white">
                  Features
                </Link>
                <Link to="/products/menza/pricing" className="px-2 py-1.5 rounded-md bg-white/10 border border-white/15 text-center font-medium text-white">
                  Pricing
                </Link>
                <Link
                  to="/products/menza/demo"
                  onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'mobile_drawer' })}
                  className="px-2 py-1.5 rounded-md bg-[#19A58A] text-white text-center font-semibold"
                >
                  Demo
                </Link>
              </div>
              <Link to="/products" className="block px-2 py-1.5 text-xs font-semibold text-sky-300">
                All Products &rarr;
              </Link>
            </div>

            <Link to="/insights" className="block px-3 py-2.5 rounded-lg font-medium text-slate-200 hover:bg-white/10">
              Insights
            </Link>
            <Link to="/contact" className="block px-3 py-2.5 rounded-lg font-medium text-slate-200 hover:bg-white/10">
              Contact Us
            </Link>

            <div className="pt-3 flex flex-col gap-2">
              <Link
                to="/products/menza/demo"
                onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'mobile_drawer_cta' })}
                className="qn-btn-teal w-full text-center text-sm py-3"
              >
                Book Menza Free Demo
              </Link>
              <Link
                to="/contact"
                onClick={handleDiscussProjectClick}
                className="qn-btn-primary w-full text-center text-sm py-3"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
