import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [whatsappAlert, setWhatsappAlert] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess(false);

    if (!name || !email || !subject || !message) {
      setFormError('Please fill in all message details.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    // Success Simulation
    setFormSuccess(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setTimeout(() => {
      setFormSuccess(false);
    }, 6000);
  };

  const triggerWhatsApp = () => {
    setWhatsappAlert(true);
    setTimeout(() => {
      setWhatsappAlert(false);
      // Simulate launching whatsapp window safely
      console.log("Triggered WhatsApp support channel (+91 85000 30028)");
    }, 3500);
  };

  return (
    <div className="space-y-20 pb-20 relative">
      
      {/* 1. Header Banner */}
      <section className="relative bg-gradient-to-br from-[#EEF8FF] via-[#E8FAF0] to-[#F4F9FF] py-24 overflow-hidden select-none border-b border-sky-100">
        {/* Animated background blobs */}
        <div className="absolute top-1/2 left-10 w-72 h-72 bg-sky-200/20 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-emerald-200/20 rounded-full blur-[100px] pointer-events-none animate-float-slow" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left space-y-4">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-display block">
            VISIT US / CONNECT TODAY
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-slate-955 leading-tight">
            Connecting With Don Bosco
          </h1>
          <p className="text-sm sm:text-base text-slate-650 max-w-2xl font-sans font-medium leading-relaxed">
            Have a question on admissions, CBSE practical testing, or LMS dashboards? Or want to drop a brief feedback? We are here to help.
          </p>
        </div>
      </section>

      {/* 2. Structured Information & Form Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Column 1: Contact Detail Strips */}
          <div className="lg:col-span-5 space-y-8 select-none">
            <div className="space-y-3">
              <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-display block">
                ADMINISTRATION CHANNELS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-955 font-display">
                Dedicated Office Contact Channels
              </h2>
            </div>

            <div className="space-y-6 font-sans">
              
              <div className="glass-panel rounded-2xl p-5 flex gap-4 items-start border border-gray-200/50 shadow-sm">
                <span className="p-3 bg-teal-50 text-teal-600 rounded-xl shrink-0">
                  <MapPin size={22} />
                </span>
                <div>
                  <h4 className="font-bold text-slate-955 text-sm font-display">School Campus Location</h4>
                  <p className="text-sm text-slate-650 mt-1 leading-relaxed font-sans font-medium">D.No. 59A-21/3-2/14, Gurunanak Colony Road, opposite NAC Kalyana Vedika, Patamata, Vijayawada, Andhra Pradesh - 520007</p>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-5 flex gap-4 items-start border border-gray-200/50 shadow-sm">
                <span className="p-3 bg-sky-50 text-sky-600 rounded-xl shrink-0">
                  <Phone size={22} />
                </span>
                <div>
                  <h4 className="font-bold text-slate-955 text-sm font-display">Office Contacts & Admissions</h4>
                  <p className="text-sm text-slate-650 mt-1 font-sans font-medium">Office Landline: 0866-2477470</p>
                  <p className="text-sm text-slate-650 font-sans font-medium">Admissions Mobile: +91 85000 30028</p>
                  <p className="text-sm text-slate-650 font-sans font-medium">Support: +91 81252 65651 / +91 90326 66852</p>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-5 flex gap-4 items-start border border-gray-200/50 shadow-sm">
                <span className="p-3 bg-teal-50 text-teal-600 rounded-xl shrink-0">
                  <Mail size={22} />
                </span>
                <div>
                  <h4 className="font-bold text-slate-955 text-sm font-display">Official Corporate Email</h4>
                  <p className="text-sm text-slate-655 mt-1 hover:underline cursor-pointer font-sans font-medium">thedonbosco001@gmail.com</p>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-5 flex gap-4 items-start border border-gray-200/50 shadow-sm">
                <span className="p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
                  <Clock size={22} />
                </span>
                <div>
                  <h4 className="font-bold text-slate-955 text-sm font-display">Operating Counseling Hours</h4>
                  <p className="text-sm text-slate-650 mt-1 font-sans font-medium">Monday – Saturday: 08:30 AM – 04:30 PM</p>
                  <p className="text-xs text-rose-500 font-semibold uppercase tracking-wider mt-1.5">★ Closed on Public and CBSE National Holidays</p>
                </div>
              </div>

            </div>
          </div>

          {/* Column 2: Working Message form card */}
          <div className="lg:col-span-7 glass-panel border border-gray-250/30 p-8 sm:p-12 rounded-[32px] shadow-xl">
            
            <div className="space-y-2 mb-8">
              <h3 className="text-xl font-bold text-slate-955 font-display">
                Draft a Direct Message
              </h3>
              <p className="text-xs text-slate-500 font-sans font-medium">
                Complete and submit the secure form structure. We handle responses within 24 hours.
              </p>
            </div>

            <form onSubmit={handleSendMessage} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-500 mb-2 font-display">
                    Your Name
                  </label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh Kumar" 
                    className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 text-slate-900 transition-all font-sans font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-500 mb-2 font-display">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. ramesh@example.com" 
                    className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 text-slate-900 transition-all font-sans font-medium"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-500 mb-2 font-display">
                    Subject Head
                  </label>
                  <input 
                    type="text" 
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Bus Route details in Labbipet area" 
                    className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 text-slate-900 transition-all font-sans font-medium"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-500 mb-2 font-display">
                    Extensive Message Detail
                  </label>
                  <textarea 
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your query here..." 
                    className="w-full bg-white/80 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 text-slate-900 transition-all font-sans font-medium"
                  />
                </div>

              </div>

              {formError && (
                <p className="text-rose-500 text-xs font-semibold text-center">{formError}</p>
              )}

              {formSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-teal-50 border border-teal-200 rounded-xl text-center"
                >
                  <p className="text-teal-705 text-sm font-semibold flex items-center justify-center gap-1.5 align-middle font-sans">
                    <ShieldCheck size={16} /> ✓ Thank you! Your message has been routed to the administration desk. We will revert shortly.
                  </p>
                </motion.div>
              )}

              <div className="text-right">
                <button 
                  type="submit"
                  className="px-8 py-3.5 bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold font-display uppercase tracking-wider text-xs rounded-full shadow-md hover:shadow-teal-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  Click to Send Message
                </button>
              </div>

            </form>

          </div>

        </div>
      </section>

      {/* 3. High Fidelity Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 py-6">
        <div className="rounded-[36px] overflow-hidden border border-slate-200 shadow-xl min-h-[400px] relative bg-slate-50 select-none">
          <iframe 
            src="https://maps.google.com/maps?q=Don%20Bosco%20CBSE%20School%2C%20Gurunanak%20Road%2C%20Vijayawada&t=m&z=15&output=embed&iwloc=near"
            title="Don Bosco CBSE School Location Map"
            className="w-full h-[400px] border-0 relative z-0"
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

          <div className="absolute bottom-8 left-8 glass-panel p-6 rounded-2xl shadow-xl max-w-sm border border-white/80 z-10 space-y-3">
            <h4 className="font-bold text-slate-955 font-display text-sm">Don Bosco English Medium High School</h4>
            <p className="text-xs text-slate-650 font-sans font-medium leading-relaxed">
              D.No. 59A-21/3-2/14, Gurunanak Colony Road, opposite NAC Kalyana Vedika, Patamata, Vijayawada - 520007.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://maps.google.com/maps?q=Don%20Bosco%20CBSE%20School%2C%20Gurunanak%20Road%2C%20Vijayawada" 
                target="_blank" 
                rel="noreferrer"
                className="text-[10px] font-bold font-display uppercase tracking-widest text-teal-650 hover:underline"
              >
                Open Google Maps Page
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Interactive WhatsApp Support Widget */}
      <div className="fixed bottom-6 right-6 z-40">
        <button 
          onClick={triggerWhatsApp}
          className="p-4 bg-[#0D9488] hover:bg-[#0F766E] text-white rounded-full shadow-2xl flex items-center justify-center relative group active:scale-90 transition-all cursor-pointer"
          title="Direct WhatsApp Support"
        >
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full" />
          <MessageSquare size={24} />
          {/* Tooltip */}
          <span className="absolute right-14 font-display font-bold text-[10px] tracking-wider uppercase bg-slate-900 text-white px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
            Direct Counsel Support (WhatsApp)
          </span>
        </button>
      </div>

      {/* WhatsApp Redirect Alert Banner */}
      <AnimatePresence>
        {whatsappAlert && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 right-6 z-50 bg-white text-slate-900 p-5 rounded-2xl max-w-sm shadow-2xl space-y-3 border border-sky-100"
          >
            <div className="flex items-center gap-2 text-teal-600">
              <span className="material-symbols-outlined font-bold text-xl">chat_bubble</span>
              <h4 className="font-bold text-xs uppercase tracking-wider font-display">Launching WhatsApp Portal</h4>
            </div>
            <p className="text-xs text-slate-660 font-sans font-medium leading-relaxed">
              Redirecting you safely to our active Don Bosco Admissions counseling session (+91 85000 30028). Please hold...
            </p>
            <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
              <div className="bg-[#0D9488] h-full animate-[loading_3.5s_linear_infinite]" style={{ width: '100%' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
