
import React from 'react';
import { Target, Eye, Users, Zap } from 'lucide-react';
import { SectionId } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id={SectionId.ABOUT} className="py-24 bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2 relative group">
            {/* Animated background blob */}
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            
            <div className="absolute inset-0 bg-brand-500 rounded-3xl transform rotate-3 opacity-10 blur-lg transition-transform duration-500 group-hover:rotate-6"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=800&auto=format&fit=crop" 
              alt="Senior Technical Specialist" 
              className="relative rounded-3xl shadow-2xl border-2 border-slate-700/60 z-10 w-full object-cover h-[500px] transition-transform duration-500 hover:scale-[1.01]"
            />
            
            <div className="absolute -bottom-6 -right-6 z-20 bg-slate-800/90 backdrop-blur-md p-6 rounded-2xl border border-slate-700 shadow-xl hidden md:block animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">{t.about.imageCaption.expertise}</span>
                <span className="text-xl font-bold text-white">{t.about.imageCaption.role}</span>
                <span className="text-slate-400 text-sm">{t.about.imageCaption.name}</span>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <div className="animate-fade-in-up">
              <h2 className="text-brand-500 font-semibold tracking-wide uppercase text-sm mb-3">{t.about.label}</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                {t.about.title} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">{t.about.titleHighlight}</span>
              </h3>
              <p className="text-slate-300 text-lg leading-relaxed">
                {t.about.description}
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
              <div className="group flex flex-col gap-2 p-4 rounded-xl hover:bg-slate-800/50 transition-colors duration-300 border border-transparent hover:border-slate-800">
                <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center mb-1 group-hover:bg-brand-500/20 transition-colors">
                    <Target className="text-brand-400 w-5 h-5" />
                </div>
                <h4 className="text-white font-semibold text-lg">{t.about.cards.mission.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{t.about.cards.mission.desc}</p>
              </div>

              <div className="group flex flex-col gap-2 p-4 rounded-xl hover:bg-slate-800/50 transition-colors duration-300 border border-transparent hover:border-slate-800">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-1 group-hover:bg-purple-500/20 transition-colors">
                    <Eye className="text-purple-400 w-5 h-5" />
                </div>
                <h4 className="text-white font-semibold text-lg">{t.about.cards.vision.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{t.about.cards.vision.desc}</p>
              </div>

              <div className="group flex flex-col gap-2 p-4 rounded-xl hover:bg-slate-800/50 transition-colors duration-300 border border-transparent hover:border-slate-800">
                 <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-1 group-hover:bg-blue-500/20 transition-colors">
                    <Users className="text-blue-400 w-5 h-5" />
                </div>
                <h4 className="text-white font-semibold text-lg">{t.about.cards.team.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{t.about.cards.team.desc}</p>
              </div>

              <div className="group flex flex-col gap-2 p-4 rounded-xl hover:bg-slate-800/50 transition-colors duration-300 border border-transparent hover:border-slate-800">
                 <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center mb-1 group-hover:bg-orange-500/20 transition-colors">
                    <Zap className="text-orange-400 w-5 h-5" />
                </div>
                <h4 className="text-white font-semibold text-lg">{t.about.cards.approach.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{t.about.cards.approach.desc}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
