import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PageLayout } from './components/layout/PageLayout';
import { HomePage } from './pages/HomePage';
import { AboutUsPage } from './pages/AboutUsPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { PricingPage } from './pages/PricingPage';
import { TermsOfUsePage } from './pages/TermsOfUsePage';
import { RegisterLoginPage } from './pages/RegisterLoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { PracticeRoomPage } from './pages/PracticeRoomPage';

export function App() {
  return (
    <BrowserRouter>
      <PageLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/terms" element={<TermsOfUsePage />} />
          <Route path="/register-login" element={<RegisterLoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/practice-room" element={<PracticeRoomPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageLayout>
    </BrowserRouter>
  );
}

export default App;
