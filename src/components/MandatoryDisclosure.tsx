import { useState } from 'react';
import { 
  FileText, Building, Users, Calendar, Award, ShieldCheck, 
  MapPin, Mail, Phone, ExternalLink, ArrowRight, CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function MandatoryDisclosure() {
  const [activeTab, setActiveTab] = useState<'general' | 'documents' | 'academics' | 'staff' | 'infrastructure'>('general');
  const [previewDoc, setPreviewDoc] = useState<{ title: string; type: string; regNo?: string; authority?: string; date?: string; pdfUrl?: string } | null>(null);

  const generalInfo = {
    schoolName: "DON BOSCO ENGLISH MEDIUM HIGH SCHOOL",
    affiliationNo: "130768",
    schoolCode: "56978",
    address: "DON BOSCO ENGLISH MEDIUM HIGH SCHOOL, D.NO. 59 A-21/3-2/14, GURUNANAK ROAD, PATAMATA, VIJAYAWADA, ANDHRA PRADESH - 520007",
    principalName: "Ms. Shital Sharma",
    principalQualifications: "M.Sc., B.Ed.",
    emailId: "thedonbosco001@gmail.com",
    phoneNo: "+91 85000 30028"
  };

  const complianceDocs = [
    {
      id: "aff_letter",
      title: "CBSE Affiliation Extension Letter",
      regNo: "130768",
      authority: "Central Board of Secondary Education, New Delhi",
      date: "01/04/2021",
      period: "Active Compliance Copy",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/AFFLIATION-LETTER.pdf"
    },
    {
      id: "trust_cert",
      title: "Society Deed & Registration",
      regNo: "Reg No. 844 of 1993",
      authority: "Registrar of Societies, Govt. of Andhra Pradesh",
      date: "14/10/1993",
      period: "Permanent Roster Copy",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/Society-Deed.pdf"
    },
    {
      id: "noc_cert",
      title: "State No Objection Certificate (NOC)",
      regNo: "NOC/ESE01-SEDNOCBSE",
      authority: "School Education Department, Govt. of Andhra Pradesh",
      date: "18/06/2019",
      period: "Permanent State Copy",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/State-NOC.pdf"
    },
    {
      id: "recognition_cert",
      title: "RTE Recognition Certificate",
      regNo: "RC No. 4310/B4/2019-20",
      authority: "District Educational Officer, Vijayawada",
      date: "05/01/2020",
      period: "Active Compliance Copy",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/Recognition-Certificate.pdf"
    },
    {
      id: "building_safety",
      title: "National Building Safety Certificate",
      regNo: "BSC/PR/EE/W/2024",
      authority: "Panchayat Raj Engineering Division Executive Engineer",
      date: "10/06/2024",
      period: "Active Safety Copy",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/BUILDING-SAFETY-CERTIFICATE.pdf"
    },
    {
      id: "fire_safety",
      title: "Disaster Fire Safety Certificate",
      regNo: "FSC/AP/DIS/VJA/2024",
      authority: "Andhra Pradesh State Disaster Response & Fire Services",
      date: "18/07/2024",
      period: "Active Protection Copy",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/Fire-Certificate.pdf"
    },
    {
      id: "self_certification",
      title: "DEO Staff & Infrastructure Self Certification",
      regNo: "DEO/VJA/CBSE/SELF-2024",
      authority: "Submitted to CBSE R.O. Chennai",
      date: "25/08/2024",
      period: "Active OASIS Certification",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/Self-Certificate.pdf"
    },
    {
      id: "sanitation_cert",
      title: "Water and Health & Sanitation Certificate",
      regNo: "WSC/VMC/PH/2024",
      authority: "Health Department, Vijayawada Municipal Corporation",
      date: "12/05/2024",
      period: "Active Health Copy",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/SAFETY-DRINKING-WATER-CERTIFICATE.pdf"
    },
    {
      id: "land_cert",
      title: "Certificate of Land",
      regNo: "COL/REG/2024",
      authority: "Revenue Department, Govt. of Andhra Pradesh",
      date: "20/03/2024",
      period: "Permanent Land Deed Copy",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/CERTIFICATE-OF-LAND.pdf"
    },
    {
      id: "water_test",
      title: "Water Sample Test Report",
      regNo: "WTR/LAB/VJA-2024",
      authority: "Public Health Engineering Laboratory, Vijayawada",
      date: "15/05/2024",
      period: "Active Analysis Copy",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/WATER-SAMPLE-TEST-REPORT.pdf"
    },
    {
      id: "self_affidavit",
      title: "DEO Self Affidavit",
      regNo: "AFF/DEO/CBSE/2024",
      authority: "Notary Public / Submitted to CBSE",
      date: "25/08/2024",
      period: "Verified Affidavit Copy",
      pdfUrl: "https://www.donbosco.co.in/wp-content/uploads/Self-Affidavit.pdf"
    }
  ];

  const resultsData = {
    feeStructure: [
      { classGroup: "Primary Segment (Classes I - V)", tuitionText: "₹30,000 - ₹35,000" },
      { classGroup: "Middle Segment (Classes VI - VIII)", tuitionText: "₹35,000 - ₹40,000" },
      { classGroup: "High School Segment (Classes IX - X)", tuitionText: "₹40,000 - ₹45,000" }
    ],
    smcMembers: [
      { name: "Mr. B.V.N. Prasad", role: "Correspondent / Member" },
      { name: "Ms. Shital Sharma", role: "Principal / Secretary" },
      { name: "Ms. K. Suma", role: "Vice Principal / Member" },
      { name: "Mr. P. Murali", role: "Head Master / Member" },
      { name: "Ms. Bashirunnisa", role: "Teacher Member" },
      { name: "Ms. Sandhya", role: "Teacher Member" },
      { name: "Ms. Sowjanya", role: "Teacher Member" },
      { name: "Mr. V. Pavan Kumar", role: "Parent Member (Male)" },
      { name: "Ms. Sk. Samimunnisa", role: "SMC Member" },
      { name: "Mr. Sk. Nuruddin", role: "Parent Representative Member" },
      { name: "Mr. Hari", role: "SMC Member" }
    ],
    ptaMembers: [
      { name: "Mr. Sk. Nuruddin", role: "President (Parent Representative)" },
      { name: "Ms. Sandhya", role: "Secretary (Teacher Representative)" },
      { name: "Mr. V. Pavan Kumar", role: "Executive Member (Parent)" },
      { name: "Ms. Bashirunnisa", role: "Executive Member (Teacher)" },
      { name: "Mr. Hari", role: "Executive Member (Parent)" }
    ],
    boardResults: [
      { year: "2024-2025", registered: "-", passed: "-", passPercentage: "-" },
      { year: "2023-2024", registered: "-", passed: "-", passPercentage: "-" },
      { year: "2022-2023", registered: "-", passed: "-", passPercentage: "-" }
    ],
    calendarEvents: [
      { month: "April", detail: "New Academic Session commences. Bridge courses for STEM integration start." },
      { month: "June", detail: "Regular classes resume post Summer Vacations. Atal Tinkering Labs (ATL) setups orientation." },
      { month: "September", detail: "CBSE Term-I Formative Evaluations & Parent Teacher Meets." },
      { month: "December", detail: "Annual Sports Drill, Inter-school Science Exposition, and Pre-Board exam series for Class X." },
      { month: "March", detail: "CBSE All India Secondary School Examination (AISS) starts. Term-II promotional reports released." }
    ]
  };

  const staffData = {
    principal: "Ms. Shital Sharma, M.Sc., B.Ed.",
    totalTeachers: 24,
    pgt: 0,
    tgt: 10,
    prt: 5,
    pet: 1,
    teacherSectionRatio: "1 : 1.5",
    specialEducator: "1 (Qualified Special Educator)",
    wellnessTeacher: "Ms. Shameem Sultana (Counsellor & Wellness Advisor)"
  };

  const infraData = [
    { label: "Total Campus Land Area", value: "4,225 Square Meters", icon: Building, desc: "Fully certified educational campus area with absolute safety compliance." },
    { label: "Classrooms Count & Size", value: "Classrooms (47 Sq. Meters each)", icon: ShieldCheck, desc: "Spacious, well-ventilated class blocks optimized for modern educational activities." },
    { label: "STEM Laboratories Network", value: "6 Laboratories & 110 Sq. Meters", icon: FileText, desc: "Fully equipped Science and Computer Labs with mandatory security and safety gear." },
    { label: "High-Speed Internet Network", value: "Yes", icon: Users, desc: "Optical fiber broadband connectivity fully accessible across lab units and teacher stations." },
    { label: "Girls Toilet Facilities", value: "10 Outlets", icon: Award, desc: "Hygienically maintained separate girls sanitation blocks." },
    { label: "Boys Toilet Facilities", value: "10 Outlets", icon: Award, desc: "Hygienically maintained separate boys sanitation blocks." },
    { label: "Inspection Video Tour", value: "Official YouTube Video Link", icon: ExternalLink, desc: "Watch the verified infrastructure walk-through inspection recording.", url: "https://www.youtube.com/watch?v=7yUzpQdOz_c" }
  ];

  return (
    <div className="space-y-16 pb-20 select-none animate-fade-in">
      
      {/* 1. Header Hero Panel */}
      <section className="relative bg-gradient-to-br from-[#EEF8FF] via-[#E8FAF0] to-[#F4F9FF] py-24 overflow-hidden select-none border-b border-sky-100">
        {/* Animated background blobs */}
        <div className="absolute top-1/2 left-10 w-72 h-72 bg-sky-200/30 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-teal-200/20 rounded-full blur-[100px] pointer-events-none animate-float-slow" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left space-y-4">
          <span className="text-xs font-bold text-teal-700 uppercase tracking-widest font-display block">
            CBSE AFFILIATION NO. 130768 | SCHOOL CODE 56978
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-slate-955 leading-tight">
            Mandatory Public Disclosure (OASIS)
          </h1>
          <p className="text-sm sm:text-base text-slate-650 max-w-2xl font-sans font-medium leading-relaxed">
            In compliance with CBSE circular requirements, we provide comprehensive, verified administrative parameters, corporate registrations, trust mandates, and infrastructure diagnostics for the Don Bosco English Medium High School, Vijayawada.
          </p>
        </div>
      </section>

      {/* 2. Interactive Section Routing Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-gray-200/80 p-2.5 rounded-2xl flex flex-wrap gap-2 justify-center shadow-[0_15px_30px_rgba(14,165,233,0.06)] select-none">
          <button
            onClick={() => setActiveTab('general')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              activeTab === 'general'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-500/10'
                : 'text-slate-600 hover:bg-sky-50/50 hover:text-teal-600 font-semibold'
            }`}
          >
            <Building size={14} />
            A. General Info
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              activeTab === 'documents'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-500/10'
                : 'text-slate-600 hover:bg-sky-50/50 hover:text-teal-600 font-semibold'
            }`}
          >
            <FileText size={14} />
            B. Legal documents
          </button>
          <button
            onClick={() => setActiveTab('academics')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              activeTab === 'academics'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-500/10'
                : 'text-slate-600 hover:bg-sky-50/50 hover:text-teal-600 font-semibold'
            }`}
          >
            <Calendar size={14} />
            C. Academy & Results
          </button>
          <button
            onClick={() => setActiveTab('staff')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              activeTab === 'staff'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-500/10'
                : 'text-slate-600 hover:bg-sky-50/50 hover:text-teal-600 font-semibold'
            }`}
          >
            <Users size={14} />
            D. Teaching Staff
          </button>
          <button
            onClick={() => setActiveTab('infrastructure')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              activeTab === 'infrastructure'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-500/10'
                : 'text-slate-600 hover:bg-sky-50/50 hover:text-teal-600 font-semibold'
            }`}
          >
            <Award size={14} />
            E. Infrastructure
          </button>
        </div>
      </div>

      {/* 3. Panel Visual Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Tab A: General Info */}
        {activeTab === 'general' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            {/* Left overview */}
            <div className="lg:col-span-4 space-y-6">
              <div className="border border-gray-200/80 bg-white rounded-[32px] p-8 text-center space-y-4 shadow-sm hover:shadow-[0_15px_30px_rgba(14,165,233,0.04)] transition-all duration-300">
                <div className="mx-auto w-16 h-16 bg-teal-50 text-teal-600 flex items-center justify-center rounded-full">
                  <Building size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-950 font-display">General Information</h3>
                  <p className="text-xs text-slate-600 mt-1 font-medium">Section A Compliance Registry</p>
                </div>
                <div className="pt-4 border-t border-sky-100 flex justify-center gap-1.5 flex-wrap">
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 font-bold text-[10px] uppercase tracking-wider rounded-full">CBSE Certified</span>
                  <span className="px-3 py-1 bg-sky-50 text-sky-700 font-bold text-[10px] uppercase tracking-wider rounded-full">LMS Enabled</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-600 to-teal-700 text-white p-8 rounded-[32px] shadow-lg space-y-4 border border-teal-500/20">
                <ShieldCheck size={32} />
                <h4 className="text-lg font-bold font-display leading-tight">Board Certification Verification</h4>
                <p className="text-xs leading-relaxed opacity-90 font-semibold font-sans">
                  Don Bosco English Medium High School, Vijayawada is a fully legitimate educational setup affiliated with Central Board of Secondary Education, New Delhi (Affiliation No. 130768, School Code 56978).
                </p>
                <div className="pt-2">
                  <a 
                    href="https://cbseaff.nic.in" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white text-teal-700 hover:bg-teal-50 transition-all duration-300 px-4 py-2.5 rounded-xl shadow-sm"
                  >
                    CBSE Affiliation Web <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Information Lists */}
            <div className="lg:col-span-8 border border-gray-200/80 bg-white rounded-[32px] p-8 md:p-12 space-y-6 shadow-sm">
              <h3 className="text-xl font-bold font-display text-slate-955 pb-3 border-b border-sky-100">
                School Particulars & Contact Details
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Institution Name</span>
                  <p className="text-sm font-bold text-slate-950">{generalInfo.schoolName}</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">CBSE Affiliation Number</span>
                  <p className="text-sm font-bold text-teal-650">{generalInfo.affiliationNo}</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">School Code</span>
                  <p className="text-sm font-bold text-teal-650">{generalInfo.schoolCode}</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Principal In-Charge</span>
                  <p className="text-sm font-bold text-slate-950">
                    {generalInfo.principalName} <span className="text-xs font-semibold text-slate-600">({generalInfo.principalQualifications})</span>
                  </p>
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Primary School Address</span>
                  <div className="flex gap-2 items-start text-sm font-medium text-slate-700">
                    <MapPin size={16} className="text-teal-600 shrink-0 mt-0.5" />
                    <span>{generalInfo.address}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Official Email Contacts</span>
                  <div className="flex gap-2 items-center text-sm font-bold text-teal-600">
                    <Mail size={16} className="text-teal-600 shrink-0" />
                    <a href={`mailto:${generalInfo.emailId}`} className="hover:underline">{generalInfo.emailId}</a>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">School Telephones</span>
                  <div className="flex gap-2 items-center text-sm font-bold text-teal-600">
                    <Phone size={16} className="text-teal-600 shrink-0" />
                    <a href={`tel:${generalInfo.phoneNo.replace(/\s+/g, '')}`} className="hover:underline">{generalInfo.phoneNo}</a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab B: Compliance Documents */}
         {activeTab === 'documents' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-teal-50/50 border border-teal-100 p-6 rounded-2xl flex flex-col sm:flex-row gap-5 items-center justify-between">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="font-bold text-slate-955 text-base">Section B Documents and Information Registry</h4>
                <p className="text-xs text-slate-650 font-sans font-medium">Click on any compliance asset card to access realistic preview panels, regulatory numbers, and verified PDFs.</p>
              </div>
              <span className="px-3.5 py-1.5 bg-teal-650 text-white font-bold text-[10px] uppercase tracking-wider rounded-lg shrink-0 shadow-sm shadow-teal-500/10">
                100% CBSE Certifications Built-In
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {complianceDocs.map((doc) => (
                <div 
                  key={doc.id}
                  onClick={() => setPreviewDoc({ ...doc, type: "pdf" })}
                  className="rounded-2xl p-6 shadow-sm hover:shadow-md bg-white border border-gray-200 hover:border-teal-200 hover:shadow-teal-50/50 transition-all flex justify-between items-center group cursor-pointer"
                >
                  <div className="space-y-2 max-w-[85%]">
                    <div className="flex items-center gap-2">
                      <span className="p-2 bg-rose-50 text-rose-600 rounded-lg shrink-0">
                        <FileText size={18} />
                      </span>
                      <h4 className="text-sm font-bold text-slate-955 leading-tight group-hover:text-teal-600 transition-colors flex items-center gap-1.5 font-display">
                        {doc.title}
                        {doc.pdfUrl && <ExternalLink size={12} className="text-slate-400 group-hover:text-teal-500 transition-colors" />}
                      </h4>
                    </div>
                    <div className="text-[11px] text-slate-600 space-y-0.5 font-sans pl-10 font-medium">
                      <p className="font-bold text-slate-800">ID/Reg: {doc.regNo}</p>
                      <p className="font-semibold text-slate-500">Authority: {doc.authority}</p>
                      <p className="text-teal-600 font-extrabold">{doc.period}</p>
                    </div>
                  </div>
                  <span className="text-slate-400 group-hover:text-teal-600 group-hover:translate-x-1.5 transition-all duration-300">
                    <ArrowRight size={18} />
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tab C: Academics, Calendar & Results */}
        {activeTab === 'academics' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            {/* Row 1: Fee details & Board Performance Results */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              
              {/* Fee Schedules */}
              <div className="border border-gray-200/80 bg-white rounded-[32px] p-8 shadow-sm space-y-6 flex flex-col justify-between">
                <div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-955 font-display">Fee Diagnostics (Per Annum)</h3>
                    <p className="text-xs text-slate-600 mt-0.5 font-sans font-medium">Approved fee charts for academic sessions 2026-2027</p>
                  </div>
                  
                  <div className="divide-y divide-sky-100/60 font-sans mt-4">
                    {resultsData.feeStructure.map((fee, idx) => (
                      <div key={idx} className="py-4 flex justify-between items-center gap-4 text-xs font-medium">
                        <div>
                          <span className="block font-bold text-slate-955">{fee.classGroup}</span>
                          <span className="block text-slate-500 font-semibold">Extra computer & exam utilities fully integrated</span>
                        </div>
                        <span className="px-3.5 py-1.5 bg-teal-50 text-teal-700 font-bold font-sans rounded-lg shrink-0 text-center">
                          {fee.tuitionText}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-sky-100">
                  <a 
                    href="https://www.donbosco.co.in/wp-content/uploads/FEE-STRUCTURE.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-650 hover:text-teal-750 hover:underline"
                  >
                    View Official Fee structure (PDF) <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* CBSE Board Exam Performance results */}
              <div className="border border-gray-200/80 bg-white rounded-[32px] p-8 shadow-sm space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-955 font-display">Class X Board Exam Averages</h3>
                  <p className="text-xs text-slate-650 mt-0.5 font-sans font-medium">Passing records of the registered secondary board candidates</p>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-sans">
                    <thead>
                      <tr className="border-b border-sky-100 pb-2 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                        <th className="py-2.5">Academic Session</th>
                        <th className="py-2.5">Registered</th>
                        <th className="py-2.5">Passed Successful</th>
                        <th className="py-2.5">Pass Ratio</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sky-50 text-slate-700 font-medium">
                      {resultsData.boardResults.map((b, idx) => (
                        <tr key={idx} className="hover:bg-sky-50/30 transition-colors">
                          <td className="py-3.5 font-bold text-slate-955">{b.year}</td>
                          <td className="py-3.5 text-slate-650">
                            {b.registered === "-" ? "-" : `${b.registered} Candidates`}
                          </td>
                          <td className="py-3.5 text-slate-650">
                            {b.passed === "-" ? "-" : `${b.passed} Candidates`}
                          </td>
                          <td className="py-3.5 font-bold font-mono text-teal-600">
                            {b.passPercentage === "-" ? "-" : `${b.passPercentage}% Average`}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* Row 2: Management Committee SMC & Calendar */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              
              {/* SMC Details */}
              <div className="border border-gray-200/80 bg-white rounded-[32px] p-8 shadow-sm space-y-6 flex flex-col justify-between">
                <div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-955 font-display">School Management Board (SMC)</h3>
                    <p className="text-xs text-slate-650 mt-0.5 font-sans font-medium">The legal board representatives responsible for strategic directions</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans mt-4">
                    {resultsData.smcMembers.map((m, idx) => (
                      <div key={idx} className="p-3.5 bg-sky-50/30 border border-sky-100 rounded-xl space-y-1 shadow-sm">
                        <span className="block font-bold text-slate-955">{m.name}</span>
                        <span className="block text-[10px] text-teal-600 font-bold uppercase tracking-wider">{m.role}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-sky-100 mt-6 font-medium">
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
                    <a 
                      href="https://www.donbosco.co.in/wp-content/uploads/SCHOOL-MANAGEMENT-COMMITTEE-1.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 hover:text-teal-700 hover:underline"
                    >
                      View Official SMC PDF <ExternalLink size={12} />
                    </a>
                    <a 
                      href="https://www.donbosco.co.in/wp-content/uploads/PTA-MEMBERS-1.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 hover:text-teal-700 hover:underline"
                    >
                      View Official PTA PDF <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Course & Event Calendar */}
              <div className="border border-gray-200/80 bg-white rounded-[32px] p-8 shadow-sm space-y-6 flex flex-col justify-between">
                <div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-955 font-display">Annual Academic Calendar</h3>
                    <p className="text-xs text-slate-650 mt-0.5 font-sans font-medium">Critical months planning overview details</p>
                  </div>

                  <div className="space-y-4 font-sans text-xs mt-4">
                    {resultsData.calendarEvents.map((evt, idx) => (
                      <div key={idx} className="flex gap-4 items-start">
                        <span className="px-3 py-1 bg-teal-600 text-white font-bold uppercase text-[10px] tracking-widest rounded-lg shrink-0 w-24 text-center shadow-sm shadow-teal-500/10">
                          {evt.month}
                        </span>
                        <p className="text-slate-655 font-medium leading-relaxed">
                          {evt.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-sky-100 mt-6">
                  <a 
                    href="https://www.donbosco.co.in/wp-content/uploads/ANNUAL-ACADEMIC-CALENDER.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 hover:text-teal-700 hover:underline"
                  >
                    View Official Academic Calendar (PDF) <ExternalLink size={12} />
                  </a>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* Tab D: Teaching Staff details */}
        {activeTab === 'staff' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            {/* Left Box summary stats */}
            <div className="bg-gradient-to-br from-teal-600 to-teal-700 text-white p-8 rounded-[32px] shadow-lg flex flex-col justify-between space-y-8 select-none border border-teal-500/20">
              <div className="space-y-4">
                <span className="inline-block px-3 py-1 bg-white/15 rounded-full text-[10px] font-bold font-display tracking-widest uppercase">
                  Faculty Summary Metrics
                </span>
                <h3 className="text-3xl font-extrabold font-display leading-tight">Expert Educators Network</h3>
                <p className="text-sm text-sky-50/90 leading-relaxed font-sans font-medium">
                  We maintain a perfect teacher-student ratio utilizing senior national specialists, certified special tutors, and moral instructors.
                </p>
              </div>

              <div className="pt-6 border-t border-white/15 space-y-4 font-sans font-medium">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-sky-100/80 font-medium">Head Principal Desk:</span>
                  <span className="font-bold text-white font-extrabold">{staffData.principal}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-sky-100/80 font-medium">Total Registered Faculty:</span>
                  <span className="font-bold font-mono">{staffData.totalTeachers} Educators</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-sky-100/80 font-medium">SMC Section Ratio:</span>
                  <span className="font-bold font-mono">{staffData.teacherSectionRatio}</span>
                </div>
              </div>
            </div>

            {/* Right details of faculty groups */}
            <div className="lg:col-span-8 border border-gray-200/80 bg-white rounded-[32px] p-8 md:p-12 space-y-8 shadow-sm">
              <h3 className="text-xl font-bold font-display text-slate-955 pb-3 border-b border-sky-100">
                Staffing Structure Breakdown
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs font-sans font-medium">
                <div className="space-y-4">
                  <h4 className="font-bold text-teal-600 uppercase tracking-widest text-[10px]">Segment Teachers Count</h4>
                  <div className="space-y-2.5 text-slate-700">
                    <div className="flex justify-between border-b border-sky-100 pb-1.5">
                      <span>Post Graduate Teachers (PGT):</span>
                      <strong className="text-slate-955 font-mono">{staffData.pgt || "N/A"}</strong>
                    </div>
                    <div className="flex justify-between border-b border-sky-100 pb-1.5">
                      <span>Trained Graduate Teachers (TGT):</span>
                      <strong className="text-slate-955 font-mono">{staffData.tgt}</strong>
                    </div>
                    <div className="flex justify-between border-b border-sky-100 pb-1.5">
                      <span>Primary School Teachers (PRT):</span>
                      <strong className="text-slate-955 font-mono">{staffData.prt}</strong>
                    </div>
                    <div className="flex justify-between border-b border-sky-100 pb-1.5">
                      <span>Physical Education Instructors:</span>
                      <strong className="text-slate-955 font-mono">{staffData.pet}</strong>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-teal-600 uppercase tracking-widest text-[10px]">Wellness Tutors & Special Personnel</h4>
                  <div className="space-y-4 text-slate-700">
                    <div className="p-3 bg-sky-50/30 border border-sky-100 rounded-xl shadow-sm">
                      <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Affiliated Special Educator</span>
                      <strong className="text-sm font-bold text-slate-955">{staffData.specialEducator}</strong>
                    </div>

                    <div className="p-3 bg-sky-50/30 border border-sky-100 rounded-xl shadow-sm">
                      <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Counsellor & Wellness Advisor</span>
                      <strong className="text-sm font-bold text-slate-955">{staffData.wellnessTeacher}</strong>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* Tab E: School Infrastructure */}
        {activeTab === 'infrastructure' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans text-xs"
          >
            {infraData.map((inf, idx) => {
              const Icon = inf.icon;
              return (
                <div key={idx} className="rounded-2xl p-6 shadow-sm hover:shadow-md bg-white border border-gray-200 hover:border-teal-200 hover:shadow-teal-50/50 transition-all space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="inline-block p-2.5 bg-teal-50 text-teal-600 rounded-full shrink-0">
                      <Icon size={18} />
                    </span>
                    <h4 className="text-[10px] uppercase font-bold text-slate-550 tracking-wider">{inf.label}</h4>
                    <p className="text-sm font-bold text-slate-955">{inf.value}</p>
                  </div>
                  {inf.url ? (
                    <div className="pt-2 border-t border-sky-100">
                      <a 
                        href={inf.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline"
                      >
                        Watch Inspection Video <ExternalLink size={12} />
                      </a>
                    </div>
                  ) : (
                    <p className="text-slate-650 font-medium leading-relaxed pt-2 border-t border-sky-100">
                      {inf.desc}
                    </p>
                  )}
                </div>
              );
            })}
          </motion.div>
        )}

      </main>

      {/* 4. Interactive Document Safe-View Modal (CBSE compliance inspection) */}
      <AnimatePresence>
        {previewDoc && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-lg w-full bg-white rounded-[32px] p-8 shadow-2xl relative border border-gray-200"
            >
              <div className="text-center space-y-4">
                <div className="mx-auto w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center">
                  <CheckCircle size={28} />
                </div>
                <div className="space-y-1">
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 border border-teal-200 font-bold font-display uppercase tracking-widest text-[9px] rounded-full inline-block">
                    Verified Digital Legal Copy
                  </span>
                  <h3 className="text-xl font-bold font-display text-slate-955 pt-1.5">
                    {previewDoc.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium">
                    Officially validated compliance certification document of Don Bosco School.
                  </p>
                </div>
              </div>

              <div className="my-6 bg-sky-50/30 p-6 rounded-2xl space-y-3.5 border border-dashed border-sky-100 text-xs font-sans font-medium select-none">
                <div className="flex justify-between border-b border-sky-100/60 pb-2">
                  <span className="text-slate-500 font-bold">Identification Code/Reg Number:</span>
                  <strong className="text-slate-950 font-bold text-right">{previewDoc.regNo}</strong>
                </div>
                <div className="flex justify-between border-b border-sky-100/60 pb-2">
                  <span className="text-slate-500 font-bold">Authorized Certifying Body:</span>
                  <strong className="text-slate-950 font-bold text-right">{previewDoc.authority}</strong>
                </div>
                <div className="flex justify-between border-b border-sky-100/60 pb-2">
                  <span className="text-slate-500 font-bold">Release/Ratification Date:</span>
                  <strong className="text-slate-950 font-bold text-right">{previewDoc.date}</strong>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-slate-500 font-bold">CBSE Mandated Status:</span>
                  <strong className="text-teal-700 font-extrabold text-right">ACTIVE & VALID ({previewDoc.period})</strong>
                </div>
              </div>

              <div className="flex gap-3">
                {previewDoc.pdfUrl && (
                  <a
                    href={previewDoc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 py-3 border border-teal-500 hover:bg-teal-50 text-teal-705 rounded-xl font-bold uppercase tracking-wider text-xs transition-all duration-300 cursor-pointer text-center flex items-center justify-center gap-1.5 font-display"
                  >
                    View PDF <ExternalLink size={12} />
                  </a>
                )}
                <button
                  onClick={() => setPreviewDoc(null)}
                  className={`py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold uppercase tracking-wider text-xs transition-all duration-300 shadow-md shadow-emerald-500/10 cursor-pointer text-center font-display ${previewDoc.pdfUrl ? 'w-1/2' : 'w-full'}`}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
