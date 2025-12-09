import React, { useState } from 'react';
import { Home, ShoppingBag, Users, Bell, Search, Leaf, Wind, Plus, MapPin } from 'lucide-react';
import { MarketItem, Initiative } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const marketItems: MarketItem[] = [
  {
    id: 1,
    name: "Xiaomi Air Purifier 4",
    price: "2 500 000 UZS",
    contribution: "125 000 в Фонд",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Набор масок N95",
    price: "150 000 UZS",
    contribution: "15 000 в Фонд",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400&auto=format&fit=crop"
  },
];

const initiatives: Initiative[] = [
  { id: 1, title: "1000 Чинар в Чиланзаре", votes: 1240, goal: 2000, category: "Посадка" },
  { id: 2, title: "Фильтры для школы №142", votes: 856, goal: 1000, category: "Здоровье" },
];

export const AppDemo: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'home' | 'market' | 'social'>('home');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <section id="demo" className="py-20 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Description Side */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <span className="text-sky-500 font-bold tracking-wider uppercase text-2xl mb-4 block">{t('appDemo.sectionTitle')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">
              {t('appDemo.mainTitle').split(' ').slice(0, 2).join(' ')} <span className="gradient-text">{t('appDemo.mainTitle').split(' ').slice(2).join(' ')}</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              {t('appDemo.description')}
            </p>

            <div className="space-y-6">
              <div
                className={`p-6 rounded-xl border transition-all cursor-pointer ${activeTab === 'home' ? 'border-sky-500 bg-sky-50 shadow-md' : 'border-slate-200 bg-white hover:bg-slate-50'}`}
                onClick={() => setActiveTab('home')}
              >
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Wind className="text-sky-500" /> {t('appDemo.dashboard.title')}
                </h3>
                <p className="text-sm text-slate-500">{t('appDemo.dashboard.description')}</p>
              </div>

              <div
                className={`p-6 rounded-xl border transition-all cursor-pointer ${activeTab === 'market' ? 'border-green-500 bg-green-50 shadow-md' : 'border-slate-200 bg-white hover:bg-slate-50'}`}
                onClick={() => setActiveTab('market')}
              >
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <ShoppingBag className="text-green-500" /> {t('appDemo.marketplace.title')}
                </h3>
                <p className="text-sm text-slate-500">{t('appDemo.marketplace.description')}</p>
              </div>

              <div
                className={`p-6 rounded-xl border transition-all cursor-pointer ${activeTab === 'social' ? 'border-indigo-500 bg-indigo-50 shadow-md' : 'border-slate-200 bg-white hover:bg-slate-50'}`}
                onClick={() => setActiveTab('social')}
              >
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Users className="text-indigo-500" /> {t('appDemo.community.title')}
                </h3>
                <p className="text-sm text-slate-500">{t('appDemo.community.description')}</p>
              </div>
            </div>
          </div>

          {/* Phone Simulation Side */}
          <div className="lg:w-1/2 order-1 lg:order-2 flex justify-center">
            <div className="relative w-[340px] h-[680px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-4 border-slate-800 ring-4 ring-slate-200/50">
              {/* Phone Frame Details */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-20"></div>

              {/* Screen Content */}
              <div className="w-full h-full bg-slate-50 rounded-[2.2rem] overflow-hidden relative flex flex-col font-sans">

                {/* App Header */}
                <div className="bg-white/80 backdrop-blur-md sticky top-0 z-10 p-4 pt-10 flex justify-between items-center border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg gradient-text tracking-tight">Musaffo</span>
                  </div>
                  <div className="relative">
                    <Bell size={20} className="text-slate-600" />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                  </div>
                </div>

                {/* Scrollable Body */}
                <div className="flex-1 overflow-y-auto hide-scrollbar pb-20">

                  {/* HOME TAB */}
                  {activeTab === 'home' && (
                    <div className="p-4 space-y-6">
                      {/* AQI Widget */}
                      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-yellow-400 to-red-500"></div>
                        <div className="flex items-center justify-center gap-1 text-slate-500 text-sm font-medium mb-4">
                          <MapPin size={14} /> {t('appDemo.locationAndAqi.city')}
                        </div>

                        <div className="relative w-40 h-40 mx-auto mb-4 flex items-center justify-center">
                          <div className="absolute inset-0 border-8 border-slate-100 rounded-full"></div>
                          <div className="absolute inset-0 border-8 border-orange-400 rounded-full border-t-transparent border-l-transparent -rotate-45 transition-all duration-1000"></div>
                          <div className="text-center">
                            <span className="block text-4xl font-bold text-slate-800">112</span>
                            <span className="text-xs text-orange-500 font-bold uppercase">{t('appDemo.locationAndAqi.level')}</span>
                          </div>
                        </div>
                        <div className="bg-orange-50 text-orange-700 text-xs py-2 px-3 rounded-xl inline-flex items-center gap-2 border border-orange-100">
                          <span className="text-lg">😷</span> {t('appDemo.locationAndAqi.warning')}
                        </div>
                      </div>

                      {/* Fund Widget */}
                      <div className="bg-gradient-to-br from-sky-500 to-green-500 rounded-3xl p-6 text-white shadow-lg shadow-green-500/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                        <div className="flex justify-between items-start mb-6 relative z-10">
                          <div>
                            <p className="text-sky-100 text-xs font-medium uppercase tracking-wide">{t('appDemo.fundBalance.title')}</p>
                            <h3 className="text-2xl font-bold mt-1">1.2 {t('appDemo.fundBalance.unit')}</h3>
                          </div>
                          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                            <Leaf size={20} />
                          </div>
                        </div>
                        <div className="space-y-2 relative z-10">
                          <div className="flex justify-between text-xs text-sky-100 font-medium">
                            <span>{t('appDemo.fundBalance.goal')}</span>
                            <span>68%</span>
                          </div>
                          <div className="w-full bg-black/10 rounded-full h-2">
                            <div className="bg-white rounded-full h-2 w-[68%] shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
                          </div>
                        </div>
                        <button className="w-full mt-6 bg-white text-green-600 font-bold py-3 rounded-xl shadow-sm active:scale-95 transition-transform" onClick={() => showToast("Интеграция с Click/Agrobank API")}>
                          {t('appDemo.fundBalance.contributeButton')}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* MARKET TAB */}
                  {activeTab === 'market' && (
                    <div className="p-4 space-y-4">
                      <div className="bg-slate-100 p-3 rounded-xl flex gap-2 mb-4 items-center">
                        <Search className="text-slate-400 ml-1" size={18} />
                        <input type="text" placeholder={t('appDemo.marketplace.searchPlaceholder')} className="bg-transparent text-sm w-full outline-none text-slate-700 placeholder:text-slate-400" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {marketItems.map(item => (
                          <div key={item.id} className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow">
                            <div className="aspect-square bg-slate-50 rounded-xl mb-3 flex items-center justify-center text-4xl overflow-hidden relative group">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                              <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">{t('appDemo.marketplace.ecoLabel')}</div>
                            </div>
                            <h4 className="font-semibold text-sm mb-1 leading-tight text-slate-800">{item.name}</h4>
                            <p className="text-xs text-slate-500 mb-2 font-medium">{item.price}</p>
                            <div className="mt-auto">
                              <div className="text-[10px] text-green-600 bg-green-50 px-2 py-1 rounded-md mb-2 inline-block font-medium border border-green-100">
                                {item.contribution}
                              </div>
                              <button
                                className="w-full py-2 bg-slate-900 text-white text-xs rounded-lg font-medium active:scale-95 transition-transform"
                                onClick={() => showToast(`${t('appDemo.marketplace.buyButton')}! +${item.contribution}`)}
                              >
                                {t('appDemo.marketplace.buyButton')}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SOCIAL TAB */}
                  {activeTab === 'social' && (
                    <div className="p-4 space-y-4">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-bold text-slate-800">{t('appDemo.community.activeInitiatives')}</h3>
                        <button className="text-xs text-sky-600 font-medium hover:underline">{t('appDemo.community.allButton')}</button>
                      </div>

                      {initiatives.map(init => (
                        <div key={init.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                              {init.category === 'Посадка' ? t('appDemo.categories.planting') : t('appDemo.categories.health')}
                            </span>
                          </div>
                          <h4 className="font-bold text-slate-800 mb-3">{init.title}</h4>
                          <div className="flex items-center justify-between text-sm text-slate-500 mb-3 font-medium">
                            <span>{init.votes} {t('appDemo.community.votesLabel')}</span>
                            <span>{t('appDemo.community.goalLabel')}: {init.goal}</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-1.5 mb-4">
                            <div className="bg-indigo-500 rounded-full h-1.5 transition-all duration-1000" style={{ width: `${(init.votes / init.goal) * 100}%` }}></div>
                          </div>
                          <button
                            className="w-full py-2 border border-indigo-500 text-indigo-600 text-sm rounded-xl font-medium hover:bg-indigo-50 active:scale-95 transition-all"
                            onClick={() => showToast(t('appDemo.community.voteButton') + "!")}
                          >
                            {t('appDemo.community.voteButton')}
                          </button>
                        </div>
                      ))}

                      <button className="w-full py-4 mt-4 border-2 border-dashed border-slate-300 rounded-2xl text-slate-400 flex flex-col items-center justify-center gap-2 hover:border-slate-400 hover:text-slate-500 transition-colors bg-slate-50">
                        <Plus size={24} />
                        <span className="text-sm font-medium">{t('appDemo.community.reportButton')}</span>
                      </button>
                    </div>
                  )}

                </div>

                {/* Bottom Nav */}
                <div className="absolute bottom-0 left-0 w-full bg-white border-t border-slate-100 p-4 pb-6 flex justify-around items-center z-10">
                  <button
                    onClick={() => setActiveTab('home')}
                    className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-sky-500' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <Home size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">{t('appDemo.navigation.home')}</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('market')}
                    className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'market' ? 'text-green-500' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <ShoppingBag size={24} strokeWidth={activeTab === 'market' ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">{t('appDemo.navigation.market')}</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('social')}
                    className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'social' ? 'text-indigo-500' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <Users size={24} strokeWidth={activeTab === 'social' ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">{t('appDemo.navigation.community')}</span>
                  </button>
                </div>

                {/* Toast Notification */}
                {toast && (
                  <div className="absolute top-24 left-1/2 transform -translate-x-1/2 bg-slate-800/95 text-white text-xs px-4 py-2 rounded-full shadow-xl animate-fade-in-down z-50 whitespace-nowrap backdrop-blur-sm">
                    {toast}
                  </div>
                )}

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};