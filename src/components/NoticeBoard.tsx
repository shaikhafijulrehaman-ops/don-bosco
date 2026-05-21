import { useState, useEffect } from 'react';
import { dbAPI } from '../lib/db';
import { Notice } from '../types';
import { Search, Calendar, Bell, Download, Filter, HelpCircle, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function NoticeBoard() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    // Read list of notices from Simulated DB
    setNotices(dbAPI.getNotices());
  }, []);

  const categories = [
    { id: 'all', label: 'All Announcements' },
    { id: 'exam', label: 'Exams & Boards' },
    { id: 'event', label: 'Campus Events' },
    { id: 'academic', label: 'Academic Curriculum' },
    { id: 'general', label: 'General / Advisory' }
  ];

  const handleDownload = (notice: Notice) => {
    if (!notice.pdfUrl) return;
    setDownloadingId(notice.id);

    // Simulate safe downloading progress
    setTimeout(() => {
      setDownloadingId(null);
      // Generate simulated visual download prompt
      alert(`[Download Hub] Successful download: ${notice.pdfUrl} has been saved to your local device.`);
    }, 1800);
  };

  const filteredNotices = notices.filter(n => {
    const matchesCategory = activeCategory === 'all' || n.category === activeCategory;
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          n.postedBy.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
            CENTRAL COMMUNICATIONS DESK
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-tight">
            Academic Notice Board
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl">
            Read instant schedules, assessment advisories, board notifications, and co-curricular programs posted directly by the administrative office.
          </p>
        </div>
      </section>

      {/* 2. List & Controls core operations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Controls Layout: Search bar & category selectors */}
        <div className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-12">
          
          {/* Search bar */}
          <div className="relative w-full lg:max-w-md">
            <span className="absolute inset-y-0 left-4 flex items-center text-slate-gray dark:text-gray-400">
              <Search size={18} />
            </span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search announcements..." 
              className="w-full bg-white dark:bg-primary-navy border border-gray-150 dark:border-gray-800 rounded-2xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
            />
          </div>

          {/* Categories list */}
          <div className="flex flex-wrap items-center gap-1.5 justify-center">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-amber-400 text-primary-navy font-bold shadow-sm'
                    : 'bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 text-slate-gray dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* Notices Stack */}
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredNotices.map((n) => (
              <motion.div
                layout
                key={n.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className={`bg-white dark:bg-primary-navy border rounded-[24px] p-6 sm:p-10 shadow-sm relative overflow-hidden flex flex-col sm:flex-row gap-6 justify-between items-start transition-shadow hover:shadow-md ${
                  n.isImportant 
                    ? 'border-amber-300 dark:border-amber-500/50 outline-2 outline-amber-400/10' 
                    : 'border-gray-100 dark:border-gray-800'
                }`}
              >
                {/* Important ribbon */}
                {n.isImportant && (
                  <div className="absolute top-0 left-0 w-2 h-full bg-amber-400" />
                )}

                <div className="flex-1 space-y-4">
                  {/* Category badging */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 bg-gray-50 dark:bg-gray-850 border border-gray-100 dark:border-gray-800 text-[10px] font-bold uppercase rounded-lg text-primary-navy dark:text-gray-300">
                      {n.category}
                    </span>
                    
                    {n.isImportant && (
                      <span className="px-3 py-1 bg-amber-100 text-amber-900 border border-amber-200 text-[9px] font-extrabold uppercase rounded-lg flex items-center gap-1">
                        <Bell size={10} className="animate-bounce" /> Action Required
                      </span>
                    )}

                    <span className="text-[10px] text-slate-gray dark:text-gray-400 font-medium flex items-center gap-1 font-sans">
                      <Calendar size={12} /> {n.date}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-primary-navy dark:text-white font-display">
                    {n.title}
                  </h3>

                  <p className="text-sm text-slate-gray dark:text-gray-300 leading-relaxed font-sans">
                    {n.content}
                  </p>

                  <div className="text-[11px] font-semibold text-slate-gray dark:text-gray-400 uppercase tracking-widest font-display">
                    Issued By: {n.postedBy}
                  </div>
                </div>

                {/* PDF Attachments Download block */}
                {n.pdfUrl && (
                  <div className="shrink-0 pt-2 sm:pt-0 pb-1 w-full sm:w-auto">
                    <button 
                      onClick={() => handleDownload(n)}
                      disabled={downloadingId !== null}
                      className="w-full sm:w-auto px-5 py-3.5 bg-slate-50 dark:bg-gray-850 hover:bg-slate-100 dark:hover:bg-gray-800 text-slate-gray dark:text-white font-bold font-display uppercase tracking-wider text-xs rounded-xl flex items-center justify-center gap-2 border border-slate-100 dark:border-gray-800 cursor-pointer"
                    >
                      {downloadingId === n.id ? (
                        <div className="w-4 h-4 border-2 border-primary-navy border-t-transparent animate-spin rounded-full" />
                      ) : (
                        <FileText size={14} />
                      )}
                      <span>{downloadingId === n.id ? 'Downloading...' : 'Download Syllabus PDF'}</span>
                    </button>
                  </div>
                )}

              </motion.div>
            ))}
          </AnimatePresence>

          {filteredNotices.length === 0 && (
            <div className="text-center py-20 bg-white dark:bg-primary-navy rounded-3xl border border-gray-100 dark:border-gray-800">
              <span className="material-symbols-outlined text-gray-300 text-[64px] block mb-2">error</span>
              <p className="text-sm font-bold text-slate-gray dark:text-gray-300">No notice bulletins match your selected category or search queries.</p>
            </div>
          )}
        </div>

      </section>

    </div>
  );
}
