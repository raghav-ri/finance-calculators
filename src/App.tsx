import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { GratuityPage } from './pages/GratuityPage';
import { HomeLoanEmiPage } from './pages/HomeLoanEmiPage';
import { PpfPage } from './pages/PpfPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { StepUpSipPage } from './pages/StepUpSipPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<StepUpSipPage />} />
        <Route path="/step-up-sip" element={<StepUpSipPage />} />
        <Route path="/home-loan-emi" element={<HomeLoanEmiPage />} />
        <Route path="/ppf" element={<PpfPage />} />
        <Route path="/gratuity" element={<GratuityPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/disclaimer" element={<DisclaimerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
