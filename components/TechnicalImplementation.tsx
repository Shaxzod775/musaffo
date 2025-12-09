import React from 'react';
import { Database, Layout, Server, Brain, Cpu, Layers } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const TechnicalImplementation: React.FC = () => {
   const { t } = useLanguage();

   return (
      <section id="tech" className="py-20 bg-white">
         <div className="container mx-auto px-6">
            <span className="text-violet-500 font-bold tracking-wider uppercase text-2xl mb-4 block text-center">{t('technicalImplementation.sectionLabel')}</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-slate-900 section-header text-center">
               {t('technicalImplementation.mainTitle')}
            </h2>

            <div className="grid md:grid-cols-2 gap-12">
               {/* Left: Approach & Stack */}
               <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                     <Layers className="text-violet-500" /> {t('technicalImplementation.stackAndArchitecture.title')}
                  </h3>

                  <div className="space-y-6">
                     <div className="flex gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                           <Layout className="text-sky-600" />
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-800">{t('technicalImplementation.stackAndArchitecture.frontend.title')}</h4>
                           <p className="text-sm text-slate-600">{t('technicalImplementation.stackAndArchitecture.frontend.description')}</p>
                        </div>
                     </div>

                     <div className="flex gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                           <Server className="text-green-600" />
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-800">{t('technicalImplementation.stackAndArchitecture.backend.title')}</h4>
                           <p className="text-sm text-slate-600">{t('technicalImplementation.stackAndArchitecture.backend.description')}</p>
                        </div>
                     </div>

                     <div className="flex gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                           <Database className="text-indigo-600" />
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-800">{t('technicalImplementation.stackAndArchitecture.dataIntegration.title')}</h4>
                           <p className="text-sm text-slate-600">{t('technicalImplementation.stackAndArchitecture.dataIntegration.description')}</p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Right: AI Usage */}
               <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl"></div>

                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10">
                     <Brain className="text-violet-400" /> {t('technicalImplementation.aiUsage.title')}
                  </h3>

                  <div className="space-y-6 relative z-10">
                     <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/10">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-bold text-violet-200">{t('technicalImplementation.aiUsage.healthAdvisor.title')}</h4>
                           <Cpu size={16} className="text-violet-400" />
                        </div>
                        <p className="text-sm text-slate-300">
                           {t('technicalImplementation.aiUsage.healthAdvisor.description')}
                        </p>
                     </div>

                     <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/10">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-bold text-violet-200">{t('technicalImplementation.aiUsage.pollutionVision.title')}</h4>
                           <Cpu size={16} className="text-violet-400" />
                        </div>
                        <p className="text-sm text-slate-300">
                           {t('technicalImplementation.aiUsage.pollutionVision.description')}
                        </p>
                     </div>

                     <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/10">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-bold text-violet-200">{t('technicalImplementation.aiUsage.smartNewsFeed.title')}</h4>
                           <Cpu size={16} className="text-violet-400" />
                        </div>
                        <p className="text-sm text-slate-300">
                           {t('technicalImplementation.aiUsage.smartNewsFeed.description')}
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};