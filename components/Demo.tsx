import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Demo: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
                    <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-sky-200/40 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-green-200/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>

                <div className="container mx-auto px-6 z-10 relative">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-8 group"
                    >
                        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium">{t('demo.backButton')}</span>
                    </Link>

                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                            <span className="text-sm font-medium text-slate-600">{t('demo.sectionLabel')}</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
                            <span className="gradient-text">{t('demo.title')}</span>
                        </h1>
                    </div>

                    {/* Video Section */}
                    <div className="max-w-5xl mx-auto mb-20">
                        <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl shadow-xl border border-slate-200 p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                                    <Play className="text-white" size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800">{t('demo.videoTitle')}</h2>
                            </div>

                            {/* Video Placeholder - Replace with actual video */}
                            {/* Video Player */}
                            <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-inner mb-6">
                                <video
                                    className="w-full h-full object-contain"
                                    controls
                                    src="/media/demo_explanation.MP4"
                                    poster="/media/musaffo_logo.jpg"
                                >
                                    Your browser does not support the video tag.
                                </video>
                            </div>

                            {/* Video Description */}
                            <div className="prose prose-slate max-w-none">
                                <h3 className="text-lg font-semibold text-slate-800 mb-3">{t('demo.descriptionTitle')}</h3>
                                <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                                    {t('demo.description')}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Prototype Link Section */}
                    <div className="max-w-5xl mx-auto">
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-xl border border-green-200 p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                                    <ExternalLink className="text-white" size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800">{t('demo.prototypeTitle')}</h2>
                            </div>

                            <p className="text-slate-600 leading-relaxed mb-6">
                                {t('demo.prototypeDescription')}
                            </p>

                            <a
                                href="https://air-quality-eco-fund-2.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                            >
                                {t('demo.prototypeButton')}
                                <ExternalLink size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
