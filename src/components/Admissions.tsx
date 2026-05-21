import React, { useState } from 'react';
import { dbAPI } from '../lib/db';
import { CheckCircle, ShieldCheck, Mail, Phone, Calendar, ArrowRight, ClipboardList, Printer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Admissions() {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [classApplyingFor, setClassApplyingFor] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');

  const [formError, setFormError] = useState('');
  const [registrationReceipt, setRegistrationReceipt] = useState<any>(null);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!studentName || !parentName || !phone || !email || !classApplyingFor || !address) {
      setFormError('Please fill in all the required asterisk (*) details.');
      return;
    }

    // Verify email structure
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    // Submit and store admission payload in Simulated database / LocalStorage
    const admissionPayload = {
      studentName,
      parentName,
      phone,
      email,
      classApplyingFor,
      address,
      message
    };

    try {
      const receipt = dbAPI.submitAdmission(admissionPayload);
      setRegistrationReceipt(receipt);
      
      // Reset fields
      setStudentName('');
      setParentName('');
      setPhone('');
      setEmail('');
      setClassApplyingFor('');
      setAddress('');
      setMessage('');
    } catch (err) {
      setFormError('Something went wrong during submission. Please try again.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. Header Banner */}
      <section className="relative bg-primary-navy text-white py-20 overflow-hidden select-none">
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
            REGISTRATION FOR SESSION 2026-27
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-tight">
            Admissions Now Open
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl">
            Choose Don Bosco CBSE School to give your child an inspiring, tech-equipped, and morally sound academic home. Fill below to get started.
          </p>
        </div>
      </section>

      {/* 2. Form Body or Success Ticket Render area */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <AnimatePresence mode="wait">
          {!registrationReceipt ? (
            <motion.div 
              key="admissions-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 rounded-[32px] p-8 sm:p-12 md:p-16 shadow-xl space-y-10"
            >
              <div className="text-center space-y-3">
                <span className="inline-flex p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-2xl">
                  <ClipboardList size={26} />
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-navy dark:text-white font-display">
                  Student Registration Form
                </h2>
                <p className="text-xs sm:text-sm text-slate-gray dark:text-gray-300">
                  Fill in candidate details accurately. Fields marked with an asterisk (*) are required.
                </p>
              </div>

              <form onSubmit={handleApply} className="space-y-8">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Candidate Name */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-450 mb-2 font-display">
                      Candidate Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="e.g. Rahul Verma" 
                      className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white dark:focus:bg-gray-850/20"
                    />
                  </div>

                  {/* Parent Name */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-450 mb-2 font-display">
                      Parent / Guardian Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="e.g. Sanjay Verma" 
                      className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-450 mb-2 font-display">
                      Contact Phone *
                    </label>
                    <input 
                      type="tel" 
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 90326 66852" 
                      className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-450 mb-2 font-display">
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. parentsmail@example.com" 
                      className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                    />
                  </div>

                  {/* Selection Level */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-450 mb-2 font-display">
                      Class Level Applying For *
                    </label>
                    <select 
                      required
                      value={classApplyingFor}
                      onChange={(e) => setClassApplyingFor(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                    >
                      <option value="">Choose Class Level</option>
                      <option value="Nursery">Nursery &amp; Montessori</option>
                      <option value="LKG / UKG">LKG &amp; UKG</option>
                      <option value="Class 1">Class I (Primary)</option>
                      <option value="Class 2">Class II</option>
                      <option value="Class 5">Class V</option>
                      <option value="Class 6">Class VI (High School)</option>
                      <option value="Class 10">Class X</option>
                      <option value="Class 11 - IIT Foundation">Class XI (IIT Special Stream)</option>
                    </select>
                  </div>

                  {/* Home address */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-450 mb-2 font-display">
                      Residential Home Address *
                    </label>
                    <textarea 
                      required
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Plot/Flat door no, street division, postal pin info" 
                      className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                    />
                  </div>

                  {/* Message */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-gray dark:text-gray-450 mb-2 font-display">
                      Additional Message/Prior achievements
                    </label>
                    <textarea 
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Any specific co-curricular achievements or queries" 
                      className="w-full bg-slate-50 dark:bg-gray-850 border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 dark:text-white"
                    />
                  </div>

                </div>

                {formError && (
                  <p className="text-rose-500 text-xs font-semibold text-center">{formError}</p>
                )}

                <div className="text-center">
                  <p className="text-[11px] text-slate-gray dark:text-gray-400 mb-4 font-sans">
                    By submitting, you agree to receive follow-up emails regarding enrollment counseling schedules.
                  </p>
                  <button 
                    type="submit"
                    className="px-12 py-4.5 bg-amber-400 border border-transparent hover:bg-amber-500 text-primary-navy font-bold font-display uppercase tracking-wider text-xs rounded-full shadow-lg shadow-amber-400/20 active:scale-95 transition-all"
                  >
                    Submit Application Card
                  </button>
                </div>

              </form>
            </motion.div>
          ) : (
            <motion.div 
              key="admissions-receipt"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-primary-navy border border-gray-100 dark:border-gray-800 rounded-[32px] p-8 sm:p-12 md:p-16 shadow-xl space-y-8 select-none"
            >
              
              <div className="text-center space-y-2">
                <span className="inline-flex p-4 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-full">
                  <ShieldCheck size={40} />
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-navy dark:text-white font-display">
                  Application Successfully Submitted!
                </h2>
                <p className="text-sm text-slate-gray dark:text-gray-300">
                  Your candidate record has been registered in the database.
                </p>
              </div>

              {/* Receipt Plate */}
              <div className="bg-gray-50 dark:bg-gray-850 rounded-2xl p-6 sm:p-8 space-y-6 border border-dashed border-gray-200 dark:border-gray-850">
                <div className="flex justify-between items-center text-xs font-bold text-slate-gray dark:text-gray-400">
                  <span>DON BOSCO ADMISSION OFFICE</span>
                  <span>ONLINE RECEIPT</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans divide-y sm:divide-y-0 divide-gray-100 dark:divide-gray-800">
                  <div className="pt-2 sm:pt-0">
                    <span className="text-xs text-slate-gray dark:text-gray-400 block font-display">Registration Reference ID</span>
                    <span className="font-bold text-slate-800 dark:text-white font-mono">{registrationReceipt.id}</span>
                  </div>
                  <div className="pt-2 sm:pt-0">
                    <span className="text-xs text-slate-gray dark:text-gray-400 block font-display">Current Status</span>
                    <span className="px-2.5 py-0.5 text-xs font-semibold bg-amber-100 text-amber-900 rounded-full align-middle font-display">
                      {registrationReceipt.status}
                    </span>
                  </div>
                  <div className="pt-2 sm:pt-0">
                    <span className="text-xs text-slate-gray dark:text-gray-400 block font-display">Candidate Name</span>
                    <span className="font-semibold text-slate-800 dark:text-white">{registrationReceipt.studentName}</span>
                  </div>
                  <div className="pt-2 sm:pt-0">
                    <span className="text-xs text-slate-gray dark:text-gray-400 block font-display">Applied Class Level</span>
                    <span className="font-semibold text-slate-800 dark:text-white">{registrationReceipt.classApplyingFor}</span>
                  </div>
                  <div className="pt-2 sm:pt-0">
                    <span className="text-xs text-slate-gray dark:text-gray-400 block font-display">Responsible Parent</span>
                    <span className="font-semibold text-slate-800 dark:text-white">{registrationReceipt.parentName}</span>
                  </div>
                  <div className="pt-2 sm:pt-0">
                    <span className="text-xs text-slate-gray dark:text-gray-400 block font-display">Registered Mobile &amp; Email</span>
                    <span className="font-semibold text-xs text-slate-800 dark:text-white block">{registrationReceipt.phone}</span>
                    <span className="text-xs text-gray-500 block">{registrationReceipt.email}</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-800 pt-4 text-xs text-slate-gray dark:text-gray-400 text-center leading-relaxed">
                  ✓ Keep this ID safe. Our counseling department will coordinate an interview date on your mobile within 3 standard academic working days.
                </div>
              </div>

              {/* Action */}
              <div className="flex flex-wrap gap-4 justify-center pt-2">
                <button 
                  onClick={handlePrint}
                  className="px-6 py-3 bg-primary-navy dark:bg-white text-white dark:text-primary-navy rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-opacity-95"
                >
                  <Printer size={14} />
                  <span>Print Receipt</span>
                </button>
                <button 
                  onClick={() => setRegistrationReceipt(null)}
                  className="px-6 py-3 bg-gray-50 dark:bg-gray-850 hover:bg-gray-100 dark:hover:bg-gray-800 text-slate-gray dark:text-white rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Register Another Candidate
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </section>

    </div>
  );
}
