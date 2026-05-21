import { BookOpen, Layers, Award, Terminal, Calendar, Award as StarIcon } from 'lucide-react';

export default function Academics() {
  const sections = [
    {
      id: 'pre-primary',
      title: 'Pre-Primary Wings (Nursery & LKG/UKG)',
      focus: 'Activity-based social, cognitive and sensory motor development.',
      desc: 'Our pre-primary section uses a blended Montessori-experiential curriculum. Children learn through clay modelling, sensory drawing boards, blocks, and language drills to create happy associations with knowledge.',
      subjects: ['Alphabetic & Phonetics Core', 'Basic Number Sense', 'Drawing, Origami & Finger Painting', 'Eurythmics Music & Rhymes']
    },
    {
      id: 'primary',
      title: 'Primary Steps (Grades I - V)',
      focus: 'Critical numeracy, linguistic competence, scientific exploration.',
      desc: 'Aligning with National Education Policy (NEP) guidelines, our primary wing builds strong foundational reading skills, basic mental mathematics, ecological awareness, and introduces computational structures.',
      subjects: ['English Literature & Grammar', 'Mathematics (Foundations & Shapes)', 'Environmental Studies (EVS)', 'Second Language (Hindi/Telugu)', 'Computer Drawing & Scratch Coding']
    },
    {
      id: 'high-school',
      title: 'High School Wings (Grades VI - X)',
      focus: 'Rigorous academic prep, specialized science experimental practices.',
      desc: 'Designed around deep conceptual mastery. Students are equipped to perform detailed physics/chemistry experiments, write structural historical essay papers, and master board assessment patterns smoothly.',
      subjects: ['CBSE Advanced English', 'Mathematics (Algebra, Geometry)', 'General Science (Physics, Chemistry, Biology)', 'Social Sciences (History, Civics, Geography)', 'Information Tech / Artificial Intelligence']
    },
    {
      id: 'iit-foundation',
      title: 'IIT JEE & NEET Integrated Foundation',
      focus: 'Analytical reasoning, advanced conceptual speed, competitive edge.',
      desc: 'A flagship premium program where students receive dual syllabus coaching. Our experienced experts cover deep analytical concepts in Physics, Mathematics, and Chemistries to prepare students for national competitive examinations.',
      subjects: ['Advanced Physics (Mechanics, Optics)', 'Co-ordinate Geometry & Calculus Roots', 'Organic & Physical Chemical Structures', 'Logical Reasoning & Verbal Aptitude']
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. Header Banner */}
      <section className="relative bg-primary-navy text-white py-20 overflow-hidden select-none">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://lh3.googleusercontent.com/aida/ADBb0uh3PtcckqZJk4O5OY9FXSCd_Q35gP6d9whGC0w7FzSR08kDGxJuadtQPAxPyH2tSNHVEVx_JVPzOdnWBJ6dXndKC8UGO5KfaT-I7qxkSY4BkfDyjbYQOHzlk_mA2_jQI0619lR9-7xNA3wMX6wcrhomVDld4uBcWjdLLVxJJC5yHPRFUXByG9JeXpmQKXzpBEKg6kkQ6vm0gamlW3rqKOpwhtZIajPFiV7e9mfMr7r_AajcTsO61NxgQww" 
            alt="Students Studying" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/95 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left space-y-4">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest font-display block">
            CBSE AFFILIATION CODE: 130282
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-tight">
            Curricula of Distinction
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl">
            We follow the world-renowned CBSE curriculum, supplemented by our signature interactive workshops, mock assessment drills, and specialized digital coding sandboxes.
          </p>
        </div>
      </section>

      {/* 2. Path Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-12">
          {sections.map((sec, idx) => {
            const isOdd = idx % 2 !== 0;
            return (
              <div 
                key={sec.id}
                className={`bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 rounded-[28px] p-8 sm:p-12 shadow-sm flex flex-col lg:flex-row ${isOdd ? 'lg:flex-row-reverse' : ''} gap-12 items-center hover:shadow-md transition-all duration-300`}
              >
                
                {/* Text Block */}
                <div className="flex-1 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-xl">
                      {idx === 0 && <Layers size={22} />}
                      {idx === 1 && <BookOpen size={22} />}
                      {idx === 2 && <Award size={22} />}
                      {idx === 3 && <Terminal size={22} />}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-primary-navy dark:text-white font-display">
                      {sec.title}
                    </h3>
                  </div>

                  <p className="text-sm font-bold text-amber-600 dark:text-amber-450 uppercase tracking-wider font-display">
                    ★ FOCUS: {sec.focus}
                  </p>

                  <p className="text-sm sm:text-base text-slate-gray dark:text-gray-300 leading-relaxed font-sans">
                    {sec.desc}
                  </p>

                  {/* Subject Badges */}
                  <div className="space-y-3 pt-2">
                    <span className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 font-display">
                      Key Curriculum Subjects
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {sec.subjects.map(sub => (
                        <span 
                          key={sub}
                          className="px-3.5 py-1.5 bg-gray-50 dark:bg-gray-850/60 border border-gray-100 dark:border-gray-850 rounded-lg text-xs font-semibold text-primary-navy dark:text-gray-200"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Decoration Side Area */}
                <div className="w-full lg:w-1/3 aspect-[4/3] bg-gradient-to-tr from-primary-navy to-blue-950 dark:from-gray-900/60 dark:to-primary-navy/90 p-8 rounded-2xl flex flex-col justify-between text-white relative overflow-hidden shrink-0 border border-gray-100 dark:border-gray-800">
                  <span className="material-symbols-outlined absolute right-4 top-4 text-white/5 text-[150px] select-none pointer-events-none">
                    menu_book
                  </span>
                  <div>
                    <span className="text-amber-400 text-3xl font-extrabold font-display">0{idx + 1}</span>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest font-display block mt-1">Pathway Stream</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-white">Full-Day Board Syllabus</p>
                    <p className="text-xs text-gray-300">Continuous Assessment Frameworks</p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Operational Academic Guidelines */}
      <section className="bg-gradient-to-b from-gray-50/60 via-white to-gray-50/60 dark:from-transparent dark:to-transparent py-20 border-t border-b border-gray-100/50 dark:border-gray-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest font-display block">
              ACADEMIC CALENDAR & GRADES
            </span>
            <h2 className="text-3xl font-extrabold text-primary-navy dark:text-white font-display">
              Assessment Structure & Systems
            </h2>
            <p className="text-sm text-slate-gray dark:text-gray-300">
              Honoring CCE (Continuous and Comprehensive Evaluation) schemas prescribed by the board.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 p-8 rounded-3xl shadow-sm space-y-5">
              <h3 className="text-lg font-bold text-primary-navy dark:text-white font-display border-b border-gray-100 dark:border-gray-800 pb-3">
                Grading Percentiles Table
              </h3>
              <div className="overflow-x-auto select-none">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-gray-800 text-xs font-bold text-slate-gray dark:text-gray-400 uppercase tracking-wider">
                      <th className="py-2">Score Range</th>
                      <th className="py-2">Grade Scale</th>
                      <th className="py-2 text-right">Standard Grade Indicator</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 dark:divide-gray-850 text-slate-gray dark:text-gray-300 font-sans">
                    <tr>
                      <td className="py-2.5">91% - 100%</td>
                      <td className="py-2.5 font-bold text-emerald-600">A1</td>
                      <td className="py-2.5 text-right font-medium text-xs">Exemplary / Outstanding</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">81% - 90%</td>
                      <td className="py-2.5 font-bold text-blue-600">A2</td>
                      <td className="py-2.5 text-right font-medium text-xs">Very Good Standards</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">71% - 80%</td>
                      <td className="py-2.5 font-bold text-indigo-600">B1</td>
                      <td className="py-2.5 text-right font-medium text-xs">Good performance</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">61% - 70%</td>
                      <td className="py-2.5 font-bold text-amber-600">B2</td>
                      <td className="py-2.5 text-right font-medium text-xs">Above Average Steps</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">33% - 60%</td>
                      <td className="py-2.5 font-bold text-orange-600">C / D</td>
                      <td className="py-2.5 text-right font-medium text-xs">Sufficient / Needs Work</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 p-8 rounded-3xl shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-primary-navy dark:text-white font-display border-b border-gray-100 dark:border-gray-800 pb-3">
                Yearly Assessment Cycles
              </h3>
              <div className="space-y-4">
                
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-amber-100 dark:bg-amber-950/30 text-amber-800 dark:text-amber-400 rounded-lg font-bold text-xs shrink-0 font-display">
                    Term 1
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-primary-navy dark:text-white font-display">Formative & Mid-Term cycle (June - October)</h4>
                    <p className="text-xs text-slate-gray dark:text-gray-400 font-sans mt-0.5">Focuses on unit evaluations, laboratory projects, drawing assignments and a mid-term board examination.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 rounded-lg font-bold text-xs shrink-0 font-display">
                    Term 2
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-primary-navy dark:text-white font-display">Summative & Final Showcase (November - March)</h4>
                    <p className="text-xs text-slate-gray dark:text-gray-400 font-sans mt-0.5">Exhaustive CBSE test reviews, mock assessments, project submissions, practical laboratory evaluations, and annual final grading assessments.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-400 rounded-lg font-bold text-xs shrink-0 font-display">
                    Boards
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-primary-navy dark:text-white font-display">All-India Secondary School Exam (March)</h4>
                    <p className="text-xs text-slate-gray dark:text-gray-400 font-sans mt-0.5">Strict CBSE Board Assessments for Class X and XII conducted at certified exterior board centers smoothly.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
