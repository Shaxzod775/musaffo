import React, { useState, useEffect } from 'react';
import { AlertTriangle, CloudFog, HeartPulse, ShieldCheck, Wallet, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { TopCitiesAQI } from './TopCitiesAQI';
import { ImageModal } from './ImageModal';
import { SlotCounter } from './SlotCounter';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'https://musaffo-backend-266356020989.us-central1.run.app';

export const ProblemSolution: React.FC = () => {
  const { t } = useLanguage();
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null);
  const [tashkentAQI, setTashkentAQI] = useState<number>(0); // Start at 0 for animation

  useEffect(() => {
    const fetchTashkentAQI = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/air-quality`);
        if (response.ok) {
          const data = await response.json();
          const tashkent = data.find((city: any) => city.city === 'Tashkent');
          if (tashkent) {
            setTashkentAQI(tashkent.aqi);
          }
        }
      } catch (error) {
        console.error('Error fetching Tashkent AQI:', error);
        // Fallback
        setTashkentAQI(247);
      }
    };

    fetchTashkentAQI();
    const interval = setInterval(fetchTashkentAQI, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="problem" className="py-20 bg-white">
      <div className="container mx-auto px-6">

        {/* Section 1: Problem */}
        <div className="mb-24">
          <span className="text-red-500 font-bold tracking-wider uppercase text-2xl mb-4 block">{t('problem.sectionNumber')}</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-slate-900 section-header">
            {t('problem.title')} <span className="text-red-500">{t('problem.titleHighlight')}</span>
          </h2>

          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/2 w-full space-y-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
                <img src="/media/dirty_city.jpg" alt="Smog in city" className="w-full h-[400px] object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div className="inline-flex items-center gap-2 bg-red-500/20 backdrop-blur-md border border-red-500/50 rounded-lg px-3 py-1 text-red-200 text-xs font-bold uppercase w-fit mb-2">
                    {t('problem.aqiLabel')}
                  </div>
                  <div className="text-white flex items-center gap-3">
                    <SlotCounter value={tashkentAQI} duration={2000} delay={300} color="bg-transparent" />
                    <span className="text-5xl font-bold">AQI</span>
                  </div>
                  <div className="text-red-300 font-medium text-lg mt-1">{t('problem.aqiStatus')}</div>
                </div>
              </div>

              {/* Top Cities AQI Ranking */}
              <TopCitiesAQI />
            </div>
            <div className="lg:w-1/2">
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                <strong>{t('problem.sphere')}</strong> {t('problem.sphereValue')}
              </p>
              <p className="text-lg text-slate-600 mb-6">
                {t('problem.description')}
              </p>

              <div className="grid gap-4">
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-red-50 border border-red-100 transition-colors hover:bg-red-100/50">
                  <CloudFog className="text-red-500 shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">{t('problem.threat.title')}</h3>
                    <p className="text-slate-600 mt-1">
                      {t('problem.threat.description')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-orange-50 border border-orange-100 transition-colors hover:bg-orange-100/50">
                  <AlertTriangle className="text-orange-500 shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">{t('problem.inaction.title')}</h3>
                    <p className="text-slate-600 mt-1">
                      {t('problem.inaction.description')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 1: Solution */}
        <div id="solution">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sky-500 font-bold tracking-wider uppercase text-2xl mb-4 block">{t('solution.sectionNumber')}</span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900 section-header">
              {t('solution.title')} <span className="gradient-text">{t('solution.titleHighlight')}</span>
            </h2>
            <p className="text-xl text-slate-600">
              {t('solution.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="relative p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:shadow-xl hover:bg-white transition-all duration-300 group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-100 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity"></div>
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative z-10">
                <Wallet className="text-sky-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{t('solution.fund.title')}</h3>
              <p className="text-slate-600 relative z-10 text-sm leading-relaxed">
                {t('solution.fund.description')}
              </p>
            </div>

            {/* Card 2 */}
            <div className="relative p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:shadow-xl hover:bg-white transition-all duration-300 group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity"></div>
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative z-10">
                <ShieldCheck className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{t('solution.marketplace.title')}</h3>
              <p className="text-slate-600 relative z-10 text-sm leading-relaxed">
                {t('solution.marketplace.description')}
              </p>
            </div>

            {/* Card 3 */}
            <div className="relative p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:shadow-xl hover:bg-white transition-all duration-300 group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity"></div>
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative z-10">
                <HeartPulse className="text-indigo-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{t('solution.monitoring.title')}</h3>
              <p className="text-slate-600 relative z-10 text-sm leading-relaxed">
                {t('solution.monitoring.description')}
              </p>
            </div>
          </div>

          {/* Ecosystem Funding Sources */}
          <div className="mt-20">
            <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900">
              {t('solution.fundingSources.title')} <span className="gradient-text">{t('solution.fundingSources.titleHighlight')}</span>
            </h3>

            <div className="flex flex-col gap-8 max-w-4xl mx-auto">
              {/* App Donations */}
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 hover:scale-105 transition-transform duration-300 cursor-pointer"
                onClick={() => setModalImage({ src: "/app_donations.jpg", alt: t('solution.fundingSources.userDonations.title') })}>
                <img
                  src="/app_donations.jpg"
                  alt={t('solution.fundingSources.userDonations.title')}
                  className="w-full h-auto"
                />
                <div className="p-6 bg-white">
                  <h4 className="font-bold text-lg text-slate-900 mb-2">{t('solution.fundingSources.userDonations.title')}</h4>
                  <p className="text-slate-600 text-sm">{t('solution.fundingSources.userDonations.description')}</p>
                </div>
              </div>

              {/* Company Incentives */}
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 hover:scale-105 transition-transform duration-300 cursor-pointer"
                onClick={() => setModalImage({ src: '/company_incentives.jpg', alt: t('solution.fundingSources.businessContributions.title') })}>
                <img
                  src="/company_incentives.jpg"
                  alt={t('solution.fundingSources.businessContributions.title')}
                  className="w-full h-auto"
                />
                <div className="p-6 bg-white">
                  <h4 className="font-bold text-lg text-slate-900 mb-2">{t('solution.fundingSources.businessContributions.title')}</h4>
                  <p className="text-slate-600 text-sm">{t('solution.fundingSources.businessContributions.description')}</p>
                </div>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-slate-500 text-sm italic">
                💎 {t('solution.fundingSources.transparency')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {modalImage && (
        <ImageModal
          src={modalImage.src}
          alt={modalImage.alt}
          onClose={() => setModalImage(null)}
        />
      )}
    </section>
  );
};