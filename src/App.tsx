import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/global/Layout';
import { HomePage } from './pages/HomePage';
import { WebsiteDevelopmentPage } from './pages/WebsiteDevelopmentPage';
import { GoogleMetaAdsPage } from './pages/GoogleMetaAdsPage';
import { EmailMarketingPage } from './pages/EmailMarketingPage';
import { ContentMarketingPage } from './pages/ContentMarketingPage';
import { DigitalMarketingBudgetPage } from './pages/DigitalMarketingBudgetPage';
import { SeoComingSoonPage } from './pages/SeoComingSoonPage';
import { CalculatorsHubPage } from './pages/CalculatorsHubPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/services/website-development"
            element={<WebsiteDevelopmentPage />}
          />
          <Route
            path="/services/google-meta-ads"
            element={<GoogleMetaAdsPage />}
          />
          <Route
            path="/services/email-marketing"
            element={<EmailMarketingPage />}
          />
          <Route
            path="/services/content-marketing"
            element={<ContentMarketingPage />}
          />
          <Route
            path="/services/digital-marketing-budget"
            element={<DigitalMarketingBudgetPage />}
          />
          <Route path="/services/seo" element={<SeoComingSoonPage />} />
          <Route path="/calculators" element={<CalculatorsHubPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
