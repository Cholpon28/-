
import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, Globe } from 'lucide-react';
import { SectionId, Language } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface NavbarProps {
  scrollToSection: (id: SectionId) => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrollToSection }) => {
  const { t, language, setLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, id: SectionId.HERO },
    { label: t.nav.services, id: SectionId.SERVICES },
    { label: t.nav.about, id: SectionId.ABOUT },
    { label: t.nav.contact, id: SectionId.CONTACT },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'kg', label: 'KG' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-slate-950/80 backdrop-blur-2xl border-b border-slate-800/50 shadow-2xl' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => scrollToSection(SectionId.HERO)}
          >
            <div className="bg-gradient-to-br from-brand-500 to-brand-700 p-2 rounded-xl group-hover:from-brand-400 group-hover:to-brand-600 transition-all duration-300 shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40">
              <Cpu className="text-white w-6 h-6" />
            </div>
            <span className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Cholpon Tech
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-slate-300 hover:text-white hover:bg-white/5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Language Switcher Desktop */}
            <div className="flex items-center bg-slate-900/50 rounded-lg p-1 border border-slate-800">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-1 text-xs font-bold rounded-md transition-all ${
                    language === lang.code
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <button 
              onClick={() => scrollToSection(SectionId.CONTACT)}
              className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2.5 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg shadow-brand-900/50 hover:shadow-brand-500/30 ring-2 ring-transparent hover:ring-brand-500/50"
            >
              {t.nav.getStarted}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
             {/* Language Switcher Mobile (Compact) */}
             <div className="flex items-center gap-1">
                {languages.map((lang) => (
                    <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`text-xs font-bold p-1 ${
                        language === lang.code ? 'text-brand-400' : 'text-slate-500'
                    }`}
                    >
                    {lang.label}
                    </button>
                ))}
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-300 hover:text-white p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 animate-fade-in-up">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  scrollToSection(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className="text-slate-300 hover:text-white hover:bg-slate-800 block px-3 py-3 rounded-lg text-base font-medium w-full text-left transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 mt-2 border-t border-slate-800">
              <button 
                onClick={() => {
                  scrollToSection(SectionId.CONTACT);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-brand-600 hover:bg-brand-500 text-white px-5 py-3 rounded-lg font-medium transition-colors"
              >
                {t.nav.getStarted}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
