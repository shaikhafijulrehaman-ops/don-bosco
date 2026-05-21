import React, { useState } from 'react';
import { dbAPI } from '../lib/db';
import { Result, SubjectMarks } from '../types';
import { Search, Printer, ShieldCheck, MailOpen, User, BookOpen, Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Results() {
  const [hallTicket, setHallTicket] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [searchResult, setSearchResult] = useState<Result | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSearchResult(null);

    if (!hallTicket.trim()) {
      setErrorMsg('Please enter a valid hall ticket reference key.');
      return;
    }

    const found = dbAPI.searchResult(hallTicket.trim());
    if (found) {
      setSearchResult(found);
    } else {
      setErrorMsg('No academic database records found matching this Hall Ticket ID. Verify characters (e.g. DBHT9901).');
    }
  };

  const autofillSearch = (ticket: string) => {
    setHallTicket(ticket);
    const found = dbAPI.searchResult(ticket);
    if (found) {
      setSearchResult(found);
      setErrorMsg('');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-16 pb-20 select-none">
      
      {/* 1. Header Banner */}
      <section className="relative bg-primary-navy text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsjmmwg5SLe6spVOTilurDWntUdICgVU6ObW5nGQgv-1v7Yi5o2t1KRnu5OwZ1BEo-s7s_3EiQDlKiT0jpcrK7YUORavYsL6U2HsNbxnzZcsbkkCWaAtcMmceQcBXEdLCjfi5LZdEHNa32T6e_-CwrusP_QTcGQ9z3t_JDKMC9K28p90TYJoUCEviikxr1csrrYhXnmYhN9aWHaxxa3wZc2Nk7IxBlmG_1pqAzjwgkqNu5Xa5jBeMpvYStkMOidWUwiVZadYU2YaA" 
            alt="Admissions Workspace" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/95 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left space-y-4">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest font-display block">
            SECURE STUDENT GRADE PORTAL
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-tight">
            Academic Result Lookup
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl">
            Enter your CBSE All-India secondary school Hall Ticket reference identifier securely below to fetch your grade sheets instantly.
          </p>
        </div>
      </section>

      {/* 2. Lookup Form & AutoFill Hints */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        <div className="glass-panel p-8 sm:p-10 rounded-[28px] border border-gray-150 dark:border-gray-800 shadow-xl space-y-6">
          <div className="space-y-1.5 text-center">
            <h3 className="text-lg font-bold text-primary-navy dark:text-white font-display">
              Grade Sheet Search Desk
            </h3>
            <p className="text-xs text-slate-gray dark:text-gray-400">
              Provide your credential code. You can use our dummy indicators for instant mock showcases below.
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 items-stretch select-none">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-4 flex items-center text-slate-gray dark:text-gray-400">
                <Search size={18} />
              </span>
              <input 
                type="text" 
                value={hallTicket}
                onChange={(e) => setHallTicket(e.target.value)}
                placeholder="Enter Hall Ticket No. (e.g. DBHT9901)" 
                className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl pl-12 pr-4 py-3.5 text-sm uppercase font-mono focus:outline-none focus:border-amber-400 dark:text-white"
              />
            </div>
            <button 
              type="submit"
              className="px-8 py-3.5 bg-primary-navy dark:bg-white text-white dark:text-primary-navy font-bold font-display uppercase tracking-wider text-xs rounded-xl hover:bg-opacity-95 cursor-pointer shrink-0"
            >
              Search Database
            </button>
          </form>

          {/* Quick autofill indicators chips */}
          <div className="pt-2 flex flex-wrap items-center gap-3 justify-center select-none text-xs">
            <span className="text-slate-gray dark:text-gray-400 font-medium">Demo Hall Tickets:</span>
            <button 
              onClick={() => autofillSearch('DBHT9901')}
              className="px-3 py-1 bg-amber-50 dark:bg-amber-950/25 border border-amber-200 dark:border-transparent rounded-lg font-mono font-semibold text-amber-800 dark:text-amber-400 hover:bg-amber-100 transition-colors"
            >
              DBHT9901 (9.6 GPA)
            </button>
            <button 
              onClick={() => autofillSearch('DBHT9902')}
              className="px-3 py-1 bg-blue-50 dark:bg-blue-950/25 border border-blue-100/50 dark:border-transparent rounded-lg font-mono font-semibold text-blue-800 dark:text-blue-400 hover:bg-blue-100 transition-colors"
            >
              DBHT9902 (8.8 GPA)
            </button>
          </div>

          {errorMsg && (
            <div className="p-4 bg-rose-50 dark:bg-rose-950/15 border border-rose-200 dark:border-rose-950/40 rounded-xl flex items-center gap-2.5 text-rose-700 dark:text-rose-400 text-xs font-semibold">
              <AlertCircle size={14} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* 3. Official Structured Report Card Render Area */}
        <AnimatePresence mode="wait">
          {searchResult && (
            <motion.div 
              key={searchResult.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 p-8 sm:p-12 rounded-[32px] shadow-2xl relative overflow-hidden"
            >
              
              {/* Report card watermark/header strip */}
              <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-r from-primary-navy via-amber-400 to-primary-navy" />
              
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-8 border-b border-gray-150 dark:border-gray-800">
                <div className="flex items-center gap-4">
                  <div className="bg-white p-1 rounded-full border border-gray-100 dark:border-gray-850 shrink-0">
                    <img 
                      src="https://lh3.googleusercontent.com/aida/ADBb0uj0cWD_ajf95cJV8pqHfrpNLOF89KCgT_Jutcgi1i-rKeeDJ7pCSSWpQ7kA0EIE9SIanHYNgYs8mlDwnBPJm9x3j_q6dSYFA80DWQ7M93CqTvasGtVXABuKBPHL9KlwtQR9fF3GC33mKPJmbR0IlRx-FTVeEZyz8isdmG-569es3T_5P7nGCs_j6xZU_MJd0AH1WUEmmPjb5l-YyH_zD13kmzEZxlIcSvtXMbuWHycwJ_R3HPnipx4YNnQ" 
                      alt="Crest" 
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-display text-primary-navy dark:text-white leading-tight">DON BOSCO CBSE SCHOOL</h2>
                    <p className="text-[10px] text-slate-gray dark:text-gray-400 uppercase tracking-wider font-semibold">Affiliated to CBSE, New Delhi | Code: 130282</p>
                  </div>
                </div>

                <div className="text-left sm:text-right text-xs">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-full font-bold uppercase text-[9px] font-display">
                    Record Status: {searchResult.status}
                  </span>
                  <p className="text-[10px] text-gray-400 mt-2">Published: {searchResult.publishedDate}</p>
                </div>
              </div>

              {/* Bio block */}
              <div className="py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm border-b border-gray-150 dark:border-gray-800">
                <div>
                  <span className="text-xs text-slate-gray dark:text-gray-400 block font-display">Candidate Student</span>
                  <span className="font-bold text-slate-800 dark:text-white">{searchResult.studentName}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-gray dark:text-gray-400 block font-display">Hall Ticket No.</span>
                  <span className="font-bold font-mono text-slate-800 dark:text-white">{searchResult.hallTicketNumber}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-gray dark:text-gray-400 block font-display">Standard Division</span>
                  <span className="font-semibold text-slate-800 dark:text-white">{searchResult.class}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-gray dark:text-gray-400 block font-display">Examination Body</span>
                  <span className="font-semibold text-slate-800 dark:text-white">{searchResult.examName}</span>
                </div>
              </div>

              {/* Marks sheets table structure */}
              <div className="py-8 divide-y divide-gray-50 dark:divide-gray-805">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-gray dark:text-gray-400 font-display mb-4">Subject evaluation reports</h4>
                
                <div className="overflow-x-auto text-sm">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-xs font-bold text-slate-gray dark:text-gray-400 border-b border-gray-100 dark:border-gray-800">
                        <th className="pb-3">Subject Name</th>
                        <th className="pb-3 text-center">Marks Score</th>
                        <th className="pb-3 text-center">Grade</th>
                        <th className="pb-3 pl-4">Evaluator Feedback Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 text-slate-gray dark:text-gray-300 font-sans">
                      {searchResult.marks.map((mk) => (
                        <tr key={mk.subject}>
                          <td className="py-3.5 font-medium text-slate-800 dark:text-white">{mk.subject}</td>
                          <td className="py-3.5 text-center font-bold font-mono">
                            {mk.marksObtained} <span className="text-xs text-gray-400 font-medium">/ 100</span>
                          </td>
                          <td className="py-3.5 text-center font-bold text-amber-600 dark:text-amber-400">{mk.grade}</td>
                          <td className="py-3.5 pl-4 text-xs italic text-slate-gray dark:text-gray-400">{mk.remarks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>

              {/* Summary Grading Footer plate */}
              <div className="p-6 bg-slate-50 dark:bg-gray-850 rounded-2xl flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-6 border border-gray-150 dark:border-gray-800 select-none">
                
                <div className="flex gap-8 divide-x divide-gray-200 dark:divide-gray-700">
                  <div>
                    <span className="text-[10px] text-slate-gray dark:text-gray-400 block uppercase font-bold tracking-wider font-display">Final GPA Scale</span>
                    <span className="text-2xl font-extrabold text-primary-navy dark:text-white font-display mt-0.5 block">{searchResult.gpa}</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-[10px] text-slate-gray dark:text-gray-400 block uppercase font-bold tracking-wider font-display">Global Grade</span>
                    <span className="text-2xl font-extrabold text-amber-500 font-display mt-0.5 block">{searchResult.overallGrade}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button 
                    onClick={handlePrint}
                    className="px-6 py-3 bg-primary-navy dark:bg-white text-white dark:text-primary-navy rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-opacity-95"
                  >
                    <Printer size={14} />
                    <span>Print Report Card</span>
                  </button>
                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </section>

    </div>
  );
}
