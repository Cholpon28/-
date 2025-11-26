
import React from 'react';
import { Cpu, Github, Linkedin, Twitter } from 'lucide-react';
import { SectionId } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface FooterProps {
  scrollToSection: (id: SectionId) => void;
}

const Footer: React.FC<FooterProps> = ({ scrollToSection }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="text-brand-500 w-6 h-6" />
              <span className="text-xl font-bold text-white">Cholpon Tech</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              {t.footer.slogan}
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">{t.footer.services}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button onClick={() => scrollToSection(SectionId.SERVICES)} className="hover:text-brand-400 transition-colors text-left">{t.services.items.web.title}</button></li>
              <li><button onClick={() => scrollToSection(SectionId.SERVICES)} className="hover:text-brand-400 transition-colors text-left">{t.services.items.mobile.title}</button></li>
              <li><button onClick={() => scrollToSection(SectionId.SERVICES)} className="hover:text-brand-400 transition-colors text-left">{t.services.items.ai.title}</button></li>
              <li><button onClick={() => scrollToSection(SectionId.SERVICES)} className="hover:text-brand-400 transition-colors text-left">{t.services.items.cloud.title || 'Cloud Solutions'}</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">{t.footer.company}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button onClick={() => scrollToSection(SectionId.ABOUT)} className="hover:text-brand-400 transition-colors text-left">{t.nav.about}</button></li>
              <li><button onClick={() => scrollToSection(SectionId.CONTACT)} className="hover:text-brand-400 transition-colors text-left">{t.footer.careers}</button></li>
              <li><button className="hover:text-brand-400 transition-colors text-left cursor-not-allowed opacity-70">{t.footer.blog}</button></li>
              <li><button className="hover:text-brand-400 transition-colors text-left cursor-not-allowed opacity-70">{t.footer.privacy}</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">{t.footer.connect}</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-brand-500 hover:text-white transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-brand-500 hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-brand-500 hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-900 pt-8 text-center">
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} {t.footer.rights} {t.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
