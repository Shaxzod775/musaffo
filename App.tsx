import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSolution } from './components/ProblemSolution';
import { AppDemo } from './components/AppDemo';
import { TechnicalImplementation } from './components/TechnicalImplementation';
import { Team } from './components/Team';
import { Roadmap } from './components/Roadmap';
import { LazySection } from './components/LazySection';
import { Demo } from './components/Demo';

function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <main>
        <Hero />

        <LazySection>
          <ProblemSolution />
        </LazySection>

        <LazySection>
          <AppDemo />
        </LazySection>

        <LazySection>
          <Team />
        </LazySection>

        <LazySection>
          <Roadmap />
        </LazySection>

        <LazySection>
          <TechnicalImplementation />
        </LazySection>
      </main>

      <footer className="bg-slate-900 py-12 text-center text-slate-400">
        <div className="container mx-auto px-6">
          <p className="text-sm mb-4">
            {t('footer.hackathon').split('AI500 Hackathon')[0]}
            <span className="font-semibold text-white">AI500 Hackathon</span>
          </p>
          <p className="text-xs opacity-60">
            © {new Date().getFullYear()} {t('footer.copyright')}
          </p>
        </div>
      </footer>
    </>
  );
}

function AppContent() {
  return (
    <div className="min-h-screen bg-white selection:bg-sky-100 selection:text-sky-900 font-inter">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/demo" element={<Demo />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;