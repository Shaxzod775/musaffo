import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const FundingSources: React.FC = () => {
    const { t } = useLanguage();

    return (
        <section className="py-8 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
                    {t('solution.fundingSources.title')}{' '}
                    <span className="gradient-text">{t('solution.fundingSources.titleHighlight')}</span>
                </h2>

                <div className="grid md:grid-cols-3 gap-4 mt-6">
                    {/* User Donations */}
                    <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow group">
                        <div className="aspect-video overflow-hidden">
                            <img
                                src="/app_donations.jpg"
                                alt={t('solution.fundingSources.userDonations.title')}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold mb-2 text-slate-900">
                                {t('solution.fundingSources.userDonations.title')}
                            </h3>
                            <p className="text-sm text-slate-600 leading-snug">
                                {t('solution.fundingSources.userDonations.description')}
                            </p>
                        </div>
                    </div>

                    {/* Business Contributions - Product Sales */}
                    <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow group">
                        <div className="aspect-video overflow-hidden">
                            <img
                                src="/company_incentives.jpg"
                                alt={t('solution.fundingSources.businessContributions.title')}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold mb-2 text-slate-900">
                                {t('solution.fundingSources.businessContributions.title')}
                            </h3>
                            <p className="text-sm text-slate-600 leading-snug">
                                {t('solution.fundingSources.businessContributions.description')}
                            </p>
                        </div>
                    </div>

                    {/* Sponsors */}
                    <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow group">
                        <div className="aspect-video overflow-hidden">
                            <img
                                src="/sponsors.jpg"
                                alt={t('solution.fundingSources.sponsors.title')}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold mb-2 text-slate-900">
                                {t('solution.fundingSources.sponsors.title')}
                            </h3>
                            <p className="text-sm text-slate-600 leading-snug">
                                {t('solution.fundingSources.sponsors.description')}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Transparency Note */}
                <div className="mt-4 text-center">
                    <p className="text-sm text-slate-500 flex items-center justify-center gap-2">
                        <span className="text-sky-500">💎</span>
                        {t('solution.fundingSources.transparency')}
                    </p>
                </div>
            </div>
        </section>
    );
};
