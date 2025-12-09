import React from 'react';
import { TeamMember } from '../types';
import { Linkedin, Github, Briefcase, Heart, Users, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const team: TeamMember[] = [
   { name: "Артем Панферов", role: "Product Manager", skills: "Product Strategy, User Research, Roadmap Planning", image: "/media/Артем Панферов-compressed.jpeg", linkedin: "https://www.linkedin.com/in/arpanferov/" },
   { name: "Анастасия Маркова", role: "UX/UI Designer, Front-End", skills: "Figma, React, CSS, User Interface Design", image: "/media/Анастасия Маркова.jpeg", linkedin: "https://www.linkedin.com/in/anastasiya-markova-1b0608258/" },
   { name: "Павел Панферов", role: "FullStack Developer (TeamLead)", skills: "React, Node.js, TypeScript, System Architecture", image: "/media/Павел-compressed.jpeg", linkedin: "https://www.linkedin.com/in/pavel-panferov-5541a8260/" },
   { name: "Сергей Кажаралиев", role: "Business Analyst", skills: "Business Strategy, Data Analysis, Requirements Engineering", image: "/media/Sergey Kazharaliev-compressed.jpeg", linkedin: "https://www.linkedin.com/company/ai-labor%D0%B0tory/posts/?feedView=all" },
   { name: "Шахзод Усманов", role: "Backend Developer", skills: "Python, Django, PostgreSQL, API Development", image: "/media/Шахзод усманов.jpeg", github: "https://github.com/Shaxzod775" },
];

export const Team: React.FC = () => {
   const { t } = useLanguage();

   return (
      <section className="py-20 bg-white" id="team">
         <div className="container mx-auto px-6">
            {/* Section 2: Team Details */}
            <div className="mb-20">
               <span className="text-indigo-500 font-bold tracking-wider uppercase text-2xl mb-4 block text-center">{t('team.sectionNumber')}</span>
               <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900 section-header">
                  {t('team.title')} <span className="gradient-text">{t('team.titleHighlight')}</span>
               </h2>

               <div className="max-w-6xl mx-auto">
                  {/* First row - 3 members */}
                  <div className="grid md:grid-cols-3 gap-8 mb-8">
                     {team.slice(0, 3).map((member, idx) => (
                        <div key={idx} className="bg-slate-50 rounded-3xl p-6 text-center border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                           <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-md group-hover:border-sky-200 transition-colors">
                              <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                           </div>
                           <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                           <p className="text-sky-600 font-medium mb-3">{member.role}</p>

                           <div className="bg-white rounded-xl p-3 mb-6 shadow-sm border border-slate-100">
                              <p className="text-xs text-slate-500 font-medium">{t('team.skills')}</p>
                              <p className="text-sm text-slate-700">{member.skills}</p>
                           </div>

                           <div className="flex justify-center gap-4 text-slate-400">
                              {member.linkedin && (
                                 <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
                                    <Linkedin size={20} />
                                 </a>
                              )}
                              {member.github && (
                                 <a href={member.github} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">
                                    <Github size={20} />
                                 </a>
                              )}
                           </div>
                        </div>
                     ))}
                  </div>

                  {/* Second row - 2 members centered */}
                  <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                     {team.slice(3, 5).map((member, idx) => (
                        <div key={idx + 3} className="bg-slate-50 rounded-3xl p-6 text-center border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                           <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-md group-hover:border-sky-200 transition-colors">
                              <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                           </div>
                           <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                           <p className="text-sky-600 font-medium mb-3">{member.role}</p>

                           <div className="bg-white rounded-xl p-3 mb-6 shadow-sm border border-slate-100">
                              <p className="text-xs text-slate-500 font-medium">{t('team.skills')}</p>
                              <p className="text-sm text-slate-700">{member.skills}</p>
                           </div>

                           <div className="flex justify-center gap-4 text-slate-400">
                              {member.linkedin && (
                                 <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
                                    <Linkedin size={20} />
                                 </a>
                              )}
                              {member.github && (
                                 <a href={member.github} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">
                                    <Github size={20} />
                                 </a>
                              )}
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="text-center mt-6">
                  <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-4 py-2 rounded-full border border-green-200">
                     {t('team.registered')}
                  </span>
               </div>
            </div>

            {/* Section 3: Why Us */}
            <div className="mt-20">
               <span className="text-sky-500 font-bold tracking-wider uppercase text-2xl mb-4 block text-center">{t('whyUs.sectionNumber')}</span>
               <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden text-center md:text-left">
                  {/* Decor */}
                  <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/20 rounded-full blur-[100px] pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-500/20 rounded-full blur-[100px] pointer-events-none"></div>

                  <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                     <div className="md:w-1/2">
                        <h3 className="text-3xl font-bold text-white mb-6">
                           {t('whyUs.title')}
                        </h3>
                        <p className="text-slate-300 text-lg leading-relaxed mb-6">
                           {t('whyUs.description')}
                        </p>
                        <div className="flex flex-wrap gap-3">
                           <span className="bg-white/10 backdrop-blur text-white px-4 py-2 rounded-lg text-sm font-medium border border-white/10">{t('whyUs.tags.experience')}</span>
                           <span className="bg-white/10 backdrop-blur text-white px-4 py-2 rounded-lg text-sm font-medium border border-white/10">{t('whyUs.tags.eco')}</span>
                           <span className="bg-white/10 backdrop-blur text-white px-4 py-2 rounded-lg text-sm font-medium border border-white/10">{t('whyUs.tags.media')}</span>
                        </div>
                     </div>

                     <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                        <div className="bg-white/5 backdrop-blur border border-white/10 p-5 rounded-2xl">
                           <Briefcase className="text-sky-400 mb-3" size={24} />
                           <h4 className="text-white font-bold mb-1">{t('whyUs.experience.title')}</h4>
                           <p className="text-slate-400 text-sm">{t('whyUs.experience.description')}</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur border border-white/10 p-5 rounded-2xl">
                           <Heart className="text-red-400 mb-3" size={24} />
                           <h4 className="text-white font-bold mb-1">{t('whyUs.connection.title')}</h4>
                           <p className="text-slate-400 text-sm">{t('whyUs.connection.description')}</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur border border-white/10 p-5 rounded-2xl">
                           <Users className="text-purple-400 mb-3" size={24} />
                           <h4 className="text-white font-bold mb-1">{t('whyUs.media.title')}</h4>
                           <p className="text-slate-400 text-sm">{t('whyUs.media.description')}</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur border border-white/10 p-5 rounded-2xl">
                           <Globe className="text-green-400 mb-3" size={24} />
                           <h4 className="text-white font-bold mb-1">{t('whyUs.vision.title')}</h4>
                           <p className="text-slate-400 text-sm">{t('whyUs.vision.description')}</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};