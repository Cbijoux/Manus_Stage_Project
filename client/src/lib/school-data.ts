export type AttendanceStatus = "Prezante" | "An reta" | "Absans" | "Eskize";
export type StudentGender = "female" | "male" | "unspecified";

export type Student = {
  id: string;
  name: string;
  email: string;
  phone: string;
  guardian: string;
  guardianEmail: string;
  guardianEmailVerified: boolean;
  studentEmailVerified: boolean;
  dateOfBirth: string | null;
  gender: StudentGender;
  classId: string;
  departmentId: string;
  enrolledOn: string;
  totalFee: number;
};

export type SchoolClass = {
  id: string;
  name: string;
  departmentId: string;
  teacher: string;
  room: string;
};

export type Department = { id: string; name: string; head: string };
export type Attendance = { id: string; studentId: string; date: string; status: AttendanceStatus };
export type Grade = { id: string; studentId: string; subject: string; score: number; maxScore: number; term: string; schoolYear: string; date: string };
export type PhysicalPaymentMethod = "Lekòl (fich fizik)" | "Bank (fich fizik)";
export type Payment = { id: string; studentId: string; amount: number; paidOn: string; method: string; reference: string };
export type PaymentInput = Omit<Payment, "id" | "method"> & { method: PhysicalPaymentMethod };
export type Staff = { id: string; name: string; title: string; email: string; phone: string; department: string };
export type TeacherAssignment = { id: string; teacherEmail: string; classId: string; subject: string; assignedByEmail: string; createdAt: Date | string };
export type AnnualOutcome = "admis" | "maintenu" | "admis_ailleurs" | "maintenu_ailleurs";
export type StudentAnnualOutcome = { id: string; studentId: string; schoolYear: string; outcome: AnnualOutcome; decidedByEmail: string; updatedAt: Date | string };

export type SchoolData = {
  students: Student[];
  classes: SchoolClass[];
  departments: Department[];
  attendance: Attendance[];
  grades: Grade[];
  payments: Payment[];
  staff: Staff[];
  teacherAssignments: TeacherAssignment[];
  annualOutcomes: StudentAnnualOutcome[];
};

export function emptySchoolData(): SchoolData {
  return { students: [], classes: [], departments: [], attendance: [], grades: [], payments: [], staff: [], teacherAssignments: [], annualOutcomes: [] };
}

export const today = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

export const makeId = (prefix: string) => `${prefix}-${globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;
