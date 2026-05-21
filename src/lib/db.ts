import { User, Notice, GalleryImage, Result, Attendance, Homework, Admission } from '../types';

// Storage Cache Keys
const STORAGE_KEYS = {
  USERS: 'db_school_users',
  NOTICES: 'db_school_notices',
  GALLERY: 'db_school_gallery',
  RESULTS: 'db_school_results',
  HOMEWORK: 'db_school_homework',
  ATTENDANCE: 'db_school_attendance',
  ADMISSIONS: 'db_school_admissions',
  CURRENT_USER: 'db_school_current_user',
  THEME: 'db_school_theme'
};

// Realistic Seed Data
const DEFAULT_USERS: User[] = [
  {
    id: 'usr_admin',
    role: 'admin',
    name: 'Brother Joseph Thomas',
    email: 'admin@donbosco.edu',
    username: 'admin',
    profileImage: 'https://lh3.googleusercontent.com/a/default-user'
  },
  {
    id: 'usr_teacher',
    role: 'teacher',
    name: 'Mrs. Srividya Rao',
    email: 'teacher@donbosco.edu',
    username: 'teacher',
    profileImage: 'https://lh3.googleusercontent.com/a/default-user',
    teacherDetails: {
      employeeId: 'EMP202401',
      subjects: ['Physics', 'Mathematics'],
      classTeacherOf: 'Class 10'
    }
  },
  {
    id: 'usr_student',
    role: 'student',
    name: 'Rahul Verma',
    email: 'student@donbosco.edu',
    username: 'student',
    profileImage: 'https://lh3.googleusercontent.com/a/default-user',
    studentDetails: {
      rollNumber: 'DB1001',
      class: 'Class 10',
      parentName: 'Sanjay Verma',
      phone: '+91 90326 66852',
      address: 'Plot 42, Gurunanak Colony, Vijayawada - 520007'
    }
  }
];

const DEFAULT_NOTICES: Notice[] = [
  {
    id: 'not_1',
    title: 'Admissions Open for Academic Year 2026-27',
    category: 'general',
    content: 'Don Bosco CBSE School is pleased to announce that registrations are now open for Nursery to Class XI. Prospectus and forms are available online on the Admission page. Early applications are prioritized.',
    date: '2026-05-18',
    postedBy: 'Administration Office',
    isImportant: true
  },
  {
    id: 'not_2',
    title: 'CBSE Board Assessment Guidelines and Exam Schedule',
    category: 'exam',
    content: 'All Class X and XII students are hereby requested to download the updated board exam syllabus and guidelines. Practical review dates have been posted to the portal under Student Services.',
    date: '2026-05-15',
    postedBy: 'Principal Desk',
    pdfUrl: 'cbse_exam_schedule_2026.pdf',
    isImportant: true
  },
  {
    id: 'not_3',
    title: 'Atal Tinkering Lab Robotics Workshop',
    category: 'event',
    content: 'A 3-day bootcamp on Drone Design, Robotics programming, and 3D prototyping is scheduled for high school students in our ATL Lab. Registration is free but seats are limited to 40 candidates.',
    date: '2026-05-10',
    postedBy: 'ATL Co-ordinator',
    pdfUrl: 'atl_robotics_bootcamp.pdf',
    isImportant: false
  },
  {
    id: 'not_4',
    title: 'Summer Science Exhibition & Model Making Contest',
    category: 'academic',
    content: 'Students from Primary, High School, and Intermediate sections can participate in the annual models and science experiments competition. Winners will fetch certificates and technical cash awards from the trust.',
    date: '2026-05-08',
    postedBy: 'Science Department',
    isImportant: false
  }
];

const DEFAULT_GALLERY: GalleryImage[] = [
  {
    id: 'gal_1',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb4fYeTqvXRTSqaHtrz5Vs3kqXkt2kbrBjm0i5qtcGKoebRRaZ8kCJ1kve-s4YYOzgDWMAmGhf0SO2-c4-o9W6ExwPssBJ0k4qnsJ3Tuo8a_9azSBL6djNN2N3RvMB0jEpFTHRMlI15cDTMH9E9ld7ZlxA1pBp6IwnvREOPt7hdZIhH5IAo4VEO2wptxGtJtUD1p5qAAj-oWDCLEzAvWXzbNJqTYtOPkD8csc-V61UC9LsNREv0I9ZoUvMTfXDzuyVoCYgZqHl9KE',
    title: 'Modern Core Campus Building',
    category: 'campus',
    description: 'The elegant multi-story administrative and academic wing equipped with premium infrastructure.',
    date: '2026-04-10'
  },
  {
    id: 'gal_2',
    imageUrl: 'https://lh3.googleusercontent.com/aida/ADBb0uh3PtcckqZJk4O5OY9FXSCd_Q35gP6d9whGC0w7FzSR08kDGxJuadtQPAxPyH2tSNHVEVx_JVPzOdnWBJ6dXndKC8UGO5KfaT-I7qxkSY4BkfDyjbYQOHzlk_mA2_jQI0619lR9-7xNA3wMX6wcrhomVDld4uBcWjdLLVxJJC5yHPRFUXByG9JeXpmQKXzpBEKg6kkQ6vm0gamlW3rqKOpwhtZIajPFiV7e9mfMr7r_AajcTsO61NxgQww',
    title: 'Primary Wing Smart Classroom',
    category: 'academic',
    description: 'Students engaging in activity-based collaborative drawing and conceptual lessons.',
    date: '2026-04-18'
  },
  {
    id: 'gal_3',
    imageUrl: 'https://lh3.googleusercontent.com/aida/ADBb0uity7Jn5simuhYPlcOAD2PxtT6XFUgJrVey8zLPuxU-aNl2G-ELXwbL2WYz9uSTuf6DHaXGqBfZy3YQNXvbtSlTSUES2-Dw0hWDLKih18RiuoBavHZTWIalA9bPVOsG6fyfcYgsMtUOAQgqhjrqW1VhhbW153NFOhQSdavDtLcYxoTF3iRg7h-mcuoDDrJXsBSXAkPuW49ogbyZDtMSY_T1v4Q74vRiSWqF6z3Bi98T_aKlovBfypnnHg',
    title: 'High-Tech Library & Research Center',
    category: 'innovation',
    description: 'Crisp, daylight-filled space offering high-speed research terminals and a vast library setup.',
    date: '2026-03-24'
  },
  {
    id: 'gal_4',
    imageUrl: 'https://lh3.googleusercontent.com/aida/ADBb0ugZV4TO1ZQVa0RqSy-RlLEOhI9HqpX_32EG0X5jE2ztD1AuMxEUOV52PfWVPnKYl53Mhg_rwb6ZBKaOarqeaFmrx1E14ritgbOShoUvkDcetTzWeJ1O8Y_1YuJO_eqLLjU5drjEZSpYKK5ACfLRVCRKigsrEZRnLRypv3Y16U6QQDFB_LoXhPMId7cyc3Zg8taFkYUVYpuzoNIVVDLOAqGyzbFNQ4YDiQh4RnuiOTyrefnXU7AxK0dXFYU',
    title: 'Chemistry & Physics Laboratory',
    category: 'academic',
    description: 'Premium safety modules and apparatus for practical excellence and state experiments.',
    date: '2026-05-02'
  },
  {
    id: 'gal_5',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsjmmwg5SLe6spVOTilurDWntUdICgVU6ObW5nGQgv-1v7Yi5o2t1KRnu5OwZ1BEo-s7s_3EiQDlKiT0jpcrK7YUORavYsL6U2HsNbxnzZcsbkkCWaAtcMmceQcBXEdLCjfi5LZdEHNa32T6e_-CwrusP_QTcGQ9z3t_JDKMC9K28p90TYJoUCEviikxr1csrrYhXnmYhN9aWHaxxa3wZc2Nk7IxBlmG_1pqAzjwgkqNu5Xa5jBeMpvYStkMOidWUwiVZadYU2YaA',
    title: 'Physical Drill & Assembly Yard',
    category: 'sports',
    description: 'Large community yard promoting sportsmanship, core morning drills, and health training.',
    date: '2026-02-15'
  }
];

const DEFAULT_RESULTS: Result[] = [
  {
    id: 'res_1',
    studentId: 'usr_student',
    studentName: 'Rahul Verma',
    rollNumber: 'DB1001',
    hallTicketNumber: 'DBHT9901',
    class: 'Class 10',
    examName: 'Annual Board Assessment 2026',
    publishedDate: '2026-05-10',
    marks: [
      { subject: 'English Communication', marksObtained: 95, maxMarks: 100, grade: 'A1', remarks: 'Exceptional communication' },
      { subject: 'Mathematics (Advanced)', marksObtained: 98, maxMarks: 100, grade: 'A1', remarks: 'Remarkable analytical skill' },
      { subject: 'Physics & Lab Practice', marksObtained: 91, maxMarks: 100, grade: 'A1', remarks: 'Clear physical intuition' },
      { subject: 'Social Studies & Civics', marksObtained: 89, maxMarks: 100, grade: 'A2', remarks: 'Good historical grasp' },
      { subject: 'Computer Applications & Robotics', marksObtained: 96, maxMarks: 100, grade: 'A1', remarks: 'Outstanding tinkering project' }
    ],
    gpa: 9.6,
    overallGrade: 'A1',
    status: 'Pass'
  },
  {
    id: 'res_2',
    studentId: 'usr_student_s2',
    studentName: 'Sneha Reddy',
    rollNumber: 'DB1002',
    hallTicketNumber: 'DBHT9902',
    class: 'Class 10',
    examName: 'Annual Board Assessment 2026',
    publishedDate: '2026-05-10',
    marks: [
      { subject: 'English Communication', marksObtained: 88, maxMarks: 100, grade: 'A2', remarks: 'Well spoken' },
      { subject: 'Mathematics (Advanced)', marksObtained: 92, maxMarks: 100, grade: 'A1', remarks: 'Good logical speed' },
      { subject: 'Physics & Lab Practice', marksObtained: 87, maxMarks: 100, grade: 'A2', remarks: 'Sound experiments' },
      { subject: 'Social Studies & Civics', marksObtained: 90, maxMarks: 100, grade: 'A1', remarks: 'Strong essays' },
      { subject: 'Computer Applications & Robotics', marksObtained: 85, maxMarks: 100, grade: 'B1', remarks: 'Solid coding skills' }
    ],
    gpa: 8.8,
    overallGrade: 'A2',
    status: 'Pass'
  }
];

const DEFAULT_HOMEWORK: Homework[] = [
  {
    id: 'hw_1',
    class: 'Class 10',
    subject: 'Physics',
    title: 'Light and Lens Formulas',
    description: 'Solve textbook exercises 4.1 to 4.10. Diagrammatically trace convex lens focal lengths for object positions O, F, 2F. Maintain neatness in lab records.',
    assignedDate: '2026-05-18',
    dueDate: '2026-05-23',
    assignedBy: 'Mrs. Srividya Rao'
  },
  {
    id: 'hw_2',
    class: 'Class 10',
    subject: 'Mathematics',
    title: 'Quadratic Equations Worksheet',
    description: 'Submit proof derivations for standard algebraic roots, and solve the 15 equations loaded in your worksheets. Work out methods step-by-step.',
    assignedDate: '2026-05-17',
    dueDate: '2026-05-22',
    assignedBy: 'Mrs. Srividya Rao'
  }
];

const DEFAULT_ATTENDANCE: Attendance[] = [
  {
    studentId: 'usr_student',
    class: 'Class 10',
    records: {
      '2026-05-20': 'Present',
      '2026-05-19': 'Present',
      '2026-05-18': 'Present',
      '2026-05-15': 'Absent', // Sick leave
      '2026-05-14': 'Present',
      '2026-05-13': 'Present',
      '2026-05-12': 'Present',
      '2026-05-11': 'Present',
      '2026-05-08': 'On Leave',
      '2026-05-07': 'Present'
    },
    overallPercentage: 88.5
  }
];

const DEFAULT_ADMISSIONS: Admission[] = [
  {
    id: 'adm_1',
    studentName: 'Aarav Sharma',
    parentName: 'Kapil Sharma',
    phone: '+91 99887 76655',
    email: 'kapil.sharma@example.com',
    classApplyingFor: 'Class 11 - IIT Foundation',
    address: 'Vidyadharapuram, Vijayawada - 520012',
    message: 'Seeking admission for my son for class XI. He secured 95% in Class X and wants to specialize in Mathematics, Physics, and JEE Foundation stream.',
    status: 'Pending',
    submittedAt: '2026-05-19T10:30:00Z'
  },
  {
    id: 'adm_2',
    studentName: 'Nisha Pillai',
    parentName: 'Girish Pillai',
    phone: '+91 88776 65544',
    email: 'girish.pillai@example.com',
    classApplyingFor: 'Class 1',
    address: 'Labbipet, Vijayawada - 520010',
    message: 'Looking for a structured CBSE school environment with a good child-centered, activity-based methodology.',
    status: 'Approved',
    submittedAt: '2026-05-17T14:15:00Z'
  }
];

// Read from LocalStorage or seed defaults
function getData<T>(key: string, defaults: T): T {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(defaults));
    return defaults;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return defaults;
  }
}

function setData<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data));
}

// Data Providers
export const dbAPI = {
  // Authentication
  getUsers: () => getData<User[]>(STORAGE_KEYS.USERS, DEFAULT_USERS),
  getCurrentUser: () => {
    const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) as User : null;
  },
  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },
  login: (email: string, role: 'student' | 'teacher' | 'admin'): User | null => {
    const users = dbAPI.getUsers();
    // Simulate finding user or creating a mock user
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
    if (found) {
      dbAPI.setCurrentUser(found);
      return found;
    }
    // Fallback: auto-create if it matches our demo accounts to keep login extremely seamless!
    const fallbackUser = DEFAULT_USERS.find(du => du.email === email && du.role === role);
    if (fallbackUser) {
      const currentUsers = dbAPI.getUsers();
      currentUsers.push(fallbackUser);
      setData(STORAGE_KEYS.USERS, currentUsers);
      dbAPI.setCurrentUser(fallbackUser);
      return fallbackUser;
    }
    return null;
  },

  // Notices
  getNotices: () => getData<Notice[]>(STORAGE_KEYS.NOTICES, DEFAULT_NOTICES),
  addNotice: (notice: Omit<Notice, 'id' | 'date'>) => {
    const list = dbAPI.getNotices();
    const newNotice: Notice = {
      ...notice,
      id: 'not_' + Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    list.unshift(newNotice);
    setData(STORAGE_KEYS.NOTICES, list);
    return newNotice;
  },
  deleteNotice: (id: string) => {
    const list = dbAPI.getNotices();
    const updated = list.filter(n => n.id !== id);
    setData(STORAGE_KEYS.NOTICES, updated);
  },

  // Gallery
  getGallery: () => getData<GalleryImage[]>(STORAGE_KEYS.GALLERY, DEFAULT_GALLERY),
  addGalleryImage: (img: Omit<GalleryImage, 'id' | 'date'>) => {
    const list = dbAPI.getGallery();
    const newImg: GalleryImage = {
      ...img,
      id: 'gal_' + Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    list.unshift(newImg);
    setData(STORAGE_KEYS.GALLERY, list);
    return newImg;
  },
  deleteGalleryImage: (id: string) => {
    const list = dbAPI.getGallery();
    const updated = list.filter(g => g.id !== id);
    setData(STORAGE_KEYS.GALLERY, updated);
  },

  // Results Search
  getResults: () => getData<Result[]>(STORAGE_KEYS.RESULTS, DEFAULT_RESULTS),
  searchResult: (hallTicket: string): Result | null => {
    const results = dbAPI.getResults();
    return results.find(r => r.hallTicketNumber.toUpperCase() === hallTicket.trim().toUpperCase()) || null;
  },
  addResult: (res: Omit<Result, 'id' | 'publishedDate'>) => {
    const list = dbAPI.getResults();
    const newRes: Result = {
      ...res,
      id: 'res_' + Date.now(),
      publishedDate: new Date().toISOString().split('T')[0]
    };
    list.push(newRes);
    setData(STORAGE_KEYS.RESULTS, list);
    return newRes;
  },
  deleteResult: (id: string) => {
    const list = dbAPI.getResults();
    const updated = list.filter(r => r.id !== id);
    setData(STORAGE_KEYS.RESULTS, updated);
  },

  // Homework
  getHomework: () => getData<Homework[]>(STORAGE_KEYS.HOMEWORK, DEFAULT_HOMEWORK),
  addHomework: (hw: Omit<Homework, 'id' | 'assignedDate'>) => {
    const list = dbAPI.getHomework();
    const newHw: Homework = {
      ...hw,
      id: 'hw_' + Date.now(),
      assignedDate: new Date().toISOString().split('T')[0]
    };
    list.unshift(newHw);
    setData(STORAGE_KEYS.HOMEWORK, list);
    return newHw;
  },
  deleteHomework: (id: string) => {
    const list = dbAPI.getHomework();
    const updated = list.filter(h => h.id !== id);
    setData(STORAGE_KEYS.HOMEWORK, updated);
  },

  // Attendance
  getAttendance: () => getData<Attendance[]>(STORAGE_KEYS.ATTENDANCE, DEFAULT_ATTENDANCE),
  updateAttendance: (studentId: string, classApplied: string, date: string, status: 'Present' | 'Absent' | 'On Leave') => {
    const list = dbAPI.getAttendance();
    const index = list.findIndex(a => a.studentId === studentId);
    if (index !== -1) {
      list[index].records[date] = status;
      // Recalculate percentage
      const vals = Object.values(list[index].records);
      const presents = vals.filter(v => v === 'Present').length;
      list[index].overallPercentage = Math.round((presents / vals.length) * 100);
    } else {
      list.push({
        studentId,
        class: classApplied,
        records: { [date]: status },
        overallPercentage: status === 'Present' ? 100 : 0
      });
    }
    setData(STORAGE_KEYS.ATTENDANCE, list);
  },

  // Admissions Form
  getAdmissions: () => getData<Admission[]>(STORAGE_KEYS.ADMISSIONS, DEFAULT_ADMISSIONS),
  submitAdmission: (adm: Omit<Admission, 'id' | 'status' | 'submittedAt'>) => {
    const list = dbAPI.getAdmissions();
    const newAdm: Admission = {
      ...adm,
      id: 'adm_' + Date.now(),
      status: 'Pending',
      submittedAt: new Date().toISOString()
    };
    list.unshift(newAdm);
    setData(STORAGE_KEYS.ADMISSIONS, list);
    return newAdm;
  },
  updateAdmissionStatus: (id: string, status: 'Approved' | 'Rejected') => {
    const list = dbAPI.getAdmissions();
    const updated = list.map(a => a.id === id ? { ...a, status } : a);
    setData(STORAGE_KEYS.ADMISSIONS, updated);
  },
  deleteAdmission: (id: string) => {
    const list = dbAPI.getAdmissions();
    const updated = list.filter(a => a.id !== id);
    setData(STORAGE_KEYS.ADMISSIONS, updated);
  }
};
