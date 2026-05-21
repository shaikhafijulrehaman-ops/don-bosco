import { Award, BookOpen, Clock, Heart, ShieldCheck, Smile, School } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const milestones = [
    { year: '1982', title: 'Humble Foundations', desc: 'Opened our doors with 120 primary learners to serve children with stress-free child-centric learning setups.' },
    { year: '1995', title: 'CBSE Affiliation Milestone', desc: 'Affiliated with the Central Board of Secondary Education (CBSE), New Delhi, implementing scientific testing regimes.' },
    { year: '2010', title: 'Advanced Science Wing Launch', desc: 'Introduced state-of-the-art computer networks, custom chemistry hubs, and full-spectrum labs.' },
    { year: '2018', title: 'Atal Tinkering Lab Setup', desc: 'Selected by the Government of India to host a model ATL lab focusing on drone designs, robotics, and 3D prototyping.' },
    { year: '2025', title: 'International Design Awards', desc: 'Honored as the "Best Disciplined Digital CBSE School of Vijayawada" for our blended Learning Management Systems.' }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. Header Banner */}
      <section className="relative bg-gradient-to-br from-[#EEF8FF] via-[#E8FAF0] to-[#F4F9FF] py-24 overflow-hidden select-none border-b border-sky-100">
        {/* Animated background blobs for the banner */}
        <div className="absolute top-1/2 left-10 w-72 h-72 bg-sky-200/30 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-teal-200/20 rounded-full blur-[100px] pointer-events-none animate-float-slow" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left space-y-4">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-display block">
            ESTABLISHED 1982
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-slate-955 leading-tight">
            Our Legacy, Your Horizon
          </h1>
          <p className="text-sm sm:text-base text-slate-650 max-w-2xl font-sans font-medium leading-relaxed">
            For more than 44 years, Don Bosco CBSE School has stood as a beacon of academic excellence, holistic moral instruction, and digital-ready capabilities in Vijayawada.
          </p>
        </div>
      </section>

      {/* 2. Welcome Letter from the Principal */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 md:p-16 border border-gray-200/80 shadow-[0_20px_50px_rgba(14,165,233,0.06)] bg-white rounded-[32px] flex flex-col lg:flex-row gap-12 items-stretch">
          
          <div className="w-full lg:w-1/3 shrink-0 flex flex-col justify-between items-center bg-sky-50/40 p-8 rounded-2xl border border-sky-100/50">
            <div className="relative w-64 h-80 rounded-2xl overflow-hidden border-4 border-teal-250/20 shadow-md bg-white">
              <div className="absolute inset-0 bg-teal-50 opacity-10" />
              <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
                <School size={80} className="text-teal-600 mb-4" />
                <p className="text-lg font-bold text-slate-950 font-display">Brother Joseph Thomas</p>
                <p className="text-xs text-teal-600 font-bold uppercase tracking-wider mt-1">School Principal</p>
              </div>
            </div>
            
            <div className="mt-6 text-center space-y-1">
              <h4 className="text-base font-bold text-slate-955 font-display">
                Brother Joseph Thomas, M.Ed.
              </h4>
              <p className="text-xs text-slate-600 font-medium">
                42nd Superior General Assembly Trustee
              </p>
              <p className="text-[10px] text-teal-600 font-bold uppercase tracking-wider">
                Served Since 2018
              </p>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <span className="inline-block p-2 bg-teal-55 text-teal-700 rounded-xl text-xs font-bold font-display uppercase tracking-wider">
                Message from Principal Desk
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-955 font-display leading-tight">
                "Fostering Morality, Crafting Genius"
              </h2>
              
              <div className="text-sm sm:text-base text-slate-650 space-y-4 leading-relaxed font-sans font-medium">
                <p>
                  Dear Students, Parents, and Patrons,
                </p>
                <p>
                  It is my absolute honor to welcome you to the virtual portal of Don Bosco CBSE School. Since our foundation, we have strived to build a rich culture that treats educational instruction not as mechanical scoring, but as the blossoming of holistic, stress-free minds.
                </p>
                <p>
                  Our core pedagogical philosophy aligns with the principles of collaborative activity, experiential model making, and critical inquiry. In a modern era powered heavily by artificial intelligence, robotics, and complex networks, our children must learn to align analytical speed with heavy character, profound morals, and a sense of shared responsibility.
                </p>
                <p>
                  Our teachers act as collaborative directors rather than strict monitors. Through smart visual classrooms, Atal Tinkering Labs, extensive debate, and dedicated health drills, we make sure each Don Bosco candidate leaves our yard with an open logical mind, and a warm empathetic soul.
                </p>
                <p>
                  I welcome you to partner with us in this glorious, character-building journey. Let us craft excellent citizens for the tomorrow who believe in honesty, discipline, and discovery.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-sky-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="block font-serif text-lg font-bold text-slate-950">Bro. Joseph Thomas</span>
                <span className="block text-xs text-slate-600 font-medium">Principal Trustee, Don Bosco Society</span>
              </div>
              <div className="p-3 bg-teal-50 rounded-xl text-xs font-bold text-teal-800">
                ⭐ Rated "Vijayawada Exemplary CBSE Principal" 2024
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. Luxury Interactive Timeline */}
      <section className="py-20 bg-gradient-to-b from-transparent via-sky-50/20 to-transparent border-t border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-display block">
              OUR HISTORICAL TIMELINE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-955 font-display">
              A Journey of Dedication
            </h2>
            <p className="text-sm text-slate-650 font-sans font-medium">
              Tracing 44 years of developmental steps that shaped Don Bosco into the gold-standard educational icon of Vijayawada.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Center Timeline Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-sky-100 -translate-x-1/2" />

            <div className="space-y-16">
              {milestones.map((st, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={st.year} className={`relative flex flex-col md:flex-row ${isEven ? 'md:flex-row-reverse' : ''} gap-8 items-start`}>
                    
                    {/* Circle Pin */}
                    <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-teal-500 border-4 border-white z-10 shadow-md -translate-x-1/2" />

                    {/* Content Block */}
                    <div className="w-full md:w-[45%] pl-12 md:pl-0">
                      <div className="p-8 rounded-2xl border border-gray-200/80 bg-white shadow-sm hover:shadow-[0_15px_30px_rgba(14,165,233,0.06)] hover:border-sky-200 hover:scale-[1.01] transition-all duration-300">
                        <span className="text-2xl font-extrabold font-display text-teal-600 block mb-2">
                          {st.year}
                        </span>
                        <h3 className="text-lg font-bold text-slate-955 font-display mb-2">
                          {st.title}
                        </h3>
                        <p className="text-sm text-slate-650 leading-relaxed font-sans font-medium">
                          {st.desc}
                        </p>
                      </div>
                    </div>

                    {/* Empty Space filler for symmetry */}
                    <div className="hidden md:block w-[45%]" />

                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* 4. Governing Body & Core Trustees */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-display block">
            LEADERSHIP TEAM
          </span>
          <h2 className="text-3xl font-extrabold text-slate-955 font-display">
            The School Management Board
          </h2>
          <p className="text-sm text-slate-650 font-sans font-medium">
            Governed by world-class educators, social workers, and community trustees dedicated to managing flawless standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <div className="p-8 rounded-2xl border border-gray-200/80 bg-white text-center space-y-3 shadow-sm hover:shadow-[0_15px_30px_rgba(14,165,233,0.06)] hover:border-sky-250 transition-all duration-300">
            <span className="inline-flex p-4 bg-teal-50 text-teal-600 rounded-full mb-1">
              <ShieldCheck size={28} />
            </span>
            <h3 className="text-lg font-bold text-slate-955 font-display">
              Father Jacob Mathew
            </h3>
            <p className="text-xs text-teal-600 font-bold uppercase tracking-wider font-display">
              Chairman Director
            </p>
            <p className="text-sm text-slate-650 font-sans leading-relaxed font-medium">
              Guides overall moral curricula and steers resources to align with social upliftment priorities.
            </p>
          </div>

          <div className="p-8 rounded-2xl border border-gray-200/80 bg-white text-center space-y-3 shadow-sm hover:shadow-[0_15px_30px_rgba(14,165,233,0.06)] hover:border-sky-250 transition-all duration-300">
            <span className="inline-flex p-4 bg-sky-50 text-sky-600 rounded-full mb-1">
              <BookOpen size={28} />
            </span>
            <h3 className="text-lg font-bold text-slate-955 font-display">
              Dr. Sandhya Cherian, Ph.D.
            </h3>
            <p className="text-xs text-teal-600 font-bold uppercase tracking-wider font-display">
              Academic Advisor
            </p>
            <p className="text-sm text-slate-650 font-sans leading-relaxed font-medium">
              Formulates cognitive testing programs, reviews teacher skill upgrades, and advises on CBSE developments.
            </p>
          </div>

          <div className="p-8 rounded-2xl border border-gray-200/80 bg-white text-center space-y-3 shadow-sm hover:shadow-[0_15px_30px_rgba(14,165,233,0.06)] hover:border-sky-250 transition-all duration-300">
            <span className="inline-flex p-4 bg-indigo-50 text-indigo-600 rounded-full mb-1">
              <Smile size={28} />
            </span>
            <h3 className="text-lg font-bold text-slate-955 font-display">
              Mr. Nageshwar Rao, M.Tech.
            </h3>
            <p className="text-xs text-teal-600 font-bold uppercase tracking-wider font-display">
              Technology Coordinator
            </p>
            <p className="text-sm text-slate-650 font-sans leading-relaxed font-medium">
              Manages infrastructure inside Atal Tinkering Labs, robotics events, coding sandboxes, and safety monitoring.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
