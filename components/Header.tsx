import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.problem'), href: '#problem', isHash: true },
    { name: t('nav.tech'), href: '#tech', isHash: true },
    { name: t('nav.team'), href: '#team', isHash: true },
    { name: t('nav.roadmap'), href: '#roadmap', isHash: true },
    { name: t('nav.demo'), href: '/demo', isHash: false },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass shadow-sm py-3' : 'bg-white/50 backdrop-blur-sm py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <span className="text-slate-800">Musaffo</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            link.isHash && isHomePage ? (
              <a key={link.name} href={link.href} className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors">
                {link.name}
              </a>
            ) : (
              <Link key={link.name} to={link.isHash ? `/${link.href}` : link.href} className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors">
                {link.name}
              </Link>
            )
          ))}
          <div className="px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-bold border border-green-200">
            {t('nav.stage')}
          </div>
          <LanguageSwitcher />
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-800" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 p-6 flex flex-col gap-4 shadow-xl">
          {navLinks.map(link => (
            link.isHash && isHomePage ? (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-slate-800"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.isHash ? `/${link.href}` : link.href}
                className="text-lg font-medium text-slate-800"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            )
          ))}
        </div>
      )}
    </header>
  );
};