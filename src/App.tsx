import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PrintResume } from './components/PrintResume';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { LensProvider } from './context/LensContext';
import { ThemeProvider } from './context/ThemeContext';
import { AboutPage } from './pages/AboutPage';
import { ArticlePage } from './pages/ArticlePage';
import { HomePage } from './pages/HomePage';

function ScrollToTopOnPathChange() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <a className="skip-link no-print" href="#main-content">
        {t.skipToMain}
      </a>
      <Header />
      <ScrollToTopOnPathChange />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/log/:slug" element={<ArticlePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <PrintResume />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <LensProvider>
            <AppShell />
          </LensProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
