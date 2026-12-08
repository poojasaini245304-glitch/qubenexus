import { ReactNode, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { ChatAssistantWidget } from '../chat/ChatAssistantWidget';
import { analyticsService } from '../../services/analyticsService';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();
  const isMenzaSection = pathname.startsWith('/products/menza');
  const isMenzaDemo = pathname === '/products/menza/demo';

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    if (isMenzaSection) {
      analyticsService.track('menza_page_view', { page_path: pathname });
    }
    if (pathname === '/products/menza/pricing') {
      analyticsService.track('pricing_view', { product: 'Menza' });
    }
  }, [isMenzaSection, pathname]);

  return (
    <div className={`min-h-screen flex flex-col bg-[#070E1B] text-slate-100 ${isMenzaSection && !isMenzaDemo ? 'pb-20 md:pb-0' : ''}`}>
      <Header />
      <main className="flex-1 pt-16 sm:pt-[72px]">{children}</main>
      <Footer />

      {isMenzaSection && !isMenzaDemo && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0A1529]/95 backdrop-blur-md border-t border-white/15 px-4 py-3 qn-sticky-mobile-bar flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-heading font-bold text-sm text-white truncate">Menza Restaurant OS</div>
            <div className="text-xs text-slate-300 truncate">POS, QR Ordering &amp; KDS</div>
          </div>
          <Link
            to="/products/menza/demo"
            onClick={() => analyticsService.track('menza_demo_click', { cta_location: 'sticky_mobile_bar' })}
            className="qn-btn-teal text-xs py-2.5 px-4 shrink-0"
          >
            Book Free Demo
          </Link>
        </div>
      )}

      <ChatAssistantWidget />
    </div>
  );
}
