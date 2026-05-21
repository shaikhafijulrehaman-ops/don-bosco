import { useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Laptop, Video, Bus, Award, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Facilities() {
  const [sliderIndex, setSliderIndex] = useState(0);

  const slides = [
    {
      title: 'Smart Learning Classrooms',
      image: 'https://lh3.googleusercontent.com/aida/ADBb0uh3PtcckqZJk4O5OY9FXSCd_Q35gP6d9whGC0w7FzSR08kDGxJuadtQPAxPyH2tSNHVEVx_JVPzOdnWBJ6dXndKC8UGO5KfaT-I7qxkSY4BkfDyjbYQOHzlk_mA2_jQI0619lR9-7xNA3wMX6wcrhomVDld4uBcWjdLLVxJJC5yHPRFUXByG9JeXpmQKXzpBEKg6kkQ6vm0gamlW3rqKOpwhtZIajPFiV7e9mfMr7r_AajcTsO61NxgQww',
      desc: 'Our academic rooms are fitted with digital writing boards, custom projectors, climate control, and ergonomically paired furniture to support healthy posture.',
      highlight: 'Interactive touch projector boards'
    },
    {
      title: 'Digital Research Library',
      image: 'https://lh3.googleusercontent.com/aida/ADBb0uity7Jn5simuhYPlcOAD2PxtT6XFUgJrVey8zLPuxU-aNl2G-ELXwbL2WYz9uSTuf6DHaXGqBfZy3YQNXvbtSlTSUES2-Dw0hWDLKih18RiuoBavHZTWIalA9bPVOsG6fyfcYgsMtUOAQgqhjrqW1VhhbW153NFOhQSdavDtLcYxoTF3iRg7h-mcuoDDrJXsBSXAkPuW49ogbyZDtMSY_T1v4Q74vRiSWqF6z3Bi98T_aKlovBfypnnHg',
      desc: 'Quiet, airy reading blocks housing over 15,000 national reference publications, literary books, board question records, and standalone high-speed coding nodes.',
      highlight: '15,000+ educational print volumes'
    },
    {
      title: 'Chemistry & Physics Blocks',
      image: 'https://lh3.googleusercontent.com/aida/ADBb0ugZV4TO1ZQVa0RqSy-RlLEOhI9HqpX_32EG0X5jE2ztD1AuMxEUOV52PfWVPnKYl53Mhg_rwb6ZBKaOarqeaFmrx1E14ritgbOShoUvkDcetTzWeJ1O8Y_1YuJO_eqLLjU5drjEZSpYKK5ACfLRVCRKigsrEZRnLRypv3Y16U6QQDFB_LoXhPMId7cyc3Zg8taFkYUVYpuzoNIVVDLOAqGyzbFNQ4YDiQh4RnuiOTyrefnXU7AxK0dXFYU',
      desc: 'Fitted with advanced safety modules, state-of-the-art experiment kits, diagnostic weights, and interactive instruction screens for practical excellence.',
      highlight: 'Full fire security & safe exhaust hooding'
    },
    {
      title: 'Community Assembly Yard',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsjmmwg5SLe6spVOTilurDWntUdICgVU6ObW5nGQgv-1v7Yi5o2t1KRnu5OwZ1BEo-s7s_3EiQDlKiT0jpcrK7YUORavYsL6U2HsNbxnzZcsbkkCWaAtcMmceQcBXEdLCjfi5LZdEHNa32T6e_-CwrusP_QTcGQ9z3t_JDKMC9K28p90TYJoUCEviikxr1csrrYhXnmYhN9aWHaxxa3wZc2Nk7IxBlmG_1pqAzjwgkqNu5Xa5jBeMpvYStkMOidWUwiVZadYU2YaA',
      desc: 'A spacious open yard promoting physical morning drills, community prayers, volleyball contests, drill grids, and social integration activities.',
      highlight: 'Polished anti-skid sport layouts'
    }
  ];

  const handleNextSlide = () => {
    setSliderIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setSliderIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. Header Banner */}
      <section className="relative bg-primary-navy text-white py-20 overflow-hidden select-none">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDb4fYeTqvXRTSqaHtrz5Vs3kqXkt2kbrBjm0i5qtcGKoebRRaZ8kCJ1kve-s4YYOzgDWMAmGhf0SO2-c4-o9W6ExwPssBJ0k4qnsJ3Tuo8a_9azSBL6djNN2N3RvMB0jEpFTHRMlI15cDTMH9E9ld7ZlxA1pBp6IwnvREOPt7hdZIhH5IAo4VEO2wptxGtJtUD1p5qAAj-oWDCLEzAvWXzbNJqTYtOPkD8csc-V61UC9LsNREv0I9ZoUvMTfXDzuyVoCYgZqHl9KE" 
            alt="Campus Facilities Banner" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/95 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left space-y-4">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest font-display block">
            WORLD-CLASS INFRASTRUCTURE
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-tight">
            Designed for Holistic Growth
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl">
            A premium educational environment fitted with smart visual tools, cutting edge science blocks, surveillance systems, and high standards of digital comfort.
          </p>
        </div>
      </section>

      {/* 2. Interactive Facility Showcase Slider */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest font-display block">
            INTERACTIVE SLIDECENTRAL
          </span>
          <h2 className="text-3xl font-extrabold text-primary-navy dark:text-white font-display">
            Explore Our Spaces
          </h2>
          <p className="text-sm text-slate-gray dark:text-gray-300">
            Click left or right below to navigate through the high-fidelity structures across our smart campus layout.
          </p>
        </div>

        {/* Slider Box */}
        <div className="bg-white dark:bg-primary-navy rounded-[36px] overflow-hidden border border-gray-100 dark:border-gray-800 shadow-xl flex flex-col md:flex-row min-h-[480px]">
          
          {/* Active Image Box */}
          <div className="w-full md:w-1/2 relative min-h-[280px] md:min-h-auto overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img 
                key={sliderIndex}
                src={slides[sliderIndex].image} 
                alt={slides[sliderIndex].title} 
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute bottom-6 left-6 px-4 py-2 bg-primary-navy/80 hover:bg-black/90 text-white backdrop-blur-sm rounded-xl text-xs font-bold font-display uppercase tracking-wider select-none">
              ★ {slides[sliderIndex].highlight}
            </div>
          </div>

          {/* Slide Description Details Box */}
          <div className="w-full md:w-1/2 p-8 sm:p-12 md:p-16 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs font-bold font-display text-amber-500 tracking-wider uppercase">
                <span>Infrastructure Module</span>
                <span>{sliderIndex + 1} / {slides.length}</span>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={sliderIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <h3 className="text-2xl sm:text-3xl font-bold text-primary-navy dark:text-white font-display leading-tight">
                    {slides[sliderIndex].title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-gray dark:text-gray-300 leading-relaxed font-sans">
                    {slides[sliderIndex].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Controls */}
            <div className="flex gap-4 pt-10 border-t border-gray-100 dark:border-gray-800 select-none">
              <button 
                onClick={handlePrevSlide}
                className="p-3.5 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-850 text-slate-gray dark:text-white rounded-full transition-colors active:scale-90"
                title="Previous Slide"
              >
                <ArrowLeft size={18} />
              </button>
              <button 
                onClick={handleNextSlide}
                className="p-3.5 bg-primary-navy dark:bg-white text-white dark:text-primary-navy hover:bg-opacity-95 rounded-full transition-colors shadow-md active:scale-90"
                title="Next Slide"
              >
                <ArrowRight size={18} />
              </button>
            </div>

          </div>

        </div>

      </section>

      {/* 3. Auxiliary Core Utilities Matrix (CCTV, Systems, Buses) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest font-display block">
            UTILITIES & INTEGRITY
          </span>
          <h2 className="text-3xl font-extrabold text-primary-navy dark:text-white font-display">
            Supportive Tech Frameworks
          </h2>
          <p className="text-sm text-slate-gray dark:text-gray-300">
            Enforcing strict protocols of security, student diagnostic health, and safe bus tracking fleets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 select-none">
          
          <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-850 p-8 rounded-3xl space-y-4 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <span className="inline-flex p-3 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-2xl">
                <Laptop size={24} />
              </span>
              <h4 className="text-lg font-bold text-primary-navy dark:text-white font-display">Computer Labs Network</h4>
              <p className="text-sm text-slate-gray dark:text-gray-300 leading-relaxed font-sans">
                Broadband fiber lines connected to 60+ individual terminals loaded with Scratch compilers, algorithmic visualizers, Python, and CAD software.
              </p>
            </div>
            <div className="text-xs font-bold text-indigo-600 font-display">60+ Core System Terminals</div>
          </div>

          <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-850 p-8 rounded-3xl space-y-4 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <span className="inline-flex p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-2xl">
                <Video size={24} />
              </span>
              <h4 className="text-lg font-bold text-primary-navy dark:text-white font-display">CCTV &amp; Student Safety</h4>
              <p className="text-sm text-slate-gray dark:text-gray-300 leading-relaxed font-sans">
                Full-spectrum security with surveillance feeds in classrooms, laboratory alleys, sports arenas, and school entrance yards, supervised by technical guards.
              </p>
            </div>
            <div className="text-xs font-bold text-amber-600 font-display">24x7 Security Monitoring</div>
          </div>

          <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-850 p-8 rounded-3xl space-y-4 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <span className="inline-flex p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-2xl">
                <Bus size={24} />
              </span>
              <h4 className="text-lg font-bold text-primary-navy dark:text-white font-display">GPS Safe Transport Fleet</h4>
              <p className="text-sm text-slate-gray dark:text-gray-300 leading-relaxed font-sans">
                A modern fleet of tracking-fitted school buses driven by verified personnel covering Vijayawada divisions efficiently.
              </p>
            </div>
            <div className="text-xs font-bold text-emerald-600 font-display">Live Route GPS Integration</div>
          </div>

        </div>

      </section>

    </div>
  );
}
