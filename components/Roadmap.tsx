import React from 'react';
import { RoadmapItem } from '../types';
import { Check, Clock, Rocket, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const roadmapData: RoadmapItem[] = [
   { stage: 'Idea', title: "conceptAnalysis", description: "conceptAnalysisDesc", date: "26 Ноя", active: true },
   { stage: 'Prototype', title: "hackathonPrototype", description: "hackathonPrototypeDesc", date: "30 Ноя", active: true },
   { stage: 'MVP', title: "dataIntegration", description: "dataIntegrationDesc", date: "Дек 2025", active: false },
   { stage: 'Launched', title: "pilotLaunch", description: "pilotLaunchDesc", date: "Q1 2025", active: false },
];

export const Roadmap: React.FC = () => {
   const { t } = useLanguage();

   return (
      <section className="py-20 bg-slate-50" id="roadmap">
         <div className="container mx-auto px-6">
            <span className="text-green-500 font-bold tracking-wider uppercase text-2xl mb-4 block text-center">{t('roadmap.sectionLabel')}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-slate-900 section-header">
               {t('roadmap.mainTitle')}
            </h2>

            <div className="flex justify-center mb-12">
               <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-md border border-slate-100">
                  <span className="text-slate-600 font-medium">{t('roadmap.currentStage')}</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                     {t('roadmap.stages.prototype.title')}
                  </span>
               </div>
            </div>

            <div className="max-w-3xl mx-auto">
               {roadmapData.map((item, index) => {
                  const titleKey = item.title;
                  const descKey = item.description;

                  return (
                     <div key={index} className="relative pl-12 pb-12 last:pb-0 group">
                        {/* Connector Line */}
                        {index !== roadmapData.length - 1 && (
                           <div className={`absolute left-[19px] top-8 w-1 h-full ${item.active ? 'bg-gradient-to-b from-green-500 to-green-300' : 'bg-slate-200'}`}></div>
                        )}

                        {/* Status Icon */}
                        <div className={`absolute left-0 top-0 w-10 h-10 rounded-full border-4 border-slate-50 flex items-center justify-center z-10 transition-transform group-hover:scale-110 ${item.stage === 'Prototype'
                              ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30 ring-4 ring-sky-100'
                              : item.active
                                 ? 'bg-green-500 text-white'
                                 : 'bg-slate-200 text-slate-400'
                           }`}>
                           {item.stage === 'Prototype' ? <Target size={18} /> : item.active ? <Check size={18} /> : <Rocket size={18} />}
                        </div>

                        {/* Content Card */}
                        <div className={`bg-white p-6 rounded-2xl border transition-all duration-300 ${item.stage === 'Prototype'
                              ? 'border-sky-500 shadow-xl shadow-sky-500/10 scale-105'
                              : item.active
                                 ? 'border-green-200 shadow-md'
                                 : 'border-slate-100 hover:border-slate-300'
                           }`}>
                           <div className="flex justify-between items-start mb-2">
                              <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md ${item.stage === 'Prototype' ? 'bg-sky-100 text-sky-700' :
                                    item.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                                 }`}>
                                 {item.stage}
                              </span>
                              <span className="text-sm text-slate-400 font-mono flex items-center gap-1">
                                 <Clock size={12} /> {item.date}
                              </span>
                           </div>
                           <h3 className="text-lg font-bold text-slate-800 mb-2">{t(`roadmap.stages.${titleKey}.title`)}</h3>
                           <p className="text-slate-600 text-sm">{t(`roadmap.stages.${titleKey}.description`)}</p>
                        </div>
                     </div>
                  );
               })}
            </div>
         </div>
      </section>
   );
};