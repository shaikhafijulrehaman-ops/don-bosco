import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle, Award, Users, BookOpen, GraduationCap, Calendar, Clock, Sparkles, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import AcademicProgramsCarousel from './AcademicProgramsCarousel';

interface HomeProps {
  setCurrentTab: (tab: string) => void;
}

export default function Home({ setCurrentTab }: HomeProps) {
  // Counters states
  const [studentsCount, setStudentsCount] = useState(0);
  const [facultyCount, setFacultyCount] = useState(0);
  const [successRate, setSuccessRate] = useState(0);
  const [heritageCount, setHeritageCount] = useState(0);

  // Visit Scheduler fields
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [visitSuccess, setVisitSuccess] = useState(false);
  const [visitError, setVisitError] = useState('');

  // Count animations
  useEffect(() => {
    let sStart = 0;
    const sEnd = 2450;
    const sDuration = 1000;
    const sStepTime = Math.abs(Math.floor(sDuration / (sEnd / 40)));
    const sTimer = setInterval(() => {
      sStart += 40;
      if (sStart >= sEnd) {
        setStudentsCount(sEnd);
        clearInterval(sTimer);
      } else {
        setStudentsCount(sStart);
      }
    }, sStepTime);

    let fStart = 0;
    const fEnd = 124;
    const fDuration = 1000;
    const fStepTime = Math.abs(Math.floor(fDuration / fEnd));
    const fTimer = setInterval(() => {
      fStart += 2;
      if (fStart >= fEnd) {
        setFacultyCount(fEnd);
        clearInterval(fTimer);
      } else {
        setFacultyCount(fStart);
      }
    }, fStepTime);

    let rStart = 0;
    const rEnd = 100;
    const rDuration = 800;
    const rStepTime = Math.abs(Math.floor(rDuration / rEnd));
    const rTimer = setInterval(() => {
      rStart += 2;
      if (rStart >= rEnd) {
        setSuccessRate(rEnd);
        clearInterval(rTimer);
      } else {
        setSuccessRate(rStart);
      }
    }, rStepTime);

    let hStart = 0;
    const hEnd = 44;
    const hDuration = 800;
    const hStepTime = Math.abs(Math.floor(hDuration / hEnd));
    const hTimer = setInterval(() => {
      hStart += 1;
      if (hStart >= hEnd) {
        setHeritageCount(hEnd);
        clearInterval(hTimer);
      } else {
        setHeritageCount(hStart);
      }
    }, hStepTime);

    return () => {
      clearInterval(sTimer);
      clearInterval(fTimer);
      clearInterval(rTimer);
      clearInterval(hTimer);
    };
  }, []);

  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitError('');
    setVisitSuccess(false);

    if (!visitorName || !visitorPhone || !visitDate || !visitTime) {
      setVisitError('Please fill in all core scheduling fields.');
      return;
    }

    // Success response setup
    setVisitSuccess(true);
    setVisitorName('');
    setVisitorPhone('');
    setVisitDate('');
    setVisitTime('');
    setTimeout(() => {
      setVisitSuccess(false);
    }, 6000);
  };

  return (
    <div className="space-y-24 pb-20 overflow-x-hidden">
      
      {/* Decorative floating animated background blobs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-sky-200/40 rounded-full blur-[100px] -z-10 pointer-events-none animate-pulse-slow" />
      <div className="absolute top-80 right-10 w-[450px] h-[450px] bg-emerald-200/30 rounded-full blur-[100px] -z-10 pointer-events-none animate-float-slow" />

      {/* 1. Large Hero Section */}
      <section className="relative min-h-[90vh] lg:min-h-[85vh] flex items-center overflow-hidden pt-12 pb-16 lg:py-0 bg-gradient-to-br from-[#F0F9FF] via-[#F3FAFB] to-[#F9FCFF] border-b border-gray-100">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Premium Headline & Content */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 text-left">
              <div className="inline-flex self-start items-center gap-2 px-4 py-1.5 bg-teal-50 rounded-full border border-teal-100 text-teal-700 font-display text-xs uppercase tracking-widest font-bold shadow-sm">
                <Sparkles size={12} className="animate-pulse" />
                <span>Admissions Open for 2026-2027</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-[60px] xl:text-[66px] font-extrabold font-display leading-[1.1] tracking-tight text-slate-950">
                <span>Inspiring the Next</span> <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-500 to-sky-500">
                  Generation of Leaders
                </span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-slate-700 max-w-2xl leading-relaxed font-sans font-medium">
                Welcome to Don Bosco CBSE School, Vijayawada. Combining 44 years of legacy with state-of-the-art STEM labs, digital classrooms, and a stress-free environment to cultivate child-centered pedagogical excellence.
              </p>

              {/* Soft Teal CTA buttons */}
              <div className="flex flex-row items-center gap-4 pt-2">
                <button 
                  onClick={() => {
                    setCurrentTab('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-4 sm:px-8 sm:py-4 bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold font-display uppercase tracking-wider text-[10px] sm:text-xs rounded-full shadow-lg shadow-teal-500/10 hover:shadow-xl hover:shadow-teal-500/20 hover:-translate-y-0.5 active:translate-y-0 active:scale-98 transition-all duration-300 text-center select-none cursor-pointer"
                >
                  Apply For Admission
                </button>
                <button 
                  onClick={() => {
                    setCurrentTab('disclosure');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-4 sm:px-8 sm:py-4 bg-white hover:bg-slate-50 text-slate-800 font-bold font-display uppercase tracking-wider text-[10px] sm:text-xs rounded-full border border-gray-250 hover:-translate-y-0.5 active:translate-y-0 active:scale-98 shadow-sm hover:shadow transition-all duration-300 text-center select-none cursor-pointer"
                >
                  Explore Programs
                </button>
              </div>
            </div>

            {/* Right Column: High-fidelity Student Showcase with Dashboard Floating Stats */}
            <div className="lg:col-span-5 w-full relative flex items-center justify-center py-6">
              
              {/* Main Student Showcase Image Card */}
              <div className="relative w-full max-w-md aspect-[4/3] sm:aspect-square lg:aspect-[4/3] rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(14,165,233,0.1)] border-[6px] border-white transition-all duration-500 select-none group z-10 bg-white">
                <img 
                  src="https://lh3.googleusercontent.com/aida/ADBb0uh3PtcckqZJk4O5OY9FXSCd_Q35gP6d9whGC0w7FzSR08kDGxJuadtQPAxPyH2tSNHVEVx_JVPzOdnWBJ6dXndKC8UGO5KfaT-I7qxkSY4BkfDyjbYQOHzlk_mA2_jQI0619lR9-7xNA3wMX6wcrhomVDld4uBcWjdLLVxJJC5yHPRFUXByG9JeXpmQKXzpBEKg6kkQ6vm0gamlW3rqKOpwhtZIajPFiV7e9mfMr7r_AajcTsO61NxgQww" 
                  alt="Students in Smart Class" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sky-500/10 to-transparent pointer-events-none" />
              </div>
              
              {/* Floating Analytics Card 1: Active Enrollments */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 -left-6 z-20 glass-panel shadow-[0_15px_30px_rgba(14,165,233,0.08)] rounded-2xl p-4 flex items-center gap-3 select-none"
              >
                <div className="p-2.5 bg-sky-50 text-sky-600 rounded-xl">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Enrollments</p>
                  <p className="text-sm font-extrabold text-slate-900 font-display">2,450+ Active</p>
                </div>
              </motion.div>

              {/* Floating Analytics Card 2: Success Rate Spark */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 z-20 glass-panel shadow-[0_15px_30px_rgba(13,148,136,0.08)] rounded-2xl p-4 flex items-center gap-3 select-none"
              >
                <div className="p-2.5 bg-teal-50 text-teal-600 rounded-xl">
                  <Award size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Success Rate</p>
                  <p className="text-sm font-extrabold text-slate-900 font-display">100% CBSE Pass</p>
                </div>
              </motion.div>

              {/* Floating Analytics Card 3: Mini STEM tag */}
              <motion.div 
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-16 -left-10 z-20 glass-panel shadow-md rounded-full px-4 py-1.5 flex items-center gap-2 select-none text-xs font-semibold text-teal-600 border border-teal-100/50"
              >
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                <span>Atal Tinkering Lab</span>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Dynamic Counters / Numeric Stat Ribbons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 relative z-20">
        <div className="glass-panel rounded-[32px] shadow-[0_20px_40px_-15px_rgba(14,165,233,0.1)] border border-gray-200/80 p-8 sm:p-10 bg-gradient-to-r from-sky-50/60 via-white to-sky-50/60">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4">
            
            <div className="text-center space-y-2 lg:border-r border-gray-200 last:border-0 pr-2">
              <div className="inline-flex p-3 bg-sky-100/60 text-sky-600 rounded-2xl mb-1">
                <Users size={24} />
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display">
                {studentsCount}+
              </h2>
              <p className="text-xs text-slate-650 font-bold uppercase tracking-wider">
                Enrollments
              </p>
            </div>

            <div className="text-center space-y-2 lg:border-r border-gray-200 pr-2 last:border-0">
              <div className="inline-flex p-3 bg-teal-100/60 text-teal-600 rounded-2xl mb-1">
                <GraduationCap size={24} />
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display">
                {facultyCount}+
              </h2>
              <p className="text-xs text-slate-650 font-bold uppercase tracking-wider">
                Expert Faculty
              </p>
            </div>

            <div className="text-center space-y-2 lg:border-r border-gray-200 pr-2 last:border-0">
              <div className="inline-flex p-3 bg-cyan-100/60 text-cyan-600 rounded-2xl mb-1">
                <Award size={24} />
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display">
                {successRate}%
              </h2>
              <p className="text-xs text-slate-650 font-bold uppercase tracking-wider">
                Success Pass Rate
              </p>
            </div>

            <div className="text-center space-y-2 pr-2 last:border-0">
              <div className="inline-flex p-3 bg-rose-100/60 text-rose-600 rounded-2xl mb-1">
                <Clock size={24} />
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display">
                {heritageCount} Yrs
              </h2>
              <p className="text-xs text-slate-650 font-bold uppercase tracking-wider">
                Academic Legacy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bento Grid: Mission, Vision, and Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Mission */}
          <div className="md:col-span-12 group overflow-hidden rounded-[24px] glass-panel p-8 sm:p-12 cursor-default hover:shadow-[0_20px_40px_rgba(14,165,233,0.06)] hover:scale-[1.005] transition-all duration-300 border border-gray-200/80 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
              {/* Text column */}
              <div className="flex flex-col justify-between space-y-6 order-2 md:order-1">
                <div className="space-y-4">
                  <span className="inline-block p-4 bg-teal-50 text-teal-600 rounded-2xl shadow-sm border border-teal-100">
                    <GraduationCap size={28} />
                  </span>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 font-display">
                    Our Mission
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-medium">
                    At Don Bosco CBSE School, our mission is to provide outstanding educational excellence through stress-free learning. We are committed to fostering an innovative ecosystem where every student cultivates moral values, core discipline, and practical capabilities.
                  </p>
                </div>
                <div>
                  <button 
                    onClick={() => setCurrentTab('about')}
                    className="inline-flex items-center text-xs font-bold font-display uppercase tracking-widest text-teal-600 hover:text-teal-700 hover:gap-2.5 transition-all group/btn cursor-pointer"
                  >
                    <span>Read Message</span>
                    <ArrowRight size={14} className="ml-1 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
              
              {/* Image column */}
              <div className="order-1 md:order-2 relative w-full aspect-[16/10] md:aspect-auto min-h-[260px] sm:min-h-[300px] md:min-h-full rounded-2xl overflow-hidden shadow-md">
                <img 
                  src="https://lh3.googleusercontent.com/aida/ADBb0uh3PtcckqZJk4O5OY9FXSCd_Q35gP6d9whGC0w7FzSR08kDGxJuadtQPAxPyH2tSNHVEVx_JVPzOdnWBJ6dXndKC8UGO5KfaT-I7qxkSY4BkfDyjbYQOHzlk_mA2_jQI0619lR9-7xNA3wMX6wcrhomVDld4uBcWjdLLVxJJC5yHPRFUXByG9JeXpmQKXzpBEKg6kkQ6vm0gamlW3rqKOpwhtZIajPFiV7e9mfMr7r_AajcTsO61NxgQww" 
                  alt="Students in Smart Class" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="md:col-span-12 rounded-[24px] glass-panel p-8 sm:p-12 border border-gray-200/80 hover:shadow-[0_20px_40px_rgba(14,165,233,0.06)] transition-all duration-300 bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 space-y-4">
                <span className="inline-block p-3.5 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100">
                  <CheckCircle size={26} />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-955">
                  Our Core Values
                </h2>
                <p className="text-sm text-slate-700 font-medium max-w-sm">
                  We instill these core pillars in every student to ensure lifelong holistic achievement and robust character development.
                </p>
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-6 bg-slate-50/50 border border-gray-200/60 rounded-2xl space-y-3 hover:bg-teal-50/20 transition-all duration-300">
                  <CheckCircle size={20} className="text-teal-600" />
                  <h3 className="font-semibold text-slate-950 font-display text-base">Inspiring Environment</h3>
                  <p className="text-xs text-slate-650 leading-relaxed font-medium">Supportive, transparent atmosphere for absolute potential.</p>
                </div>
                <div className="p-6 bg-slate-50/50 border border-gray-200/60 rounded-2xl space-y-3 hover:bg-teal-50/20 transition-all duration-300">
                  <CheckCircle size={20} className="text-teal-600" />
                  <h3 className="font-semibold text-slate-950 font-display text-base">Integrity & Character</h3>
                  <p className="text-xs text-slate-650 leading-relaxed font-medium">Instilling profound responsibility, respect development.</p>
                </div>
                <div className="p-6 bg-slate-50/50 border border-gray-200/60 rounded-2xl space-y-3 hover:bg-teal-50/20 transition-all duration-300">
                  <CheckCircle size={20} className="text-teal-600" />
                  <h3 className="font-semibold text-slate-950 font-display text-base">Innovative Tinkering</h3>
                  <p className="text-xs text-slate-650 leading-relaxed font-medium">Proving lessons via robotics and modern science.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Vision */}
          <div className="md:col-span-12 group overflow-hidden rounded-[24px] glass-panel p-8 sm:p-12 cursor-default hover:shadow-[0_20px_40px_rgba(14,165,233,0.06)] hover:scale-[1.005] transition-all duration-300 border border-gray-200/80 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
              {/* Image column */}
              <div className="order-1 md:order-1 relative w-full aspect-[16/10] md:aspect-auto min-h-[260px] sm:min-h-[300px] md:min-h-full rounded-2xl overflow-hidden shadow-md">
                <img 
                  src="https://lh3.googleusercontent.com/aida/ADBb0uity7Jn5simuhYPlcOAD2PxtT6XFUgJrVey8zLPuxU-aNl2G-ELXwbL2WYz9uSTuf6DHaXGqBfZy3YQNXvbtSlTSUES2-Dw0hWDLKih18RiuoBavHZTWIalA9bPVOsG6fyfcYgsMtUOAQgqhjrqW1VhhbW153NFOhQSdavDtLcYxoTF3iRg7h-mcuoDDrJXsBSXAkPuW49ogbyZDtMSY_T1v4Q74vRiSWqF6z3Bi98T_aKlovBfypnnHg" 
                  alt="Don Bosco Library & Research" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Text column */}
              <div className="flex flex-col justify-between space-y-6 order-2 md:order-2">
                <div className="space-y-4">
                  <span className="inline-block p-4 bg-teal-50 text-teal-600 rounded-2xl shadow-sm border border-teal-100">
                    <Award size={28} />
                  </span>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 font-display">
                    Our Vision
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-medium">
                    We envision a society where every student possesses access to state-of-the-art global education that equips them to make constructive contributions to the world. We seek to cultivate active, lifelong pupils who honor diverse values, lead teams with empathy, and embrace challenges fearlessly.
                  </p>
                </div>
                <div>
                  <button 
                    onClick={() => setCurrentTab('about')}
                    className="inline-flex items-center text-xs font-bold font-display uppercase tracking-widest text-teal-600 hover:text-teal-700 hover:gap-2.5 transition-all group/btn cursor-pointer"
                  >
                    <span>Discover Legacy</span>
                    <ArrowRight size={14} className="ml-1 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Core Programs Spotlight Section - Auto-rotating Premium Carousel */}
      <AcademicProgramsCarousel setCurrentTab={setCurrentTab} />

      {/* 5. Why Choose Don Bosco CBSE School */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Feature Cards */}
          <div className="flex flex-col justify-center space-y-8 w-full">
            <div className="space-y-4">
              <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-display block">
                THE DON BOSCO ADVANTAGE
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display leading-tight">
                An Institution Crafted Around Deep Potential
              </h2>
            </div>

            <div className="space-y-5">
              
              {/* Premium Feature Card 1 */}
              <div className="p-6 bg-white border border-gray-200/80 rounded-2xl flex gap-5 items-start shadow-sm hover:shadow-md hover:border-teal-200 hover:shadow-teal-100/50 transition-all duration-300">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl shrink-0">
                  <Award size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-950 font-display text-base">
                    44 Years of Pedagogic Heritage
                  </h4>
                  <p className="text-sm text-slate-650 font-sans leading-relaxed font-medium">
                    Nurturing high assessment pass records for several batches in Vijayawada since 1982 with strict alignment to CBSE.
                  </p>
                </div>
              </div>

              {/* Premium Feature Card 2 */}
              <div className="p-6 bg-white border border-gray-200/80 rounded-2xl flex gap-5 items-start shadow-sm hover:shadow-md hover:border-sky-200 hover:shadow-sky-100/50 transition-all duration-300">
                <div className="p-3 bg-sky-50 text-sky-600 rounded-xl shrink-0">
                  <BookOpen size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-950 font-display text-base">
                    Integrated STEM Workshops
                  </h4>
                  <p className="text-sm text-slate-650 font-sans leading-relaxed font-medium">
                    Access to ATL labs, chemistry blocks, digital library, and real hands-on practical tinkering modules to enrich knowledge.
                  </p>
                </div>
              </div>

              {/* Premium Feature Card 3 */}
              <div className="p-6 bg-white border border-gray-200/80 rounded-2xl flex gap-5 items-start shadow-sm hover:shadow-md hover:border-indigo-200 hover:shadow-indigo-100/50 transition-all duration-300">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
                  <Trophy size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-950 font-display text-base">
                    Balanced Health &amp; Sports
                  </h4>
                  <p className="text-sm text-slate-650 font-sans leading-relaxed font-medium">
                    Full drills, sportsmanship yards, volleyball modules, and yoga training to ensure supreme wellness.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Premium Interactive Showcase Mockup */}
          <div className="w-full relative group flex items-center justify-center">
            
            {/* Elegant Luxury Background Glow Spotlights */}
            <div className="absolute -top-10 -right-10 w-80 h-80 bg-teal-400/10 rounded-full blur-[80px] -z-10 transition-opacity opacity-75 group-hover:opacity-100 duration-500 animate-pulse-slow" />
            <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-sky-500/10 rounded-full blur-[80px] -z-10 transition-opacity opacity-70 group-hover:opacity-90 duration-500 animate-float-slow" />
            
            {/* macOS Browser Mockup Container */}
            <div className="w-full relative z-10 bg-white rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(14,165,233,0.06)] border border-gray-200/80 transition-all duration-500 hover:shadow-[0_30px_70px_rgba(13,148,136,0.12)] hover:-translate-y-1.5">
              
              {/* macOS Window Header Bar Mockup */}
              <div className="bg-gray-50/80 px-6 py-4 border-b border-gray-200/60 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400 hover:bg-red-500 transition-colors" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400 hover:bg-yellow-500 transition-colors" />
                  <div className="w-3 h-3 rounded-full bg-green-400 hover:bg-green-500 transition-colors" />
                </div>
                
                {/* Clean domain bar */}
                <div className="flex items-center gap-1.5 px-6 py-1 bg-white rounded-lg border border-gray-200/80 text-[11px] text-gray-550 font-sans tracking-wide font-medium shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                  <span className="text-teal-500">🔒</span>
                  <span>donboscoschool.edu.in</span>
                </div>
                
                {/* Spacer to keep domain bar centered */}
                <div className="w-[50px] hidden sm:block" />
              </div>
              
              {/* Bright, high-visibility image showcase */}
              <div className="relative aspect-[16/10] w-full overflow-hidden select-none">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsjmmwg5SLe6spVOTilurDWntUdICgVU6ObW5nGQgv-1v7Yi5o2t1KRnu5OwZ1BEo-s7s_3EiQDlKiT0jpcrK7YUORavYsL6U2HsNbxnzZcsbkkCWaAtcMmceQcBXEdLCjfi5LZdEHNa32T6e_-CwrusP_QTcGQ9z3t_JDKMC9K28p90TYJoUCEviikxr1csrrYhXnmYhN9aWHaxxa3wZc2Nk7IxBlmG_1pqAzjwgkqNu5Xa5jBeMpvYStkMOidWUwiVZadYU2YaA" 
                  alt="Don Bosco Students Assembly Preview" 
                  className="w-full h-full object-cover brightness-[1.02] contrast-[1.01] transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent to-sky-50/40">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-200/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-display block">
              STUDENT & PARENT SUCCESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-955">
              Our Impact in Their Words
            </h2>
            <div className="w-16 h-1 bg-teal-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="p-8 sm:p-10 rounded-3xl border border-gray-200/80 bg-white relative flex flex-col justify-between hover:shadow-[0_20px_40px_rgba(14,165,233,0.06)] hover:border-sky-200 transition-all duration-300">
              <span className="absolute top-8 right-8 text-8xl font-serif text-teal-500/10 select-none">“</span>
              <p className="text-base sm:text-lg italic text-slate-700 mb-8 leading-relaxed font-sans font-medium relative z-10">
                "I have seen a lot of improvements in my son after joining this school. One thing I like the most about this school is that they focus on child centered education rather than teacher centered education and help the child in their overall development."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-700 font-extrabold flex items-center justify-center font-display text-lg">
                  S
                </div>
                <div>
                  <h4 className="font-bold text-slate-950 font-display">Mrs. Sameera</h4>
                  <p className="text-xs text-slate-600 font-medium">Proud Parent of Rahul</p>
                </div>
              </div>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl border border-gray-200/80 bg-white relative flex flex-col justify-between hover:shadow-[0_20px_40px_rgba(14,165,233,0.06)] hover:border-sky-200 transition-all duration-300">
              <span className="absolute top-8 right-8 text-8xl font-serif text-teal-500/10 select-none">“</span>
              <p className="text-base sm:text-lg italic text-slate-700 mb-8 leading-relaxed font-sans font-medium relative z-10">
                "It is one of the best schools in terms of moral standards and discipline. The environment is extremely peaceful and the students are actively motivated to take part in science exhibits and innovative tinkering workshops. Truly transformative."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-sky-50 text-sky-700 font-extrabold flex items-center justify-center font-display text-lg">
                  O
                </div>
                <div>
                  <h4 className="font-bold text-slate-950 font-display">Omkar Reddy</h4>
                  <p className="text-xs text-slate-600 font-medium">Class of 2021 Alumni</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Working Scheduler Form Area - Visit Campus */}
      <section id="visit-scheduler" className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        <div className="p-8 sm:p-12 rounded-[36px] border border-gray-200/80 shadow-[0_20px_50px_rgba(14,165,233,0.06)] bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-teal-100/30 rounded-full blur-3xl -z-10 animate-pulse-slow" />
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <h2 className="text-3xl font-extrabold text-slate-955 font-display">
              Join and Compare: Schedule a Visit
            </h2>
            <p className="text-sm text-slate-650 font-medium">
              Take an interactive guided session around our smart classrooms, Atal Tinkering Labs, chemistry blocks, and counseling centers.
            </p>
          </div>

          <form onSubmit={handleScheduleVisit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-2 font-display">
                  Your Full Name
                </label>
                <input 
                  type="text" 
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="e.g. Anand Kumar" 
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 text-slate-900 transition-all font-medium"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-2 font-display">
                  Contact Number
                </label>
                <input 
                  type="tel" 
                  value={visitorPhone}
                  onChange={(e) => setVisitorPhone(e.target.value)}
                  placeholder="e.g. +91 91234 56789" 
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 text-slate-900 transition-all font-medium"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-2 font-display">
                  Preferred Date
                </label>
                <input 
                  type="date" 
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 text-slate-900 transition-all font-medium"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-2 font-display">
                  Preferred Time Slot
                </label>
                <select 
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 text-slate-900 transition-all font-medium cursor-pointer"
                >
                  <option value="">Select Time Slot</option>
                  <option value="09:00 AM - 11:30 AM">09:00 AM - 11:30 AM</option>
                  <option value="11:30 AM - 01:30 PM">11:30 AM - 01:30 PM</option>
                  <option value="02:30 PM - 04:00 PM">02:30 PM - 04:00 PM</option>
                </select>
              </div>

            </div>

            {visitError && (
              <p className="text-rose-500 text-xs font-semibold text-center">{visitError}</p>
            )}

            {visitSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-emerald-50 border border-emerald-250 rounded-xl text-center"
              >
                <p className="text-emerald-700 text-sm font-semibold">
                  ✓ Campus Tour Slot Request Registered! Our representative will contact you on your registered mobile number shortly to confirm.
                </p>
              </motion.div>
            )}

            <div className="text-center pt-2">
              <button 
                type="submit"
                className="px-10 py-4 bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold font-display uppercase tracking-wider text-xs rounded-full shadow-lg shadow-teal-500/10 hover:shadow-xl hover:shadow-teal-500/20 hover:-translate-y-0.5 active:translate-y-0 active:scale-98 transition-all duration-300 text-center select-none cursor-pointer"
              >
                Book Guided Visit
              </button>
            </div>

          </form>
        </div>
      </section>
    </div>
  );
}
