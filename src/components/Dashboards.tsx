import React, { useState, useEffect } from 'react';
import { dbAPI } from '../lib/db';
import { User, Admission, Notice, GalleryImage, Result, Homework, Attendance, EventCategory } from '../types';
import { ShieldCheck, ChartBar, FileText, Upload, Plus, CheckCircle, XCircle, Trash2, ClipboardList, BookOpen, Clock, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardsProps {
  currentUser: User | null;
  onLogin: (user: User) => void;
  onLogout: () => void;
  setCurrentTab: (tab: string) => void;
}

export default function Dashboards({
  currentUser,
  onLogin,
  onLogout,
  setCurrentTab
}: DashboardsProps) {
  // Dashboard Sub-navigation (tabs inside the dashboard depending on roles)
  const [dashboardTab, setDashboardTab] = useState('overview');

  // Triggering visual triggers
  const [toastMsg, setToastMsg] = useState('');

  // Local state mirrored from DB
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [homework, setHomework] = useState<Homework[]>([]);
  const [results, setResults] = useState<Result[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);

  // Forms states
  // Form - Notice
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeCategory, setNewNoticeCategory] = useState<'general' | 'exam' | 'event' | 'academic'>('general');
  const [newNoticeContent, setNewNoticeContent] = useState('');
  const [newNoticeIsImportant, setNewNoticeIsImportant] = useState(false);

  // Form - Gallery
  const [newGalleryTitle, setNewGalleryTitle] = useState('');
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newGalleryCategory, setNewGalleryCategory] = useState<EventCategory>('academic');
  const [newGalleryDesc, setNewGalleryDesc] = useState('');

  // Form - Homework
  const [newHwClass, setNewHwClass] = useState('Class 10');
  const [newHwSubject, setNewHwSubject] = useState('Physics');
  const [newHwTitle, setNewHwTitle] = useState('');
  const [newHwDesc, setNewHwDesc] = useState('');
  const [newHwDue, setNewHwDue] = useState('');

  // Form - Result
  const [newResStudent, setNewResStudent] = useState('usr_student'); // Default Rahul Verma
  const [newResExam, setNewResExam] = useState('First Mid-Term Exam 2026');
  const [newResMath, setNewResMath] = useState(90);
  const [newResEng, setNewResEng] = useState(85);
  const [newResPhysics, setNewResPhysics] = useState(88);

  useEffect(() => {
    // Read state from DB
    setAdmissions(dbAPI.getAdmissions());
    setNotices(dbAPI.getNotices());
    setGallery(dbAPI.getGallery());
    setHomework(dbAPI.getHomework());
    setResults(dbAPI.getResults());
    setAttendance(dbAPI.getAttendance());
  }, [currentUser?.role, toastMsg]);

  // Toast Helper
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4500);
  };

  // Admin Actions
  const handleApproveAdmission = (id: string) => {
    dbAPI.updateAdmissionStatus(id, 'Approved');
    showToast('✓ Admission candidate approved successfully!');
  };

  const handleRejectAdmission = (id: string) => {
    dbAPI.updateAdmissionStatus(id, 'Rejected');
    showToast('✓ Admission candidate marked Rejected.');
  };

  const handleDeleteAdmission = (id: string) => {
    if (window.confirm('Delete this admission registration permanently?')) {
      dbAPI.deleteAdmission(id);
      showToast('✓ Registration deleted from ledger.');
    }
  };

  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle || !newNoticeContent) {
      alert('Draft title and description before publishing.');
      return;
    }

    dbAPI.addNotice({
      title: newNoticeTitle,
      category: newNoticeCategory,
      content: newNoticeContent,
      postedBy: currentUser?.name || 'School Principal Desk',
      isImportant: newNoticeIsImportant
    });

    setNewNoticeTitle('');
    setNewNoticeContent('');
    setNewNoticeIsImportant(false);
    showToast('✓ Notice published board-wide successfully!');
  };

  const handleAddNewPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryTitle || !newGalleryUrl) {
      alert('Fill in slide title and image link.');
      return;
    }

    dbAPI.addGalleryImage({
      title: newGalleryTitle,
      imageUrl: newGalleryUrl,
      category: newGalleryCategory,
      description: newGalleryDesc || 'Registered via Admin Panel'
    });

    setNewGalleryTitle('');
    setNewGalleryUrl('');
    setNewGalleryDesc('');
    showToast('✓ Media loaded to gallery stream successfully!');
  };

  // Teacher Actions
  const handleAssignHomework = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHwTitle || !newHwDesc || !newHwDue) {
      alert('Complete homework card fields first.');
      return;
    }

    dbAPI.addHomework({
      class: newHwClass,
      subject: newHwSubject,
      title: newHwTitle,
      description: newHwDesc,
      dueDate: newHwDue,
      assignedBy: currentUser?.name || 'Subject Co-ordinator'
    });

    setNewHwTitle('');
    setNewHwDesc('');
    setNewHwDue('');
    showToast('✓ Homework assigned and loaded to student boards!');
  };

  const handlePostStudentResults = (e: React.FormEvent) => {
    e.preventDefault();
    const targetStudent = dbAPI.getUsers().find(u => u.id === newResStudent);
    if (!targetStudent) return;

    const math = Number(newResMath);
    const eng = Number(newResEng);
    const phy = Number(newResPhysics);
    const average = (math + eng + phy) / 3;
    const computedGpa = parseFloat((average / 10).toFixed(1));

    dbAPI.addResult({
      studentId: newResStudent,
      studentName: targetStudent.name,
      rollNumber: targetStudent.studentDetails?.rollNumber || 'DB1001',
      hallTicketNumber: targetStudent.id === 'usr_student' ? 'DBHT9901' : 'DBHT9FF' + Date.now().toString().slice(-4),
      class: targetStudent.studentDetails?.class || 'Class 10',
      examName: newResExam,
      marks: [
        { subject: 'Mathematics (Advanced)', marksObtained: math, maxMarks: 100, grade: math >= 90 ? 'A1' : 'A2', remarks: 'Good logic calculation' },
        { subject: 'English Communication', marksObtained: eng, maxMarks: 100, grade: eng >= 90 ? 'A1' : 'A2', remarks: 'Fluid vocabulary skills' },
        { subject: 'Physics & Lab Practice', marksObtained: phy, maxMarks: 100, grade: phy >= 90 ? 'A1' : 'A2', remarks: 'Clear physical experiment proof' }
      ],
      gpa: computedGpa,
      overallGrade: computedGpa >= 9.0 ? 'A1' : computedGpa >= 8.0 ? 'A2' : 'B1',
      status: 'Pass'
    });

    showToast('✓ Term student evaluation marksheet successfully published!');
  };

  if (!currentUser) {
    return (
      <div className="py-16 max-w-md mx-auto px-4 select-none">
        <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 rounded-[32px] p-8 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <span className="inline-block px-3 py-1 bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 font-bold font-display uppercase tracking-widest text-[10px] rounded-full">
              LMS Portal
            </span>
            <h2 className="text-2xl font-extrabold font-display text-primary-navy dark:text-white">
              Don Bosco Campus Hub
            </h2>
            <p className="text-xs text-slate-gray dark:text-gray-400">
              Access class trackers, announcements, and administrative panels.
            </p>
          </div>

          {/* Quick Preset Buttons */}
          <div className="space-y-3">
            <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider">Quick Preset Access</span>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => {
                  const user = dbAPI.login('student@donbosco.edu', 'student');
                  if (user) onLogin(user);
                }}
                className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 dark:bg-gray-850 dark:hover:bg-gray-800 rounded-xl transition-all cursor-pointer group text-left"
              >
                <div>
                  <span className="block text-xs font-bold text-primary-navy dark:text-white">Rahul Verma</span>
                  <span className="block text-[10px] text-slate-gray dark:text-gray-400">Student • Class 10</span>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg group-hover:bg-amber-400 transition-colors">Login</span>
              </button>

              <button
                onClick={() => {
                  const user = dbAPI.login('teacher@donbosco.edu', 'teacher');
                  if (user) onLogin(user);
                }}
                className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 dark:bg-gray-850 dark:hover:bg-gray-800 rounded-xl transition-all cursor-pointer group text-left"
              >
                <div>
                  <span className="block text-xs font-bold text-primary-navy dark:text-white">Mrs. Srividya Rao</span>
                  <span className="block text-[10px] text-slate-gray dark:text-gray-400">Faculty • Physics & Math</span>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg group-hover:bg-amber-400 transition-colors">Login</span>
              </button>

              <button
                onClick={() => {
                  const user = dbAPI.login('admin@donbosco.edu', 'admin');
                  if (user) onLogin(user);
                }}
                className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 dark:bg-gray-850 dark:hover:bg-gray-800 rounded-xl transition-all cursor-pointer group text-left"
              >
                <div>
                  <span className="block text-xs font-bold text-primary-navy dark:text-white">Brother Joseph Thomas</span>
                  <span className="block text-[10px] text-slate-gray dark:text-gray-400">Director Desk • Admin</span>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg group-hover:bg-amber-400 transition-colors">Login</span>
              </button>
            </div>
          </div>

          <div className="relative flex py-1.5 items-center">
              <div className="flex-grow border-t border-gray-100 dark:border-gray-800"></div>
              <span className="flex-shrink mx-4 text-[10px] text-gray-400 font-bold uppercase tracking-wider">Or Credentials</span>
              <div className="flex-grow border-t border-gray-100 dark:border-gray-800"></div>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const email = (form.elements.namedItem('email') as HTMLInputElement).value;
            const role = (form.elements.namedItem('role') as HTMLSelectElement).value as any;
            const user = dbAPI.login(email, role);
            if (user) {
              onLogin(user);
            } else {
              alert('Credential validation failed. Double-check email choice.');
            }
          }} className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1.5 tracking-wider">Email Address</label>
              <input 
                name="email"
                type="email" 
                required
                defaultValue="student@donbosco.edu"
                className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-amber-400 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1.5 tracking-wider">Acting Role</label>
              <select 
                name="role"
                className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-amber-400 dark:text-white"
              >
                <option value="student">Student Space (Rahul)</option>
                <option value="teacher">Faculty Desk (Srividya)</option>
                <option value="admin">Director Desk (Joseph)</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1.5 tracking-wider">Password</label>
              <input 
                type="password" 
                required
                defaultValue="password123"
                className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-amber-400 dark:text-white animate-transition"
              />
            </div>
            <button type="submit" className="w-full py-3 bg-amber-400 hover:bg-amber-500 text-primary-navy font-bold font-display uppercase tracking-wider text-xs rounded-xl shadow-md transition-all cursor-pointer">
              Secure Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-20 select-none">
      
      {/* 1. Header Notification Toast if present */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-6 py-3.5 rounded-2xl shadow-xl font-display text-sm font-bold flex items-center gap-2"
          >
            <ShieldCheck size={18} />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Logged in User Greeting Banner */}
        <div className="bg-gradient-to-r from-primary-navy to-blue-950 dark:from-gray-900 dark:to-primary-navy border border-gray-100 dark:border-gray-800 rounded-[32px] p-8 text-white shadow-xl flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 bg-amber-400 text-primary-navy font-bold font-display uppercase tracking-widest text-[10px] rounded-full">
              LMS Unified Portal
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
              Welcome back, {currentUser.name}
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 font-sans">
              Access educational worksheets, grade reports, and admin registries in real time.
            </p>
          </div>
          <div className="shrink-0 text-right space-y-1">
            <span className="inline-block px-3 py-1 bg-white/10 text-white font-bold font-display uppercase tracking-wider text-[10px] rounded-full">
              Role: {currentUser.role}
            </span>
            <p className="text-xs text-gray-300 font-mono">{currentUser.email}</p>
          </div>
        </div>

        {/* Core Dashboard UI based on active user Roles */}
        
        {/* A. ADMIN PORTAL */}
        {currentUser.role === 'admin' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left sidebar nav inner admin tabs */}
            <div className="lg:col-span-3 space-y-2 select-none">
              <button 
                onClick={() => setDashboardTab('overview')}
                className={`block w-full text-left px-5 py-3.5 rounded-xl uppercase tracking-wider text-xs font-bold transition-all ${
                  dashboardTab === 'overview'
                    ? 'bg-primary-navy text-white dark:bg-amber-400 dark:text-primary-navy shadow-sm'
                    : 'bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 text-slate-gray dark:text-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2"><ChartBar size={14} /> Global Overview</span>
              </button>
              <button 
                onClick={() => setDashboardTab('admissions')}
                className={`block w-full text-left px-5 py-3.5 rounded-xl uppercase tracking-wider text-xs font-bold transition-all ${
                  dashboardTab === 'admissions'
                    ? 'bg-primary-navy text-white dark:bg-amber-400 dark:text-primary-navy shadow-sm'
                    : 'bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 text-slate-gray dark:text-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2"><ClipboardList size={14} /> Enrollments ({admissions.length})</span>
              </button>
              <button 
                onClick={() => setDashboardTab('pub_notice')}
                className={`block w-full text-left px-5 py-3.5 rounded-xl uppercase tracking-wider text-xs font-bold transition-all ${
                  dashboardTab === 'pub_notice'
                    ? 'bg-primary-navy text-white dark:bg-amber-400 dark:text-primary-navy shadow-sm'
                    : 'bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 text-slate-gray dark:text-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2"><FileText size={14} /> Broadcast Notice</span>
              </button>
              <button 
                onClick={() => setDashboardTab('media_upload')}
                className={`block w-full text-left px-5 py-3.5 rounded-xl uppercase tracking-wider text-xs font-bold transition-all ${
                  dashboardTab === 'media_upload'
                    ? 'bg-primary-navy text-white dark:bg-amber-400 dark:text-primary-navy shadow-sm'
                    : 'bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 text-slate-gray dark:text-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2"><Upload size={14} /> Upload Media</span>
              </button>
            </div>

            {/* Right content view */}
            <div className="lg:col-span-9 space-y-8">
              
              {/* Tab: Overview */}
              {dashboardTab === 'overview' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    
                    <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 rounded-2xl p-6 space-y-3">
                      <span className="inline-block p-3 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded-xl">
                        <ClipboardList size={20} />
                      </span>
                      <div>
                        <span className="block text-2xl font-extrabold text-primary-navy dark:text-white font-display">{admissions.length}</span>
                        <span className="text-xs text-gray-400 uppercase tracking-wider font-bold block mt-0.5">Admissions Registered</span>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 rounded-2xl p-6 space-y-3">
                      <span className="inline-block p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-xl">
                        <FileText size={20} />
                      </span>
                      <div>
                        <span className="block text-2xl font-extrabold text-primary-navy dark:text-white font-display">{notices.length}</span>
                        <span className="text-xs text-gray-400 uppercase tracking-wider font-bold block mt-0.5">Noticeboard Bulletins</span>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 rounded-2xl p-6 space-y-3">
                      <span className="inline-block p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl">
                        <Upload size={20} />
                      </span>
                      <div>
                        <span className="block text-2xl font-extrabold text-primary-navy dark:text-white font-display">{gallery.length}</span>
                        <span className="text-xs text-gray-400 uppercase tracking-wider font-bold block mt-0.5">Photo Stream Items</span>
                      </div>
                    </div>

                  </div>

                  <div className="bg-white dark:bg-primary-navy rounded-[28px] p-8 border border-gray-100 dark:border-gray-800 space-y-4">
                    <h4 className="text-base font-bold font-display text-[#031636] dark:text-white">Admin Quick Guide</h4>
                    <p className="text-xs sm:text-sm text-slate-gray dark:text-gray-300 leading-relaxed font-sans">
                      Welcome, Brother Joseph. Use the corresponding sub-buttons inside the admin left sidebar tab sheet to (1) approve/reject student admissions in real-time, (2) publish important academic or exam notice circulars board-wide, and (3) expand the media photostream list instantly.
                    </p>
                  </div>
                </div>
              )}

              {/* Tab: Admissions List manager */}
              {dashboardTab === 'admissions' && (
                <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 rounded-[28px] p-8 sm:p-10 space-y-6">
                  <div className="pb-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center whitespace-nowrap">
                    <h3 className="text-lg font-bold text-primary-navy dark:text-white font-display">Enrollment Submissions Ledger</h3>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-blue-100/50 text-blue-900 rounded-lg">{admissions.length} Registered</span>
                  </div>

                  <div className="space-y-6">
                    {admissions.map((adm) => (
                      <div key={adm.id} className="p-6 bg-slate-50 dark:bg-gray-850 rounded-2xl border border-gray-100 dark:border-gray-850 flex flex-col md:flex-row justify-between gap-6 items-stretch md:items-center">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-[#031636] dark:text-white text-sm font-display">{adm.studentName}</span>
                            <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">ID: {adm.id}</span>
                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                              adm.status === 'Approved' ? 'bg-emerald-100 text-emerald-900' :
                              adm.status === 'Rejected' ? 'bg-rose-100 text-rose-900' : 'bg-orange-100 text-orange-900'
                            }`}>
                              {adm.status}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-slate-gray dark:text-gray-300 font-sans">
                            <p>Applied for: <span className="font-semibold text-[#031636] dark:text-white">{adm.classApplyingFor}</span></p>
                            <p>Parent: {adm.parentName}</p>
                            <p>Phone: {adm.phone}</p>
                            <p className="sm:col-span-2">Mail: {adm.email}</p>
                            <p className="sm:col-span-3">Address: {adm.address}</p>
                            {adm.message && <p className="sm:col-span-3 italic bg-white dark:bg-gray-900 p-3 rounded-lg border border-gray-100 dark:border-gray-850">" {adm.message} "</p>}
                          </div>
                        </div>

                        <div className="flex gap-2 shrink-0 md:self-center select-none justify-end">
                          {adm.status === 'Pending' && (
                            <>
                              <button 
                                onClick={() => handleApproveAdmission(adm.id)}
                                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs font-display rounded-xl tracking-wider uppercase transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <CheckCircle size={12} /> Approve
                              </button>
                              <button 
                                onClick={() => handleRejectAdmission(adm.id)}
                                className="px-3.5 py-2 bg-rose-600 hover:bg-rose-705 text-white font-bold text-xs font-display rounded-xl tracking-wider uppercase transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <XCircle size={12} /> Reject
                              </button>
                            </>
                          )}
                          <button 
                            onClick={() => handleDeleteAdmission(adm.id)}
                            className="p-2 text-gray-400 hover:text-rose-600 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors cursor-pointer"
                            title="Purge"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}

                    {admissions.length === 0 && (
                      <p className="text-xs text-center font-bold text-gray-400 py-10 uppercase tracking-widest leading-loose">No admission applications stored yet.</p>
                    )}
                  </div>
                </div>
              )}

              {/* Tab: Notice publishing form */}
              {dashboardTab === 'pub_notice' && (
                <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 p-8 sm:p-12 rounded-[28px] shadow-lg space-y-6">
                  <h3 className="text-lg font-bold text-primary-navy dark:text-white font-display pb-3 border-b border-gray-100 dark:border-gray-800">
                    Draft and Publish Noticeboard circular
                  </h3>
                  <form onSubmit={handlePublishNotice} className="space-y-6 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="sm:col-span-2">
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Bulletin Title *</label>
                        <input 
                          type="text" 
                          required
                          value={newNoticeTitle}
                          onChange={(e) => setNewNoticeTitle(e.target.value)}
                          placeholder="e.g. Annual Sports Meet 2026 Schedule & Guidelines" 
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Target Category *</label>
                        <select 
                          value={newNoticeCategory}
                          onChange={(e: any) => setNewNoticeCategory(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        >
                          <option value="general">General Announcements</option>
                          <option value="exam">Examinations & grading</option>
                          <option value="event">Campus co-scholastics events</option>
                          <option value="academic">Academic / Olympiads</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Circular content *</label>
                        <textarea 
                          rows={4}
                          required
                          value={newNoticeContent}
                          onChange={(e) => setNewNoticeContent(e.target.value)}
                          placeholder="Write key guidelines, timings, eligible classes, and coordinate with administrative wings..." 
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                      <div className="sm:col-span-2 select-none">
                        <div className="flex items-center gap-2">
                          <input 
                            type="checkbox" 
                            id="is-important"
                            checked={newNoticeIsImportant}
                            onChange={(e) => setNewNoticeIsImportant(e.target.checked)}
                            className="w-4 h-4 text-amber-500 bg-gray-50 focus:ring-amber-500 rounded border-gray-300 cursor-pointer"
                          />
                          <label htmlFor="is-important" className="text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 font-display cursor-pointer">
                            Mark as Important (Adds Bulletin Ring)
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <button type="submit" className="px-8 py-3.5 bg-amber-400 text-primary-navy font-bold font-display uppercase tracking-wider text-xs rounded-xl shadow-md cursor-pointer">
                        Publish to Bulletin Frame
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Tab: Photo Gallery Upload form */}
              {dashboardTab === 'media_upload' && (
                <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-850 p-8 sm:p-12 rounded-[28px] shadow-lg space-y-6">
                  <h3 className="text-lg font-bold text-primary-navy dark:text-white font-display pb-3 border-b border-gray-100 dark:border-gray-800">
                    Upload and Stream New Photo Image
                  </h3>
                  <form onSubmit={handleAddNewPhoto} className="space-y-6 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Card Title *</label>
                        <input 
                          type="text" 
                          required
                          value={newGalleryTitle}
                          onChange={(e) => setNewGalleryTitle(e.target.value)}
                          placeholder="e.g. Volleyball Championship Winners 2026" 
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Target Event Category *</label>
                        <select 
                          value={newGalleryCategory}
                          onChange={(e: any) => setNewGalleryCategory(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        >
                          <option value="academic">Academic / Labs</option>
                          <option value="sports">Sports</option>
                          <option value="campus">Campus</option>
                          <option value="celebration">Celebration</option>
                          <option value="innovation">Innovation / ATL</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Direct Hotlink Photo URL *</label>
                        <input 
                          type="url" 
                          required
                          value={newGalleryUrl}
                          onChange={(e) => setNewGalleryUrl(e.target.value)}
                          placeholder="https://images.unsplash.com/... or Google hosted URLs" 
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Description Note</label>
                        <textarea 
                          rows={3}
                          value={newGalleryDesc}
                          onChange={(e) => setNewGalleryDesc(e.target.value)}
                          placeholder="Briefly review what was happening in the photograph..." 
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <button type="submit" className="px-8 py-3.5 bg-amber-400 text-primary-navy font-bold font-display uppercase tracking-wider text-xs rounded-xl shadow-md cursor-pointer">
                        Publish Photo to Stream
                      </button>
                    </div>
                  </form>
                </div>
              )}

            </div>

          </div>
        )}

        {/* B. TEACHER PORTAL */}
        {currentUser.role === 'teacher' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left sidebar nav inner tea tabs */}
            <div className="lg:col-span-3 space-y-2 select-none">
              <button 
                onClick={() => setDashboardTab('overview')}
                className={`block w-full text-left px-5 py-3.5 rounded-xl uppercase tracking-wider text-xs font-bold transition-all ${
                  dashboardTab === 'overview'
                    ? 'bg-primary-navy text-white dark:bg-amber-400 dark:text-primary-navy shadow-sm'
                    : 'bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 text-slate-gray dark:text-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2"><ChartBar size={14} /> Teacher Overview</span>
              </button>
              <button 
                onClick={() => setDashboardTab('assign_hw')}
                className={`block w-full text-left px-5 py-3.5 rounded-xl uppercase tracking-wider text-xs font-bold transition-all ${
                  dashboardTab === 'assign_hw'
                    ? 'bg-primary-navy text-white dark:bg-amber-400 dark:text-primary-navy shadow-sm'
                    : 'bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 text-slate-gray dark:text-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2"><BookOpen size={14} /> Publish Homework</span>
              </button>
              <button 
                onClick={() => setDashboardTab('grade_assess')}
                className={`block w-full text-left px-5 py-3.5 rounded-xl uppercase tracking-wider text-xs font-bold transition-all ${
                  dashboardTab === 'grade_assess'
                    ? 'bg-primary-navy text-white dark:bg-amber-400 dark:text-primary-navy shadow-sm'
                    : 'bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 text-slate-gray dark:text-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2"><UserCheck size={14} /> Update Grade Evaluations</span>
              </button>
            </div>

            {/* Right content view for teacher operations */}
            <div className="lg:col-span-9 space-y-8">
              
              {dashboardTab === 'overview' && (
                <div className="space-y-8">
                  <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-850 p-8 rounded-3xl space-y-4">
                    <h3 className="text-lg font-bold font-display text-[#031636] dark:text-white">Workspace: Mrs. Srividya Rao</h3>
                    <p className="text-xs text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider font-display">Specialized Subject: Physics and Advanced Mathematics</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-gray dark:text-gray-300 font-sans border-t border-gray-100 dark:border-gray-800 pt-4">
                      <p>Employee Reference No: <span className="font-semibold text-primary-navy dark:text-white">{currentUser.teacherDetails?.employeeId}</span></p>
                      <p>Assigned Class Teacher Of: <span className="font-semibold text-primary-navy dark:text-white">{currentUser.teacherDetails?.classTeacherOf}</span></p>
                      <p className="sm:col-span-2">Subjects Handled: {currentUser.teacherDetails?.subjects.join(', ')}</p>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 rounded-[28px] p-8 space-y-4">
                    <h4 className="text-base font-bold font-display text-[#031636] dark:text-white">LMS Active Tools</h4>
                    <p className="text-sm text-slate-gray dark:text-gray-400 leading-relaxed font-sans">
                      Fulfill academic assessments easily. Click corresponding buttons on the left sidebar to draft upcoming physics homework logs or publish mid-term assessments gradesheet scorecards.
                    </p>
                  </div>
                </div>
              )}

              {/* Tab: Assign Homework Form */}
              {dashboardTab === 'assign_hw' && (
                <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-850 p-8 sm:p-12 rounded-[28px] shadow-lg space-y-6">
                  <h3 className="text-lg font-bold text-primary-navy dark:text-white font-display pb-3 border-b border-gray-100 dark:border-gray-800">Assign Homework Task Sheet</h3>
                  <form onSubmit={handleAssignHomework} className="space-y-6 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Target Class Group *</label>
                        <select 
                          value={newHwClass}
                          onChange={(e) => setNewHwClass(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white animate-transition"
                        >
                          <option value="Class 10">Class X Division A</option>
                          <option value="Class 9">Class IX Division B</option>
                          <option value="Class 8">Class VIII Core</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Academic Subject *</label>
                        <select 
                          value={newHwSubject}
                          onChange={(e) => setNewHwSubject(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        >
                          <option value="Physics">Physics &amp; Practical Space</option>
                          <option value="Mathematics">Mathematics Advanced</option>
                          <option value="Chemistry">Chemistry Core</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Assignment Headline *</label>
                        <input 
                          type="text" 
                          required
                          value={newHwTitle}
                          onChange={(e) => setNewHwTitle(e.target.value)}
                          placeholder="e.g. Electromagnetic Induction Numerical Drill sheet" 
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Guidelines description *</label>
                        <textarea 
                          rows={3}
                          required
                          value={newHwDesc}
                          onChange={(e) => setNewHwDesc(e.target.value)}
                          placeholder="Draft guidelines, reference book chapters, and expected visual models list..." 
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Submission Deadline *</label>
                        <input 
                          type="date" 
                          required
                          value={newHwDue}
                          onChange={(e) => setNewHwDue(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <button type="submit" className="px-8 py-3.5 bg-amber-400 text-primary-navy font-bold font-display uppercase tracking-wider text-xs rounded-xl shadow-md cursor-pointer">
                        Assign Activity Sheet
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Tab: Post Student Grades Form */}
              {dashboardTab === 'grade_assess' && (
                <div className="bg-white dark:bg-primary-navy border border-gray-150 dark:border-gray-850 p-8 sm:p-12 rounded-[28px] shadow-lg space-y-6">
                  <h3 className="text-lg font-bold text-primary-navy dark:text-white font-display pb-3 border-b border-gray-100 dark:border-gray-800">Grade assessments publishing form</h3>
                  <form onSubmit={handlePostStudentResults} className="space-y-6 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Select Student *</label>
                        <select 
                          value={newResStudent}
                          onChange={(e) => setNewResStudent(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white animate-transition"
                        >
                          <option value="usr_student">Rahul Verma (Roll: DB1001)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Select Exam Session *</label>
                        <input 
                          type="text" 
                          required
                          value={newResExam}
                          onChange={(e) => setNewResExam(e.target.value)}
                          placeholder="e.g. Mid-Term Assessments 2026" 
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Mathematics Score (0 - 100) *</label>
                        <input 
                          type="number" 
                          min={0}
                          max={100}
                          required
                          value={newResMath}
                          onChange={(e) => setNewResMath(Number(e.target.value))}
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">English Communication Score (0 - 100) *</label>
                        <input 
                          type="number" 
                          min={0}
                          max={100}
                          required
                          value={newResEng}
                          onChange={(e) => setNewResEng(Number(e.target.value))}
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mb-2 font-display">Physics Assessment Score (0 - 100) *</label>
                        <input 
                          type="number" 
                          min={0}
                          max={100}
                          required
                          value={newResPhysics}
                          onChange={(e) => setNewResPhysics(Number(e.target.value))}
                          className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <button type="submit" className="px-10 py-3.5 bg-amber-400 text-primary-navy font-bold font-display uppercase tracking-wider text-xs rounded-xl shadow-md cursor-pointer">
                        Publish Evaluation Report
                      </button>
                    </div>
                  </form>
                </div>
              )}

            </div>

          </div>
        )}

        {/* C. STUDENT SPACE PORTAL */}
        {currentUser.role === 'student' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Profile Details Grid side */}
            <div className="lg:col-span-4 space-y-8 select-none border-0">
              
              {/* Visual student profile details */}
              <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 rounded-3xl p-6 space-y-5 shadow-sm">
                <div className="text-center space-y-2 border-b border-gray-100 dark:border-gray-850 pb-5">
                  <div className="w-20 h-20 bg-amber-100 text-amber-900 border border-amber-300 rounded-full mx-auto flex items-center justify-center font-display font-extrabold text-2xl animate-transition">
                    R
                  </div>
                  <h3 className="text-lg font-bold font-display text-primary-navy dark:text-white">{currentUser.name}</h3>
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-bold uppercase tracking-widest font-display">Roll: {currentUser.studentDetails?.rollNumber}</p>
                  <p className="text-xs text-slate-gray dark:text-gray-400 font-sans">{currentUser.studentDetails?.class} division</p>
                </div>

                <div className="space-y-3.5 text-xs text-slate-gray dark:text-gray-300 font-sans">
                  <div>
                    <span className="text-gray-400 block font-display uppercase tracking-wider font-bold text-[10px]">Responsible Parent</span>
                    <span className="font-semibold text-primary-navy dark:text-white text-xs">{currentUser.studentDetails?.parentName}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-display uppercase tracking-wider font-bold text-[10px]">Registered Phone</span>
                    <span className="font-semibold text-primary-navy dark:text-white text-xs">{currentUser.studentDetails?.phone}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-display uppercase tracking-wider font-bold text-[10px]">Residential Address</span>
                    <span className="font-medium text-slate-700 dark:text-gray-300">{currentUser.studentDetails?.address}</span>
                  </div>
                </div>
              </div>

              {/* Circular Attendance Dial widget */}
              <div className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm text-center space-y-4">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-gray dark:text-gray-400 font-display">Attendance tracker dial</span>
                
                {/* Visual Radial Dial layout */}
                <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                  {/* Inner circular dial */}
                  <div className="absolute inset-2 bg-slate-50 dark:bg-gray-850 rounded-full flex flex-col items-center justify-center border border-gray-100 dark:border-transparent select-none">
                    <span className="text-3xl font-extrabold font-display text-primary-navy dark:text-white">
                      {attendance[0]?.overallPercentage || 88}%
                    </span>
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-emerald-600">Secure range</span>
                  </div>
                  {/* SVG ring */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle 
                      cx="80" 
                      cy="80" 
                      r="68" 
                      stroke="#E2E8F0" 
                      strokeWidth="8" 
                      fill="transparent" 
                    />
                    <circle 
                      cx="80" 
                      cy="80" 
                      r="68" 
                      stroke="#10B981" 
                      strokeWidth="8" 
                      fill="transparent" 
                      strokeDasharray={2 * Math.PI * 68}
                      strokeDashoffset={2 * Math.PI * 68 * (1 - (attendance[0]?.overallPercentage || 88) / 100)}
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                  </svg>
                </div>
                
                <div className="flex gap-4 justify-center text-xs text-slate-gray pt-1 text-slate-600 dark:text-gray-400">
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500 rounded-full" /> Present</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-rose-500 rounded-full" /> Absent</span>
                </div>
              </div>

            </div>

            {/* Right core list panel: Homework assignments */}
            <div className="lg:col-span-8 space-y-8 font-sans">
              
              <h3 className="text-lg font-bold text-primary-navy dark:text-white font-display border-b border-gray-100 dark:border-gray-800 pb-3 block">
                Active homework worksheets ({homework.length})
              </h3>

              <div className="space-y-6">
                {homework.map((hw) => (
                  <div key={hw.id} className="bg-white dark:bg-primary-navy rounded-2xl p-6.5 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col md:flex-row gap-6 justify-between items-start">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-400 border border-amber-200 dark:border-transparent text-[10px] font-bold uppercase rounded-lg">
                          {hw.subject}
                        </span>
                        <span className="text-xs text-rose-500 font-semibold flex items-center gap-1"><Clock size={12} /> Due: {hw.dueDate}</span>
                      </div>
                      <h4 className="font-bold text-primary-navy dark:text-white text-base font-display">{hw.title}</h4>
                      <p className="text-sm text-slate-gray dark:text-gray-300 leading-relaxed">{hw.description}</p>
                      <div className="text-[10px] uppercase tracking-wider font-bold text-slate-gray dark:text-gray-400 mt-2 font-display">
                        Coordinated By: {hw.assignedBy}
                      </div>
                    </div>
                    
                    {/* Completion check box */}
                    <div className="shrink-0 flex items-center md:self-center gap-2 select-none">
                      <input 
                        type="checkbox" 
                        id={`hw-${hw.id}`}
                        className="w-5 h-5 text-emerald-500 rounded border-gray-300 focus:ring-emerald-500 cursor-pointer"
                      />
                      <label htmlFor={`hw-${hw.id}`} className="text-xs uppercase font-bold text-[#031636] dark:text-gray-300 font-display cursor-pointer">
                        Done
                      </label>
                    </div>
                  </div>
                ))}

                {homework.length === 0 && (
                  <p className="text-sm font-semibold text-center text-gray-500 py-12">No homework worksheets pending on your scoreboard.</p>
                )}
              </div>

              {/* Sub: Dynamic Report Cards display for student if released */}
              {results.length > 0 && (
                <div className="pt-6 border-t border-gray-150 dark:border-gray-800 space-y-4">
                  <h3 className="text-base font-bold font-display text-primary-navy dark:text-white">Released scorecards &amp; marks</h3>
                  <div className="bg-slate-50 dark:bg-gray-850 rounded-2xl p-6 space-y-3 border border-gray-100 dark:border-gray-800 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-[#031636] dark:text-white text-sm font-display">CBSE Board Assessment 2026</h4>
                      <p className="text-xs text-emerald-600 font-semibold mt-0.5">Overall Grade: A1 (CGPA 9.6 Passed)</p>
                    </div>
                    <button 
                      onClick={() => {
                        setCurrentTab('results');
                      }}
                      className="px-4 py-2.5 bg-primary-navy dark:bg-white text-white dark:text-primary-navy rounded-xl text-xs font-bold font-display uppercase tracking-wider shadow cursor-pointer"
                    >
                      Inspect Scoresheets
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

      </section>

    </div>
  );
}
