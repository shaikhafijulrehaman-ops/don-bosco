import React, { useState } from 'react';
import { Mail, Phone, MapPin, Globe, Send, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsError, setNewsError] = useState('');
  const [newsSuccess, setNewsSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsError('');
    setNewsSuccess(false);

    if (!newsletterEmail) {
      setNewsError('Please enter your email.');
      return;
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(newsletterEmail)) {
      setNewsError('Please enter a valid email address.');
      return;
    }

    // Success Simulation
    setNewsSuccess(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsSuccess(false);
    }, 5000);
  };

  const handleTabClick = (tabId: string) => {
    setCurrentTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-sky-50/50 to-white text-slate-800 relative overflow-hidden pt-16 border-t border-sky-100">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-100/30 rounded-full blur-3xl -z-10 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-200/20 rounded-full blur-3xl -z-10 animate-float-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: School Identity */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded-full border border-gray-100 shadow-sm shrink-0">
                <img 
                  src="https://lh3.googleusercontent.com/aida/ADBb0uj0cWD_ajf95cJV8pqHfrpNLOF89KCgT_Jutcgi1i-rKeeDJ7pCSSWpQ7kA0EIE9SIanHYNgYs8mlDwnBPJm9x3j_q6dSYFA80DWQ7M93CqTvasGtVXABuKBPHL9KlwtQR9fF3GC33mKPJmbR0IlRx-FTVeEZyz8isdmG-569es3T_5P7nGCs_j6xZU_MJd0AH1WUEmmPjb5l-YyH_zD13kmzEZxlIcSvtXMbuWHycwJ_R3HPnipx4YNnQ" 
                  alt="School Crest" 
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-bold font-display tracking-wide block leading-tight text-slate-950">
                  DON BOSCO
                </span>
                <span className="text-xs text-teal-600 font-bold tracking-wide uppercase font-display block mt-0.5">
                  CBSE School, Vijayawada
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-650 leading-relaxed font-sans font-medium">
              Nurturing excellence, discipline, and visual-spatial reasoning since 1982. A premier co-educational institution affiliated with the CBSE Board New Delhi, dedicated to holistic cognitive growth and moral character.
            </p>
            <div className="flex items-center gap-4 pt-3 text-slate-600">
              <a href="#" className="p-2 bg-white hover:bg-teal-500 hover:text-white rounded-full border border-gray-200 transition-all duration-300 shadow-sm cursor-pointer">
                <Globe size={16} />
              </a>
              <a href="mailto:thedonbosco001@gmail.com" className="p-2 bg-white hover:bg-teal-500 hover:text-white rounded-full border border-gray-200 transition-all duration-300 shadow-sm cursor-pointer">
                <Mail size={16} />
              </a>
              <a href="tel:+918500030028" className="p-2 bg-white hover:bg-teal-500 hover:text-white rounded-full border border-gray-200 transition-all duration-300 shadow-sm cursor-pointer" title="Call Admissions Desk">
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-4 space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-widest text-teal-700 font-display">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-slate-650 font-medium">
              <li>
                <button onClick={() => handleTabClick('home')} className="hover:text-teal-600 transition-colors flex items-center gap-1.5 align-middle cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick('about')} className="hover:text-teal-600 transition-colors flex items-center gap-1.5 align-middle cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick('disclosure')} className="hover:text-teal-600 transition-colors flex items-center gap-1.5 align-middle cursor-pointer">
                  Mandatory Public Disclosure (OASIS)
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick('contact')} className="hover:text-teal-600 transition-colors flex items-center gap-1.5 align-middle cursor-pointer">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Subscription */}
          <div className="lg:col-span-4 space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-widest text-teal-700 font-display">
              Newsletter
            </h4>
            <p className="text-sm text-slate-650 leading-relaxed font-sans font-medium">
              Subscribe to stay updated on critical academic notices, seasonal events, workshop rollouts, and board results.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="relative">
                <input 
                  type="email" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email" 
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 pr-12 transition-all font-sans font-medium"
                />
                <button 
                  type="submit" 
                  className="absolute right-2 top-2 p-1.5 bg-[#0D9488] hover:bg-[#0F766E] rounded-lg text-white font-bold transition-all focus:outline-none cursor-pointer"
                >
                  <Send size={14} />
                </button>
              </div>
              {newsError && (
                <p className="text-rose-600 text-xs font-semibold">{newsError}</p>
              )}
              {newsSuccess && (
                <p className="text-teal-600 text-xs font-semibold flex items-center gap-1 font-sans">
                  <ShieldCheck size={14} /> Subscription Activated Successfully!
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Informational contact strip */}
        <div className="mt-12 pt-8 border-t border-sky-100/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm text-slate-650">
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-teal-600 shrink-0 mt-0.5" />
            <p className="font-sans leading-relaxed font-medium">D.No. 59A-21/3-2/14, Gurunanak Colony Road, opposite NAC Kalyana Vedika, Patamata, Vijayawada - 520007</p>
          </div>
          <div className="flex items-start gap-3">
            <Phone size={18} className="text-teal-600 shrink-0 mt-0.5" />
            <div className="font-sans font-medium">
              <p className="hover:text-teal-600 cursor-pointer">0866-2477470 (Office)</p>
              <p className="hover:text-teal-600 cursor-pointer">+91 85000 30028 (Admissions)</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail size={18} className="text-teal-600 shrink-0 mt-0.5" />
            <div className="font-sans font-medium">
              <p className="hover:text-teal-600 cursor-pointer">thedonbosco001@gmail.com</p>
              <p className="text-xs text-slate-500 mt-1 font-normal">CBSE Affiliation No: 130768 | School Code: 56978</p>
            </div>
          </div>
        </div>

      </div>

      {/* Lower Copyright Area */}
      <div className="bg-sky-50/60 py-6 border-t border-sky-100 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs text-slate-600 gap-4">
          <p className="font-sans font-medium">© 2026 Don Bosco CBSE School. Dedicated to Academic Excellence and Moral Wisdom.</p>
          <div className="flex gap-6 font-sans font-medium">
            <a href="#" className="hover:text-teal-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
