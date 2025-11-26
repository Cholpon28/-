
import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SectionId } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
  scrollToSection: (id: SectionId) => void;
  titleStart?: string;
  titleEnd?: string;
  subtitle?: string;
}

const Hero: React.FC<HeroProps> = ({ 
  scrollToSection,
  titleStart,
  titleEnd,
  subtitle
}) => {
  const { t } = useLanguage();

  const finalTitleStart = titleStart || t.hero.titleStart;
  const finalTitleEnd = titleEnd || t.hero.titleEnd;
  const finalSubtitle = subtitle || t.hero.subtitle;

  return (
    <section id={SectionId.HERO} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-slate-950 overflow-hidden">
        {/* Animated Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] animate-blob animation-delay-2000" />
        <div className="absolute top-[40%] right-[30%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] animate-blob animation-delay-4000" />
        
        {/* Gradient Overlay for texture */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 mb-8 opacity-0 animate-fade-in-up backdrop-blur-md shadow-lg shadow-brand-900/10 hover:border-brand-500/30 transition-colors duration-300">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          <span className="text-sm text-slate-300 font-medium">{t.hero.badge}</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight mb-8 leading-[1.1] opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {finalTitleStart} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-100 to-purple-200">
            {finalTitleEnd}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400 mb-12 opacity-0 animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.4s' }}>
          {finalSubtitle}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <button 
            onClick={() => scrollToSection(SectionId.CONTACT)}
            className="group px-8 py-4 bg-white text-slate-950 rounded-full font-bold hover:bg-slate-200 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_35px_rgba(255,255,255,0.4)] hover:-translate-y-1"
          >
            {t.hero.startProject}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={() => scrollToSection(SectionId.SERVICES)}
            className="px-8 py-4 bg-slate-900/40 backdrop-blur-md text-white border border-slate-700/50 rounded-full font-medium hover:bg-slate-800 hover:border-slate-600 transition-all hover:-translate-y-1"
          >
            {t.hero.explore}
          </button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500 cursor-pointer hover:text-brand-400 transition-colors opacity-0 animate-fade-in-up" 
        style={{ animationDelay: '1s' }}
        onClick={() => scrollToSection(SectionId.SERVICES)}
      >
        <ChevronDown className="w-8 h-8 opacity-70" />
      </div>
    </section>
  );
};

export default Hero;
