import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { HomePage } from '../features/home/HomePage';
import { AboutPage } from '../features/about/AboutPage';
import { ServicesPage } from '../features/services/ServicesPage';
import { IndustriesPage } from '../features/industries/IndustriesPage';
import { ProductsPage } from '../features/products/ProductsPage';
import { InsightsPage } from '../features/insights/InsightsPage';
import { ContactPage } from '../features/contact/ContactPage';
import { PrivacyPolicyPage } from '../features/legal/PrivacyPolicyPage';
import { TermsPage } from '../features/legal/TermsPage';
import { MenzaOverviewPage } from '../features/products/menza/MenzaOverviewPage';
import { MenzaFeaturesPage } from '../features/products/menza/MenzaFeaturesPage';
import { MenzaPricingPage } from '../features/products/menza/MenzaPricingPage';
import { MenzaDemoPage } from '../features/products/menza/MenzaDemoPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/menza" element={<MenzaOverviewPage />} />
          <Route path="/products/menza/features" element={<MenzaFeaturesPage />} />
          <Route path="/products/menza/pricing" element={<MenzaPricingPage />} />
          <Route path="/products/menza/demo" element={<MenzaDemoPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
