export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  username: string;
  profileImage?: string;
  // Role-specific optional details
  studentDetails?: {
    rollNumber: string;
    class: string;
    parentName: string;
    phone: string;
    address: string;
  };
  teacherDetails?: {
    employeeId: string;
    subjects: string[];
    classTeacherOf?: string;
  };
}

export type EventCategory = 'academic' | 'sports' | 'campus' | 'celebration' | 'innovation';

export interface GalleryImage {
  id: string;
  imageUrl: string;
  title: string;
  category: EventCategory;
  description: string;
  date: string;
}

export interface Notice {
  id: string;
  title: string;
  category: 'general' | 'exam' | 'event' | 'academic';
  content: string;
  date: string;
  postedBy: string;
  pdfUrl?: string; // Suffix of downloadable material
  isImportant?: boolean;
}

export interface Homework {
  id: string;
  class: string;
  subject: string;
  title: string;
  description: string;
  assignedDate: string;
  dueDate: string;
  assignedBy: string;
}

export interface SubjectMarks {
  subject: string;
  marksObtained: number;
  maxMarks: number;
  grade: string;
  remarks: string;
}

export interface Result {
  id: string; // Document ID / Result record ID
  studentId: string;
  studentName: string;
  rollNumber: string;
  hallTicketNumber: string;
  class: string;
  examName: string; // e.g., "Annual Examinations 2026", "Mid-Term Exams"
  publishedDate: string;
  marks: SubjectMarks[];
  gpa: number;
  overallGrade: string;
  status: 'Pass' | 'Fail';
}

export interface AttendanceRecord {
  date: string;
  status: 'Present' | 'Absent' | 'On Leave';
  remarks?: string;
}

export interface Attendance {
  studentId: string;
  class: string;
  records: { [date: string]: 'Present' | 'Absent' | 'On Leave' };
  overallPercentage: number;
}

export interface Admission {
  id: string;
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  classApplyingFor: string;
  address: string;
  message: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedAt: string;
}
