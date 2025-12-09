import React from 'react';
import { ArrowRight, Wind, HeartPulse } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-sky-200/40 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-green-200/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-6 z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
          <span className="text-sm font-medium text-slate-600">{t('hero.hackathon')}</span>
        </div>

        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          <span className="gradient-text">{t('hero.title')}</span>
          <br />
          <span className="text-slate-800">{t('hero.tagline')}</span>
        </h1>

        <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed">
          {t('hero.description')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#problem" className="px-8 py-4 bg-slate-900 text-white rounded-full font-semibold shadow-lg hover:bg-slate-800 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2">
            {t('hero.ctaButton')} <ArrowRight size={20} />
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 md:gap-16 text-slate-500 max-w-lg mx-auto border-t border-slate-200 pt-8">
          <div className="flex flex-col items-center gap-2">
             <Wind className="text-sky-500" size={32} />
             <span className="text-sm md:text-base font-medium">{t('hero.categories.ecology')}</span>
          </div>
          <div className="flex flex-col items-center gap-2">
             <HeartPulse className="text-red-500" size={32} />
             <span className="text-sm md:text-base font-medium">{t('hero.categories.health')}</span>
          </div>
        </div>
      </div>
    </section>
  );
};