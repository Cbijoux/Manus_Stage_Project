export type AttendanceStatus = "Prezante" | "An reta" | "Absans" | "Eskize";

export type Student = {
  id: string;
  name: string;
  email: string;
  phone: string;
  guardian: string;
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
export type Grade = { id: string; studentId: string; subject: string; score: number; term: string; date: string };
export type Payment = { id: string; studentId: string; amount: number; paidOn: string; method: string; reference: string };

export type SchoolData = {
  students: Student[];
  classes: SchoolClass[];
  departments: Department[];
  attendance: Attendance[];
  grades: Grade[];
  payments: Payment[];
};

const STORAGE_KEY = "edukont.school-data.v1";
const today = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};
const makeId = (prefix: string) => `${prefix}-${globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;

const demoStudents: Student[] = [
  { id: "stu-1001", name: "Maya Jean-Baptiste", email: "maya.jean-baptiste@demo.ht", phone: "+509 37 00 10 01", guardian: "Nadine Jean-Baptiste", classId: "cls-7a", departmentId: "dep-science", enrolledOn: "2025-09-04", totalFee: 28000 },
  { id: "stu-1002", name: "Samuel Pierre-Louis", email: "samuel.pierre-louis@demo.ht", phone: "+509 37 00 10 02", guardian: "Jean Pierre-Louis", classId: "cls-ns2", departmentId: "dep-humanities", enrolledOn: "2025-09-05", totalFee: 28000 },
  { id: "stu-1003", name: "Esther Joseph", email: "esther.joseph@demo.ht", phone: "+509 37 00 10 03", guardian: "Rose Joseph", classId: "cls-8b", departmentId: "dep-science", enrolledOn: "2025-09-06", totalFee: 28000 },
  { id: "stu-1004", name: "David Saint-Fleur", email: "david.saint-fleur@demo.ht", phone: "+509 37 00 10 04", guardian: "Luc Saint-Fleur", classId: "cls-ns3", departmentId: "dep-humanities", enrolledOn: "2025-09-08", totalFee: 30000 },
  { id: "stu-1005", name: "Naïka Charles", email: "naika.charles@demo.ht", phone: "+509 37 00 10 05", guardian: "Micheline Charles", classId: "cls-l1", departmentId: "dep-management", enrolledOn: "2025-09-09", totalFee: 42000 },
  { id: "stu-1006", name: "Enzo Michel", email: "enzo.michel@demo.ht", phone: "+509 37 00 10 06", guardian: "Paul Michel", classId: "cls-7a", departmentId: "dep-science", enrolledOn: "2025-09-10", totalFee: 28000 },
  { id: "stu-1007", name: "Ruth André", email: "ruth.andre@demo.ht", phone: "+509 37 00 10 07", guardian: "Judith André", classId: "cls-8b", departmentId: "dep-science", enrolledOn: "2025-09-11", totalFee: 28000 },
  { id: "stu-1008", name: "Kenny Augustin", email: "kenny.augustin@demo.ht", phone: "+509 37 00 10 08", guardian: "Samuel Augustin", classId: "cls-ns2", departmentId: "dep-humanities", enrolledOn: "2025-09-12", totalFee: 28000 },
  { id: "stu-1009", name: "Roseline Noël", email: "roseline.noel@demo.ht", phone: "+509 37 00 10 09", guardian: "Marie Noël", classId: "cls-ns3", departmentId: "dep-humanities", enrolledOn: "2025-09-13", totalFee: 30000 },
  { id: "stu-1010", name: "Jude François", email: "jude.francois@demo.ht", phone: "+509 37 00 10 10", guardian: "Mireille François", classId: "cls-l1", departmentId: "dep-management", enrolledOn: "2025-09-15", totalFee: 42000 },
  { id: "stu-1011", name: "Lina Dorsainvil", email: "lina.dorsainvil@demo.ht", phone: "+509 37 00 10 11", guardian: "Emmanuel Dorsainvil", classId: "cls-7a", departmentId: "dep-science", enrolledOn: "2025-09-16", totalFee: 28000 },
  { id: "stu-1012", name: "Fabiola Paul", email: "fabiola.paul@demo.ht", phone: "+509 37 00 10 12", guardian: "Marlène Paul", classId: "cls-8b", departmentId: "dep-science", enrolledOn: "2025-09-17", totalFee: 28000 },
];

export function createDemoData(): SchoolData {
  const day = today();
  return {
    students: demoStudents.map((student) => ({ ...student })),
    departments: [
      { id: "dep-science", name: "Syans ak Matematik", head: "Prof. Carline Étienne" },
      { id: "dep-humanities", name: "Syans imèn ak Lèt", head: "Prof. Wilner Joseph" },
      { id: "dep-management", name: "Jesyon ak Ekonomi", head: "Prof. Nadia Charles" },
    ],
    classes: [
      { id: "cls-7a", name: "7e Ane A", departmentId: "dep-science", teacher: "M. Laurent", room: "Sal 04" },
      { id: "cls-8b", name: "8e Ane B", departmentId: "dep-science", teacher: "Mme Pierre", room: "Sal 06" },
      { id: "cls-ns2", name: "NS2", departmentId: "dep-humanities", teacher: "M. Joseph", room: "Sal 09" },
      { id: "cls-ns3", name: "NS3", departmentId: "dep-humanities", teacher: "Mme Louis", room: "Sal 11" },
      { id: "cls-l1", name: "Lisans 1 — Jesyon", departmentId: "dep-management", teacher: "Prof. Charles", room: "Blòk B · 2" },
    ],
    attendance: demoStudents.map((student, index) => ({
      id: `att-demo-${index}`,
      studentId: student.id,
      date: day,
      status: index === 8 ? "Absans" : index === 5 ? "An reta" : "Prezante",
    })),
    grades: [
      { id: "gr-01", studentId: "stu-1001", subject: "Matematik", score: 88, term: "1e Trimès", date: "2026-11-11" },
      { id: "gr-02", studentId: "stu-1002", subject: "Istwa", score: 92, term: "1e Trimès", date: "2026-11-12" },
      { id: "gr-03", studentId: "stu-1003", subject: "Syans natirèl", score: 76, term: "1e Trimès", date: "2026-11-12" },
      { id: "gr-04", studentId: "stu-1004", subject: "Kreyòl", score: 84, term: "1e Trimès", date: "2026-11-13" },
      { id: "gr-05", studentId: "stu-1005", subject: "Kontablite", score: 94, term: "1e Trimès", date: "2026-11-13" },
      { id: "gr-06", studentId: "stu-1006", subject: "Matematik", score: 72, term: "1e Trimès", date: "2026-11-14" },
      { id: "gr-07", studentId: "stu-1007", subject: "Syans natirèl", score: 89, term: "1e Trimès", date: "2026-11-14" },
      { id: "gr-08", studentId: "stu-1008", subject: "Istwa", score: 81, term: "1e Trimès", date: "2026-11-15" },
      { id: "gr-09", studentId: "stu-1009", subject: "Kreyòl", score: 77, term: "1e Trimès", date: "2026-11-16" },
      { id: "gr-10", studentId: "stu-1010", subject: "Kontablite", score: 91, term: "1e Trimès", date: "2026-11-16" },
      { id: "gr-11", studentId: "stu-1011", subject: "Matematik", score: 86, term: "1e Trimès", date: "2026-11-17" },
      { id: "gr-12", studentId: "stu-1012", subject: "Syans natirèl", score: 83, term: "1e Trimès", date: "2026-11-17" },
    ],
    payments: [
      { id: "pay-01", studentId: "stu-1001", amount: 20000, paidOn: "2026-11-03", method: "MonCash", reference: "EK-2401" },
      { id: "pay-02", studentId: "stu-1002", amount: 28000, paidOn: "2026-11-04", method: "Lajan kach", reference: "EK-2402" },
      { id: "pay-03", studentId: "stu-1003", amount: 18000, paidOn: "2026-11-05", method: "Transfè", reference: "EK-2403" },
      { id: "pay-04", studentId: "stu-1004", amount: 30000, paidOn: "2026-11-05", method: "MonCash", reference: "EK-2404" },
      { id: "pay-05", studentId: "stu-1005", amount: 30000, paidOn: "2026-11-06", method: "Lajan kach", reference: "EK-2405" },
      { id: "pay-06", studentId: "stu-1006", amount: 14000, paidOn: "2026-11-07", method: "Transfè", reference: "EK-2406" },
      { id: "pay-07", studentId: "stu-1007", amount: 28000, paidOn: "2026-11-08", method: "MonCash", reference: "EK-2407" },
      { id: "pay-08", studentId: "stu-1008", amount: 20000, paidOn: "2026-11-09", method: "Lajan kach", reference: "EK-2408" },
      { id: "pay-09", studentId: "stu-1009", amount: 15000, paidOn: "2026-11-10", method: "Transfè", reference: "EK-2409" },
      { id: "pay-10", studentId: "stu-1010", amount: 42000, paidOn: "2026-11-11", method: "MonCash", reference: "EK-2410" },
    ],
  };
}

export function readSchoolData(): SchoolData {
  if (typeof window === "undefined") return createDemoData();
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as SchoolData;
      if (Array.isArray(parsed.students) && Array.isArray(parsed.classes) && Array.isArray(parsed.departments)) return parsed;
    }
  } catch {
    // A blocked or malformed browser-storage entry should never prevent the demo from opening.
  }
  return createDemoData();
}

export function writeSchoolData(data: SchoolData) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export { makeId, today };
