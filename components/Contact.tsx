
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { SectionId } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Construct message for Telegram
    const text = `New Inquiry from Website:\n\nName: ${formState.name}\nEmail: ${formState.email}\nDetails: ${formState.message}`;
    
    // Try to copy to clipboard for better UX (since t.me doesn't always support pre-fill)
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Clipboard write failed', err);
    }

    // Telegram link
    const telegramLink = `https://t.me/+996557055588`;

    setTimeout(() => {
      window.open(telegramLink, '_blank');
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1000);
  };

  return (
    <section id={SectionId.CONTACT} className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-brand-500 font-semibold tracking-wide uppercase text-sm mb-3">{t.contact.label}</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">{t.contact.title}</h3>
            <p className="text-slate-400 text-lg mb-10">
              {t.contact.subtitle}
            </p>

            <div className="space-y-4">
              {/* Email Block */}
              <a 
                href="mailto:cholpontech@gmail.com" 
                className="flex items-center gap-4 group p-3 -ml-3 rounded-2xl hover:bg-slate-900/50 transition-all duration-300 cursor-pointer border border-transparent hover:border-slate-800"
              >
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-brand-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand-500/20 transition-all duration-300">
                  <Mail className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{t.contact.emailLabel}</p>
                  <span className="text-white font-medium group-hover:text-brand-400 transition-colors text-lg">cholpontech@gmail.com</span>
                </div>
              </a>
              
              {/* Phone Block */}
              <a 
                href="tel:+996557055588" 
                className="flex items-center gap-4 group p-3 -ml-3 rounded-2xl hover:bg-slate-900/50 transition-all duration-300 cursor-pointer border border-transparent hover:border-slate-800"
              >
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-brand-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand-500/20 transition-all duration-300">
                  <Phone className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{t.contact.callLabel}</p>
                  <span className="text-white font-medium group-hover:text-brand-400 transition-colors text-lg">+996 557 055 588</span>
                </div>
              </a>

              {/* Location Block */}
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Bishkek,+Kyrgyzstan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 group p-3 -ml-3 rounded-2xl hover:bg-slate-900/50 transition-all duration-300 cursor-pointer border border-transparent hover:border-slate-800"
              >
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-brand-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand-500/20 transition-all duration-300">
                  <MapPin className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{t.contact.visitLabel}</p>
                  <p className="text-white font-medium group-hover:text-brand-400 transition-colors text-lg">Bishkek, Kyrgyzstan</p>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">{t.contact.form.name}</label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                  placeholder={t.contact.form.placeholderName}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">{t.contact.form.email}</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                  placeholder={t.contact.form.placeholderEmail}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">{t.contact.form.details}</label>
                <textarea 
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors resize-none"
                  placeholder={t.contact.form.placeholderDetails}
                />
              </div>

              <button 
                type="submit"
                disabled={status !== 'idle'}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                  status === 'success' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-900/50'
                }`}
              >
                {status === 'idle' && (
                  <>{t.contact.form.send} <Send className="w-5 h-5" /></>
                )}
                {status === 'submitting' && t.contact.form.sending}
                {status === 'success' && t.contact.form.success}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
