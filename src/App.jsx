import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import ChunkErrorBoundary from './components/ChunkErrorBoundary';
import { initCtaTracking } from './lib/cta-tracking';

// Home is eager — it IS the first paint
import Home from './pages/Home';

// 404 — lazy-loaded so regular visitors only download on demand
const NotFound = lazy(() => import('./pages/NotFound'));

// All other pages are lazy-loaded (code split)
const Education = lazy(() => import('./pages/Education'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const NrbLegalHelp = lazy(() => import('./pages/NrbLegalHelp'));
const UttaraLawyerPage = lazy(() => import('./pages/UttaraLawyerPage'));
const LocalAreaLawyerPage = lazy(() => import('./pages/LocalAreaLawyerPage'));
const BlogBn = lazy(() => import('./pages/BlogBn'));
const BlogPostBn = lazy(() => import('./pages/BlogPostBn'));
const CriminalLawyer = lazy(() => import('./pages/services/CriminalLawyer'));
const DivorceLawyer = lazy(() => import('./pages/services/DivorceLawyer'));
const LandLawyer = lazy(() => import('./pages/services/LandLawyer'));
const BailLawyer = lazy(() => import('./pages/services/BailLawyer'));
const SupremeCourtLawyer = lazy(() => import('./pages/services/SupremeCourtLawyer'));
const TaxLawyer = lazy(() => import('./pages/services/TaxLawyer'));
const CompanyCorporateLawyer = lazy(() => import('./pages/services/CompanyCorporateLawyer'));

// Bengali Services
const CriminalLawyerBn = lazy(() => import('./pages/services/bn/CriminalLawyerBn'));
const DivorceLawyerBn = lazy(() => import('./pages/services/bn/DivorceLawyerBn'));
const LandLawyerBn = lazy(() => import('./pages/services/bn/LandLawyerBn'));
const BailLawyerBn = lazy(() => import('./pages/services/bn/BailLawyerBn'));
const SupremeCourtLawyerBn = lazy(() => import('./pages/services/bn/SupremeCourtLawyerBn'));
const TaxLawyerBn = lazy(() => import('./pages/services/bn/TaxLawyerBn'));
const CompanyCorporateLawyerBn = lazy(() => import('./pages/services/bn/CompanyCorporateLawyerBn'));
const DynamicServicePage = lazy(() => import('./pages/services/DynamicServicePage'));
const AdvocatePage = lazy(() => import('./pages/AdvocatePage'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ReviewPage = lazy(() => import('./pages/ReviewPage'));
const UpdatesPage = lazy(() => import('./pages/UpdatesPage'));

// Visible fallback — prevents perceived blank page during lazy chunk loading
const PageFallback = () => (
  <div
    style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    aria-label="Loading page..."
  >
    <div style={{
      width: 48, height: 48, borderRadius: '50%',
      border: '4px solid var(--card-border)',
      borderTopColor: 'var(--accent)',
      animation: 'spin 0.8s linear infinite',
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);


function HreflangDedupe() {
  const { pathname } = useLocation();
  useEffect(() => {
    const dedupe = () => {
      const links = [...document.head.querySelectorAll('link[rel="alternate"][hreflang]')];
      const seen = new Map();
      for (const el of links) {
        const key = (el.getAttribute('hreflang') || '').toLowerCase();
        if (!key) continue;
        if (seen.has(key)) seen.get(key).remove();
        seen.set(key, el);
      }
    };
    dedupe();
    const obs = new MutationObserver(dedupe);
    obs.observe(document.head, { childList: true });
    return () => obs.disconnect();
  }, [pathname]);
  return null;
}

function App() {
  useEffect(() => {
    initCtaTracking();
  }, []);

  return (
    <>
      <HelmetProvider>
        <ThemeProvider>
          <Router>
            <ScrollToTop />
            <HreflangDedupe />
            <Routes>
              {/* Public site — wrapped in Layout */}
              <Route path="/*" element={
                <Layout>
                  <ChunkErrorBoundary>
                  <Suspense fallback={<PageFallback />}>
                    <Routes>
                      <Route path="/" element={<Home lang="bn" />} />
                      <Route path="/en" element={<Home lang="en" />} />
                      <Route path="/education" element={<Education />} />
                      <Route path="/advocate-md-shah-alam" element={<AdvocatePage />} />
                      <Route path="/uttara-lawyer" element={<UttaraLawyerPage lang="en" />} />
                      <Route path="/bn/uttara-lawyer" element={<UttaraLawyerPage lang="bn" />} />
                      <Route path="/gulshan-lawyer" element={<LocalAreaLawyerPage areaKey="gulshan" lang="en" />} />
                      <Route path="/bn/gulshan-lawyer" element={<LocalAreaLawyerPage areaKey="gulshan" lang="bn" />} />
                      <Route path="/banani-lawyer" element={<LocalAreaLawyerPage areaKey="banani" lang="en" />} />
                      <Route path="/bn/banani-lawyer" element={<LocalAreaLawyerPage areaKey="banani" lang="bn" />} />
                      <Route path="/bashundhara-ra-lawyer" element={<LocalAreaLawyerPage areaKey="bashundhara" lang="en" />} />
                      <Route path="/bn/bashundhara-ra-lawyer" element={<LocalAreaLawyerPage areaKey="bashundhara" lang="bn" />} />
                      <Route path="/turag-lawyer" element={<LocalAreaLawyerPage areaKey="turag" lang="en" />} />
                      <Route path="/bn/turag-lawyer" element={<LocalAreaLawyerPage areaKey="turag" lang="bn" />} />
                      <Route path="/dakshinkhan-lawyer" element={<LocalAreaLawyerPage areaKey="dakshinkhan" lang="en" />} />
                      <Route path="/bn/dakshinkhan-lawyer" element={<LocalAreaLawyerPage areaKey="dakshinkhan" lang="bn" />} />
                      <Route path="/airport-lawyer" element={<LocalAreaLawyerPage areaKey="airport" lang="en" />} />
                      <Route path="/bn/airport-lawyer" element={<LocalAreaLawyerPage areaKey="airport" lang="bn" />} />
                      <Route path="/mirpur-lawyer" element={<LocalAreaLawyerPage areaKey="mirpur" lang="en" />} />
                      <Route path="/bn/mirpur-lawyer" element={<LocalAreaLawyerPage areaKey="mirpur" lang="bn" />} />

                      {/* Services (English) */}
                      <Route path="/services/criminal-lawyer" element={<CriminalLawyer />} />
                      <Route path="/services/divorce-lawyer" element={<DivorceLawyer />} />
                      <Route path="/services/land-lawyer" element={<LandLawyer />} />
                      <Route path="/services/bail-lawyer" element={<BailLawyer />} />
                      <Route path="/services/supreme-court-lawyer" element={<SupremeCourtLawyer />} />
                      <Route path="/services/tax-lawyer" element={<TaxLawyer />} />
                      <Route path="/services/company-corporate-lawyer" element={<CompanyCorporateLawyer />} />
                      <Route path="/services/nrb-property-registration" element={<DynamicServicePage slug="nrb-property-registration" lang="en" />} />
                      <Route path="/services/power-of-attorney-nrb" element={<DynamicServicePage slug="power-of-attorney-nrb" lang="en" />} />
                      <Route path="/services/police-clearance" element={<DynamicServicePage slug="police-clearance" lang="en" />} />
                      <Route path="/services/lawyer-dhaka" element={<DynamicServicePage slug="lawyer-dhaka" lang="en" />} />
                      <Route path="/services/property-lawyer-dhaka" element={<DynamicServicePage slug="property-lawyer-dhaka" lang="en" />} />
                      <Route path="/services/mutation-lawyer" element={<DynamicServicePage slug="mutation-lawyer" lang="en" />} />
                      <Route path="/services/divorce-lawyer-dhaka" element={<DynamicServicePage slug="divorce-lawyer-dhaka" lang="en" />} />
                      <Route path="/services/dlrms-land-record" element={<DynamicServicePage slug="dlrms-land-record" lang="en" />} />
                      <Route path="/services/bail-bond-surety" element={<DynamicServicePage slug="bail-bond-surety" lang="en" />} />
                      <Route path="/services/succession-certificate" element={<DynamicServicePage slug="succession-certificate" lang="en" />} />
                      <Route path="/services/settlement-certificate" element={<DynamicServicePage slug="settlement-certificate" lang="en" />} />
                      <Route path="/services/police-verification" element={<DynamicServicePage slug="police-verification" lang="en" />} />

                      {/* Services (Bengali) */}
                      <Route path="/bn/services/criminal-lawyer" element={<CriminalLawyerBn />} />
                      <Route path="/bn/services/divorce-lawyer" element={<DivorceLawyerBn />} />
                      <Route path="/bn/services/land-lawyer" element={<LandLawyerBn />} />
                      <Route path="/bn/services/bail-lawyer" element={<BailLawyerBn />} />
                      <Route path="/bn/services/supreme-court-lawyer" element={<SupremeCourtLawyerBn />} />
                      <Route path="/bn/services/tax-lawyer" element={<TaxLawyerBn />} />
                      <Route path="/bn/services/company-corporate-lawyer" element={<CompanyCorporateLawyerBn />} />
                      <Route path="/bn/services/nrb-property-registration" element={<DynamicServicePage slug="nrb-property-registration" lang="bn" />} />
                      <Route path="/bn/services/power-of-attorney-nrb" element={<DynamicServicePage slug="power-of-attorney-nrb" lang="bn" />} />
                      <Route path="/bn/services/police-clearance" element={<DynamicServicePage slug="police-clearance" lang="bn" />} />
                      <Route path="/bn/services/lawyer-dhaka" element={<DynamicServicePage slug="lawyer-dhaka" lang="bn" />} />
                      <Route path="/bn/services/property-lawyer-dhaka" element={<DynamicServicePage slug="property-lawyer-dhaka" lang="bn" />} />
                      <Route path="/bn/services/mutation-lawyer" element={<DynamicServicePage slug="mutation-lawyer" lang="bn" />} />
                      <Route path="/bn/services/divorce-lawyer-dhaka" element={<DynamicServicePage slug="divorce-lawyer-dhaka" lang="bn" />} />
                      <Route path="/bn/services/dlrms-land-record" element={<DynamicServicePage slug="dlrms-land-record" lang="bn" />} />
                      <Route path="/bn/services/bail-bond-surety" element={<DynamicServicePage slug="bail-bond-surety" lang="bn" />} />
                      <Route path="/bn/services/succession-certificate" element={<DynamicServicePage slug="succession-certificate" lang="bn" />} />
                      <Route path="/bn/services/settlement-certificate" element={<DynamicServicePage slug="settlement-certificate" lang="bn" />} />
                      <Route path="/bn/services/police-verification" element={<DynamicServicePage slug="police-verification" lang="bn" />} />

                      {/* Blog */}
                      <Route path="/blog" element={<Blog />} />
                      <Route path="/blog/page/:page" element={<Blog />} />
                      <Route path="/blog/topic/:topic" element={<Blog />} />
                      <Route path="/blog/:slug" element={<BlogPost />} />
                      <Route path="/nrb-legal-help" element={<NrbLegalHelp />} />

                      <Route path="/bn/blog" element={<BlogBn />} />
                      <Route path="/bn/blog/page/:page" element={<BlogBn />} />
                      <Route path="/bn/blog/topic/:topic" element={<BlogBn />} />
                      <Route path="/bn/blog/:slug" element={<BlogPostBn />} />

                      {/* Chamber Updates */}
                      <Route path="/updates" element={<UpdatesPage lang="en" />} />
                      <Route path="/bn/updates" element={<UpdatesPage lang="bn" />} />

                      {/* Contact page — English on /contact, Bengali on /bn/contact */}
                      <Route path="/contact" element={<ContactPage lang="en" />} />
                      <Route path="/bn/contact" element={<ContactPage lang="bn" />} />
                      <Route path="/en/contact" element={<ContactPage lang="en" />} />

                      {/* Google Review direct routes */}
                      <Route path="/review" element={<ReviewPage />} />
                      <Route path="/bn/review" element={<ReviewPage />} />
                      <Route path="/google-review" element={<ReviewPage />} />

                      {/* Legal pages (AdSense compliance) */}
                      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                      <Route path="/terms" element={<TermsConditions />} />
                      <Route path="/terms-of-service" element={<TermsConditions />} />

                      {/* 404 — localized explicit & fallback routes */}
                      <Route path="/404" element={<NotFound />} />
                      <Route path="/bn/404" element={<NotFound />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                  </ChunkErrorBoundary>
                </Layout>
              } />
            </Routes>
          </Router>
        </ThemeProvider>
      </HelmetProvider>
      <SpeedInsights />
      <Analytics />
    </>
  );
}

export default App;
