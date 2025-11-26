
import React from 'react';
import { Code, Smartphone, Brain, Globe, ShieldCheck, Rocket } from 'lucide-react';
import { SectionId } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface ServicesProps {
  scrollToSection: (id: SectionId) => void;
}

const Services: React.FC<ServicesProps> = ({ scrollToSection }) => {
  const { t } = useLanguage();

  const services = [
    {
      icon: <Globe className="w-8 h-8 text-brand-400" />,
      title: t.services.items.web.title,
      description: t.services.items.web.desc,
    },
    {
      icon: <Brain className="w-8 h-8 text-purple-400" />,
      title: t.services.items.ai.title,
      description: t.services.items.ai.desc,
    },
    {
      icon: <Smartphone className="w-8 h-8 text-pink-400" />,
      title: t.services.items.mobile.title,
      description: t.services.items.mobile.desc,
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-green-400" />,
      title: t.services.items.security.title,
      description: t.services.items.security.desc,
    },
    {
      icon: <Rocket className="w-8 h-8 text-orange-400" />,
      title: t.services.items.mvp.title,
      description: t.services.items.mvp.desc,
    },
    {
      icon: <Code className="w-8 h-8 text-blue-400" />,
      title: t.services.items.api.title,
      description: t.services.items.api.desc,
    },
  ];

  return (
    <section id={SectionId.SERVICES} className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Subtle background gradient for depth */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-brand-500 font-semibold tracking-wide uppercase text-sm mb-3">{t.services.label}</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.services.title}</h3>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              onClick={() => scrollToSection(SectionId.CONTACT)}
              role="button"
              tabIndex={0}
              aria-label={`Contact us about ${service.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  scrollToSection(SectionId.CONTACT);
                }
              }}
              className="group p-8 rounded-2xl bg-slate-900/50 border border-slate-800/50 hover:bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-900/20 glass-card cursor-pointer active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-slate-950"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6 bg-slate-950 w-16 h-16 rounded-2xl flex items-center justify-center border border-slate-800 group-hover:border-brand-500/50 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand-500/20 transition-all duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">{service.title}</h4>
              <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
