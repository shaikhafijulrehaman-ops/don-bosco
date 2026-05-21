import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';

interface AcademicProgramsCarouselProps {
  setCurrentTab: (tab: string) => void;
}

const programs = [
  {
    id: 1,
    badge: "GRADES I - V",
    title: "Primary Education",
    description: "Laying key foundations in literacy, logic, and self-awareness through playfields, tactile blocks, drawing lessons, and activity-based visual curricula.",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0uh3PtcckqZJk4O5OY9FXSCd_Q35gP6d9whGC0w7FzSR08kDGxJuadtQPAxPyH2tSNHVEVx_JVPzOdnWBJ6dXndKC8UGO5KfaT-I7qxkSY4BkfDyjbYQOHzlk_mA2_jQI0619lR9-7xNA3wMX6wcrhomVDld4uBcWjdLLVxJJC5yHPRFUXByG9JeXpmQKXzpBEKg6kkQ6vm0gamlW3rqKOpwhtZIajPFiV7e9mfMr7r_AajcTsO61NxgQww",
    buttonText: "VIEW CORE VALUES",
    tabTarget: "about"
  },
  {
    id: 2,
    badge: "GRADES VI - X",
    title: "High School Stream",
    description: "Fostering critical thinking, advanced science experimentation, CBSE prep excellence, model building, and comprehensive analytical mathematical skills.",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0ugZV4TO1ZQVa0RqSy-RlLEOhI9HqpX_32EG0X5jE2ztD1AuMxEUOV52PfWVPnKYl53Mhg_rwb6ZBKaOarqeaFmrx1E14ritgbOShoUvkDcetTzWeJ1O8Y_1YuJO_eqLLjU5drjEZSpYKK5ACfLRVCRKigsrEZRnLRypv3Y16U6QQDFB_LoXhPMId7cyc3Zg8taFkYUVYpuzoNIVVDLOAqGyzbFNQ4YDiQh4RnuiOTyrefnXU7AxK0dXFYU",
    buttonText: "VIEW BOARD ACADEMICS",
    tabTarget: "disclosure"
  },
  {
    id: 3,
    badge: "IIT/FOUNDATION",
    title: "IIT & STEM Foundation",
    description: "Integrated JEE and NEET syllabus preparation alongside our state-of-the-art Atal Tinkering Lab robotics workshops, code simulators, and 3D printing.",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0uity7Jn5simuhYPlcOAD2PxtT6XFUgJrVey8zLPuxU-aNl2G-ELXwbL2WYz9uSTuf6DHaXGqBfZy3YQNXvbtSlTSUES2-Dw0hWDLKih18RiuoBavHZTWIalA9bPVOsG6fyfcYgsMtUOAQgqhjrqW1VhhbW153NFOhQSdavDtLcYxoTF3iRg7h-mcuoDDrJXsBSXAkPuW49ogbyZDtMSY_T1v4Q74vRiSWqF6z3Bi98T_aKlovBfypnnHg",
    buttonText: "EXPLORE INFRASTRUCTURE",
    tabTarget: "disclosure"
  }
];

export default function AcademicProgramsCarousel({ setCurrentTab }: AcademicProgramsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isPaused, setIsPaused] = useState(false);

  // Core slide functions wrapped with useCallback to keep reference stable
  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % programs.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + programs.length) % programs.length);
  }, []);

  const handleDotClick = (index: number) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Self-repairing autoplay setup
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      handleNext();
    }, 3500); // Rotates every 3.5 seconds
    return () => clearInterval(interval);
  }, [currentIndex, isPaused, handleNext]);

  // Framer Motion slide variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 350, damping: 35 },
        opacity: { duration: 0.35 },
        scale: { duration: 0.35 }
      }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: "spring", stiffness: 350, damping: 35 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 }
      }
    })
  };

  const handleDragEnd = (event: any, info: any) => {
    const sweepThreshold = 50;
    if (info.offset.x > sweepThreshold) {
      handlePrev();
    } else if (info.offset.x < -sweepThreshold) {
      handleNext();
    }
  };

  const currentProgram = programs[currentIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/10 dark:from-slate-950 dark:via-gray-950 dark:to-slate-900/60 py-24 px-4 sm:px-6 lg:px-8 border-t border-b border-gray-100/60 dark:border-gray-800/40">
      
      {/* Absolute modern atmospheric glowing orbs */}
      <div className="absolute top-1/4 left-5 w-72 h-72 bg-indigo-200/20 dark:bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none animate-pulse duration-[8s]" />
      <div className="absolute bottom-1/4 right-5 w-96 h-96 bg-emerald-200/10 dark:bg-emerald-950/5 rounded-full blur-[100px] pointer-events-none animate-pulse duration-[12s]" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Entrance text block */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-16"
        >
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest font-display block uppercase">
            ACADEMIC SPECTRUM
          </span>
          <h2 id="academic-programs-carousel" className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-display tracking-tight leading-none">
            Academic Programs
          </h2>
          <div className="w-16 h-1 bg-emerald-500 mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-slate-gray dark:text-gray-300 leading-relaxed font-sans pt-2">
            Explore our state-of-the-art educational framework, featuring curriculum modules for early steps, advanced high-school boards, and competitive STEM foundation training.
          </p>
        </motion.div>

        {/* Sliding card workspace */}
        <div className="flex flex-col items-center justify-center">
          
          <div className="relative w-full max-w-3xl flex items-center justify-between gap-4">
            
            {/* Desktop Navigation Arrows (hidden on very small mobiles for negative space clarity) */}
            <button
              onClick={() => {
                handlePrev();
                setIsPaused(true);
                setTimeout(() => setIsPaused(false), 5000); // Resume auto-play after 5s pause on click
              }}
              className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-white dark:bg-slate-900 border border-gray-150 dark:border-white/10 text-slate-700 dark:text-white shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer hover:bg-emerald-50 hover:text-white dark:hover:bg-emerald-550 dark:hover:bg-emerald-500 hover:border-emerald-500 shrink-0 select-none"
              aria-label="Previous Program"
            >
              <ArrowLeft size={18} />
            </button>

            {/* Central Slide Window */}
            <div 
              className="w-full flex-grow overflow-hidden relative min-h-[500px] sm:min-h-[580px] md:min-h-[640px]"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={currentProgram.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={handleDragEnd}
                  className="absolute inset-0 w-full h-full flex flex-col glass-panel rounded-[32px] overflow-hidden border border-white/60 shadow-xl cursor-grab active:cursor-grabbing group select-none hover:scale-[1.005] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(16,185,129,0.04)]"
                >
                  {/* High Quality Classroom Image Container */}
                  <div className="relative w-full aspect-[16/9] sm:aspect-[16/10] overflow-hidden shrink-0">
                    <img 
                      src={currentProgram.imageUrl} 
                      alt={currentProgram.title} 
                      className="w-full h-full object-cover pointer-events-none group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    
                    {/* Dark gradient overlap for extra readability on the float badge */}
                    <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />

                    {/* Highly Polished Floating Badge */}
                    <div className="absolute top-6 left-6 px-4 py-2 bg-emerald-500 text-white text-[10px] sm:text-xs font-extrabold font-display tracking-widest rounded-xl shadow-lg shadow-emerald-500/20 uppercase">
                      {currentProgram.badge}
                    </div>
                  </div>

                  {/* Program Text & Action details */}
                  <div className="p-8 sm:p-12 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display mb-4 tracking-tight">
                        {currentProgram.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-gray dark:text-gray-300 leading-relaxed font-sans mb-8">
                        {currentProgram.description}
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentTab(currentProgram.tabTarget);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2 text-xs font-bold font-display uppercase tracking-widest text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 active:scale-95 transition-all select-none cursor-pointer"
                      >
                        <span className="border-b-2 border-transparent hover:border-emerald-500 transition-colors py-0.5">
                          {currentProgram.buttonText}
                        </span>
                        <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              onClick={() => {
                handleNext();
                setIsPaused(true);
                setTimeout(() => setIsPaused(false), 5000); // Resume auto-play after 5s pause on click
              }}
              className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-white dark:bg-slate-900 border border-gray-150 dark:border-white/10 text-slate-700 dark:text-white shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 hover:border-emerald-500 shrink-0 select-none"
              aria-label="Next Program"
            >
              <ArrowRight size={18} />
            </button>

          </div>

          {/* Mobile indicator row: Swipe arrows and dot pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-3xl mt-12 gap-6 px-4">
            
            {/* Arrows for mobile viewports */}
            <div className="flex items-center gap-3 lg:hidden order-2 sm:order-1">
              <button
                onClick={() => {
                  handlePrev();
                  setIsPaused(true);
                  setTimeout(() => setIsPaused(false), 5000);
                }}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-gray-150 dark:border-white/10 text-slate-700 dark:text-white shadow-sm hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 active:scale-90 transition-all cursor-pointer"
                aria-label="Previous Program"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                onClick={() => {
                  handleNext();
                  setIsPaused(true);
                  setTimeout(() => setIsPaused(false), 5000);
                }}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-gray-150 dark:border-white/10 text-slate-700 dark:text-white shadow-sm hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 active:scale-90 transition-all cursor-pointer"
                aria-label="Next Program"
              >
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Active dots layout list */}
            <div className="flex justify-center items-center gap-2.5 order-1 sm:order-2 mx-auto sm:mx-0">
              {programs.map((prog, idx) => (
                <button
                  key={prog.id}
                  onClick={() => {
                    handleDotClick(idx);
                    setIsPaused(true);
                    setTimeout(() => setIsPaused(false), 5000);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx 
                      ? 'w-10 bg-emerald-500' 
                      : 'w-2.5 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          {/* Secondary guided interaction row */}
          <div className="mt-16 text-center select-none">
            <button 
              onClick={() => {
                const formElem = document.getElementById('visit-scheduler');
                if (formElem) {
                  formElem.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-10 py-4 bg-[#10B981] hover:bg-[#059669] text-white font-bold font-display uppercase tracking-wider text-xs rounded-full shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-98 transition-all duration-300 select-none cursor-pointer"
            >
              Schedule a Campus Tour
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
