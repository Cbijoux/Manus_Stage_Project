import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  AlertCircle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Banknote,
  BookOpen,
  BookMarked,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  ClipboardCheck,
  ClipboardList,
  Clock3,
  CreditCard,
  Pencil,
  Trash2,
  Download,
  FileSpreadsheet,
  GraduationCap,
  Image,
  Layers3,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  MoreHorizontal,
  NotebookPen,
  Plus,
  Search,
  SlidersHorizontal,
  TrendingUp,
  UsersRound,
  WalletCards,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import StudentForm from "@/components/school/StudentForm";
import StaffForm from "@/components/school/StaffForm";
import AdmissionApplicationsAdmin from "@/components/school/AdmissionApplicationsAdmin";
import ParentFeedbackAdmin from "@/components/school/ParentFeedbackAdmin";
import SchoolGalleryAdmin from "@/components/school/SchoolGalleryAdmin";
import TeacherAssignmentsAdmin from "@/components/school/TeacherAssignmentsAdmin";
import AnnualOutcomesAdmin from "@/components/school/AnnualOutcomesAdmin";
import { fromFrench, LanguageContext, tr, useLanguage, type Language } from "@/lib/language";
import {
  today,
  type AttendanceStatus,
  type Department,
  type Grade,
  type Payment,
  type PaymentInput,
  type PhysicalPaymentMethod,
  type SchoolClass,
  type SchoolData,
  type Staff,
  type Student,
} from "@/lib/school-data";
import { trpc } from "@/lib/trpc";
import { calculateAnnualAverage, calculateTermAverages, SCHOOL_TERMS, subjectsForClassName } from "@shared/grades";

type PageId = "overview" | "students" | "classes" | "attendance" | "grades" | "payments" | "staff" | "gallery" | "feedback" | "admissions";
type ModalId = "student" | "class" | "department" | "grade" | "payment" | "staff" | null;

const navigation: { id: PageId; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Apèsi sou lekòl la", icon: LayoutDashboard },
  { id: "students", label: "Elèv yo", icon: UsersRound },
  { id: "classes", label: "Klas ak depatman", icon: BookOpen },
  { id: "attendance", label: "Prezans", icon: ClipboardCheck },
  { id: "grades", label: "Nòt ak rezilta", icon: NotebookPen },
  { id: "payments", label: "Peman ak frè", icon: WalletCards },
  { id: "staff", label: "Pèsonèl", icon: UsersRound },
  { id: "gallery", label: "Galri foto", icon: Image },
  { id: "feedback", label: "Fidbak paran prive", icon: MessageSquareText },
  { id: "admissions", label: "Demann admisyon", icon: ClipboardList },
];

const titles: Record<PageId, { title: string; subtitle: string }> = {
  overview: { title: "Apèsi sou lekòl la", subtitle: "Men yon ti kout je sou sa k ap pase nan enstitisyon an." },
  students: { title: "Elèv yo", subtitle: "Jwenn dosye, mete enfòmasyon ajou, oswa enskri nouvo elèv." },
  classes: { title: "Klas ak depatman", subtitle: "Òganize estrikti akademik la nan yon sèl espas." },
  attendance: { title: "Swivi prezans", subtitle: "Make prezans epi suiv reta ak absans chak jou." },
  grades: { title: "Nòt ak rezilta", subtitle: "Swiv pwogrè akademik selon elèv, klas ak matyè." },
  payments: { title: "Peman ak frè", subtitle: "Gade resi ki antre ak balans ki poko regle." },
  staff: { title: "Pèsonèl", subtitle: "Jere dosye pèsonèl administratif ak akademik lekòl la." },
  gallery: { title: "Galri foto", subtitle: "Telechaje ak modere foto sèlman apre konfimasyon konsantman ekri." },
  feedback: { title: "Fidbak paran prive", subtitle: "Li mesaj paran verifye yo nan bwat admin prive a." },
  admissions: { title: "Demann admisyon", subtitle: "Revize demann paran yo epi pran yon desizyon san kreye fich elèv otomatikman." },
};

const money = (value: number) => `${Math.round(value).toLocaleString("fr-FR")} Gdes`;
const currentSchoolYear = () => {
  const year = new Date().getFullYear();
  return `${year}-${year + 1}`;
};
const shortDate = (value: string, language: Language = "ht") => {
  if (!value) return "—";
  const [year, month, day] = value.split("-").map(Number);
  const months = language === "fr" ? ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."] : ["janv.", "fev.", "mas", "avr.", "me", "jen", "jiyè", "out", "sept.", "okt.", "nov.", "des."];
  return `${day} ${months[(month || 1) - 1]} ${year}`;
};
const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
const byId = <T extends { id: string }>(items: T[], id: string) => items.find((item) => item.id === id);
const classNameFor = (student: Student, classes: SchoolClass[], language: Language = "ht") => tr(language, byId(classes, student.classId)?.name ?? "San klas");
const departmentNameFor = (student: Student, departments: Department[], language: Language = "ht") => tr(language, byId(departments, student.departmentId)?.name ?? "San depatman");
const paidFor = (studentId: string, payments: Payment[]) => payments.filter((payment) => payment.studentId === studentId).reduce((sum, payment) => sum + payment.amount, 0);
const outstandingFor = (student: Student, payments: Payment[]) => Math.max(0, student.totalFee - paidFor(student.id, payments));
const getTodayLabel = (language: Language) => {
  const now = new Date();
  const week = language === "fr" ? ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"] : ["Dimanch", "Lendi", "Madi", "Mèkredi", "Jedi", "Vandredi", "Samdi"];
  const months = language === "fr" ? ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"] : ["janvye", "fevriye", "mas", "avril", "me", "jen", "jiyè", "out", "septanm", "oktòb", "novanm", "desanm"];
  return `${week[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
};

function Modal({ title, description, onClose, children, wide = false }: { title: string; description?: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const language = useLanguage();
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className={`modal-card${wide ? " modal-wide" : ""}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div className="modal-head">
          <div><h2 id="dialog-title">{title}</h2>{description && <p>{description}</p>}</div>
          <button className="icon-button" type="button" aria-label={tr(language, "Fèmen fenèt la")} onClick={onClose}><X size={19} /></button>
        </div>
        <div className="modal-body">{children}</div>
      </section>
    </div>
  );
}

function StudentAvatar({ name, seed = 0, size = "normal" }: { name: string; seed?: number; size?: "normal" | "small" }) {
  return <span className={`student-avatar avatar-tone-${Math.abs(seed) % 6}${size === "small" ? " avatar-small" : ""}`} aria-hidden="true">{initials(name)}</span>;
}

function SectionTitle({ eyebrow, title, description, children }: { eyebrow?: string; title: string; description?: string; children?: ReactNode }) {
  return <div className="section-title-row"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description && <p>{description}</p>}</div>{children && <div className="section-actions">{children}</div>}</div>;
}

function StatusPill({ status }: { status: string }) {
  const language = useLanguage();
  const tone = status === "Prezante" || status === "Peye nèt" || status === "Bon" ? "positive" : status === "An reta" || status === "Pasyèl" || status === "Mwayen" ? "warning" : status === "Absans" || status === "Poko peye" || status === "An reta nan peman" ? "negative" : "neutral";
  return <span className={`status-pill status-${tone}`}><span className="status-dot" />{tr(language, status)}</span>;
}

function StatCard({ icon: Icon, label, value, hint, tone, trend }: { icon: LucideIcon; label: string; value: string; hint: string; tone: string; trend?: "up" | "down" }) {
  const language = useLanguage();
  return <article className="stat-card">
    <div className="stat-top"><span className={`stat-icon stat-${tone}`}><Icon size={19} strokeWidth={2.1} /></span><span className="icon-button tiny-icon" aria-hidden="true"><MoreHorizontal size={18} /></span></div>
    <p className="stat-label">{label}</p><div className="stat-value">{value}</div>
    <p className="stat-hint">{trend && (trend === "down" ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />)}<span>{hint}</span></p>
  </article>;
}

function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <div className="empty-state"><span><FileSpreadsheet size={22} /></span><strong>{title}</strong><p>{detail}</p></div>;
}

function ActivityItem({ kind, name, detail, date, amount, seed }: { kind: "payment" | "grade" | "student"; name: string; detail: string; date: string; amount?: string; seed: number }) {
  const language = useLanguage();
  const Icon = kind === "payment" ? CreditCard : kind === "grade" ? BookMarked : GraduationCap;
  return <div className="activity-item"><span className={`activity-kind activity-${kind}`}><Icon size={16} /></span><div className="activity-copy"><strong>{name}</strong><span>{detail}</span></div><div className="activity-meta">{amount && <b>{amount}</b>}<time>{shortDate(date, language)}</time></div><span className="sr-only">{seed}</span></div>;
}

function GradeForm({ students, classes, initialGrade, onSave, onDelete, onCancel }: { students: Student[]; classes: SchoolClass[]; initialGrade?: Grade | null; onSave: (grade: Omit<Grade, "id" | "maxScore"> & { maxScore: 10 | 100 }) => void; onDelete?: () => void; onCancel: () => void }) {
  const language = useLanguage();
  const [studentId, setStudentId] = useState(initialGrade?.studentId ?? students[0]?.id ?? "");
  const [subject, setSubject] = useState(initialGrade?.subject ?? "");
  const [score, setScore] = useState(String(initialGrade?.score ?? ""));
  const [term, setTerm] = useState(initialGrade?.term ?? "1e Trimès");
  const [schoolYear, setSchoolYear] = useState(initialGrade?.schoolYear ?? currentSchoolYear());
  const [date, setDate] = useState(initialGrade?.date ?? today());
  const [error, setError] = useState("");
  const maxScore: 10 | 100 = initialGrade?.maxScore === 100 ? 100 : 10;
  const className = classes.find(item => item.id === students.find(student => student.id === studentId)?.classId)?.name ?? "";
  const subjectOptions = subjectsForClassName(className);
  const visibleSubjects = initialGrade && !subjectOptions.includes(initialGrade.subject as never) ? [initialGrade.subject, ...subjectOptions] : subjectOptions;
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = Number(score);
    if (!studentId || !visibleSubjects.includes(subject as never) || value < 0 || value > maxScore || !Number.isInteger(value)) { setError(tr(language, `Antre yon nòt antye ant 0 ak ${maxScore}.`)); return; }
    if (!/^\d{4}-\d{4}$/.test(schoolYear) && !(initialGrade && schoolYear === "")) { setError(tr(language, "Antre ane lekòl la sou fòm AAAA-AAAA.")); return; }
    onSave({ studentId, subject: subject.trim(), score: value, maxScore, term, schoolYear, date });
  };
  return <form className="form-stack" onSubmit={submit}>
    <div className="form-grid">
      <label className="field-wrap field-span-2"><span>{tr(language, "Elèv")} <b>*</b></span><select className="field-input" required value={studentId} onChange={(e) => { const nextId = e.target.value; setStudentId(nextId); const nextClass = classes.find(item => item.id === students.find(student => student.id === nextId)?.classId)?.name ?? ""; const nextSubjects = subjectsForClassName(nextClass); setSubject(nextSubjects[0] ?? ""); }}>{students.map((student) => <option key={student.id} value={student.id}>{student.name}</option>)}</select></label>
      <label className="field-wrap"><span>{tr(language, "Matyè")} <b>*</b></span><select className="field-input" required disabled={!visibleSubjects.length} value={subject} onChange={(e) => setSubject(e.target.value)}><option value="">{tr(language, visibleSubjects.length ? "Chwazi matyè" : "Pa gen lis matyè pou nivo sa a")}</option>{visibleSubjects.map(item => <option key={item} value={item}>{tr(language, item)}</option>)}</select></label>
      <label className="field-wrap"><span>{tr(language, `Nòt sou ${maxScore}`)} <b>*</b></span><input className="field-input" required type="number" min="0" max={maxScore} step="1" value={score} onChange={(e) => setScore(e.target.value)} placeholder={maxScore === 10 ? "8" : "80"} /></label>
      <label className="field-wrap"><span>{tr(language, "Peryòd")}</span><select className="field-input" value={term} onChange={(e) => setTerm(e.target.value)}>{SCHOOL_TERMS.map(item => <option key={item} value={item}>{tr(language, item)}</option>)}{initialGrade && !SCHOOL_TERMS.includes(initialGrade.term as typeof SCHOOL_TERMS[number]) && <option value={initialGrade.term}>{tr(language, initialGrade.term)}</option>}</select></label>
      <label className="field-wrap"><span>{tr(language, "Ane lekòl la")}</span><input className="field-input" inputMode="numeric" value={schoolYear} onChange={event => setSchoolYear(event.target.value)} placeholder="2026-2027" />{initialGrade && !initialGrade.schoolYear && <small className="field-hint">{tr(language, "Nòt sa a pa gen ane lekòl make; ou ka kite li vid oswa ajoute ane ki kòrèk la.")}</small>}</label>
      <label className="field-wrap"><span>{tr(language, "Dat rezilta a")}</span><input className="field-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="modal-actions">{initialGrade && onDelete && <button className="button button-quiet" type="button" onClick={onDelete}><Trash2 size={16} />{tr(language, "Siprime nòt")}</button>}<button className="button button-quiet" type="button" onClick={onCancel}>{tr(language, "Anile")}</button><button className="button button-primary" type="submit">{tr(language, initialGrade ? "Sove chanjman" : "Anrejistre nòt")}</button></div>
  </form>;
}

function PaymentForm({ students, payments, initialStudentId, onSave, onCancel }: { students: Student[]; payments: Payment[]; initialStudentId?: string | null; onSave: (payment: PaymentInput) => void; onCancel: () => void }) {
  const language = useLanguage();
  const [studentId, setStudentId] = useState(initialStudentId ?? students[0]?.id ?? "");
  const [amount, setAmount] = useState("");
  const [paidOn, setPaidOn] = useState(today());
  const [method, setMethod] = useState<PhysicalPaymentMethod>("Lekòl (fich fizik)");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = Number(amount);
    if (!studentId || value <= 0 || !Number.isInteger(value)) { setError(tr(language, "Montan peman an dwe yon kantite antye ki pi gran pase zewo.")); return; }
    if (!reference.trim()) { setError(tr(language, "Antre nimewo fich oswa referans reyèl la.")); return; }
    onSave({ studentId, amount: value, paidOn, method, reference: reference.trim() });
  };
  return <form className="form-stack" onSubmit={submit}>
    <div className="form-grid">
      <label className="field-wrap field-span-2"><span>{tr(language, "Elèv")} <b>*</b></span><select className="field-input" required value={studentId} onChange={(e) => setStudentId(e.target.value)}>{students.map((student) => <option key={student.id} value={student.id}>{student.name} · {tr(language, "balans")} {money(outstandingFor(student, payments))}</option>)}</select></label>
      <label className="field-wrap"><span>{tr(language, "Montan resevwa (Gdes)")} <b>*</b></span><input className="field-input" type="number" required min="1" step="100" placeholder="5 000" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>
      <label className="field-wrap"><span>{tr(language, "Dat peman an")}</span><input className="field-input" type="date" value={paidOn} onChange={(e) => setPaidOn(e.target.value)} /></label>
      <label className="field-wrap"><span>{tr(language, "Mwayen peman")}</span><select className="field-input" value={method} onChange={(e) => { const value = e.target.value; if (value === "Lekòl (fich fizik)" || value === "Bank (fich fizik)") setMethod(value); }}><option value="Lekòl (fich fizik)">{tr(language, "Lekòl (fich fizik)")}</option><option value="Bank (fich fizik)">{tr(language, "Bank (fich fizik)")}</option></select></label>
      <label className="field-wrap"><span>{tr(language, "Nimewo fich lekòl la")} <b>*</b></span><input className="field-input" required value={reference} onChange={(e) => setReference(e.target.value)} placeholder={tr(language, "Antre nimewo ki sou fich la")} /></label>
      <p className="field-hint field-span-2">{tr(language, "Fanmi yo peye fizikman lekòl la oswa nan bank epi pote fich la. Anrejistre peman an sèlman apre ou fin verifye fich papye a.")}</p>
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="modal-actions"><button className="button button-quiet" type="button" onClick={onCancel}>{tr(language, "Anile")}</button><button className="button button-primary" type="submit">{tr(language, "Konfime peman")}</button></div>
  </form>;
}

export default function Home({ currentAdminEmail }: { currentAdminEmail: string }) {
  const schoolQuery = trpc.school.admin.getData.useQuery();
  const data: SchoolData = schoolQuery.data ?? { students: [], classes: [], departments: [], attendance: [], grades: [], payments: [], staff: [], teacherAssignments: [], annualOutcomes: [] };
  const utils = trpc.useUtils();
  const invalidateSchoolData = () => utils.school.admin.getData.invalidate();
  const mutationError = (error: { message: string }) => toast.error(tr(language, "Pa t kapab sove chanjman an.") + ` ${error.message}`);
  const saveStudentMutation = trpc.school.admin.saveStudent.useMutation({ onSuccess: invalidateSchoolData, onError: mutationError });
  const createClassMutation = trpc.school.admin.createClass.useMutation({ onSuccess: invalidateSchoolData, onError: mutationError });
  const createDepartmentMutation = trpc.school.admin.createDepartment.useMutation({ onSuccess: invalidateSchoolData, onError: mutationError });
  const saveAttendanceMutation = trpc.school.admin.saveAttendance.useMutation({ onSuccess: invalidateSchoolData, onError: mutationError });
  const saveGradeMutation = trpc.school.admin.saveGrade.useMutation({ onSuccess: invalidateSchoolData, onError: mutationError });
  const deleteGradeMutation = trpc.school.admin.deleteGrade.useMutation({ onSuccess: invalidateSchoolData, onError: mutationError });
  const createPaymentMutation = trpc.school.admin.createPayment.useMutation({ onSuccess: invalidateSchoolData, onError: mutationError });
  const createStaffMutation = trpc.school.admin.createStaff.useMutation({ onSuccess: invalidateSchoolData, onError: mutationError });
  const updateStaffMutation = trpc.school.admin.updateStaff.useMutation({ onSuccess: invalidateSchoolData, onError: mutationError });
  const deleteStaffMutation = trpc.school.admin.deleteStaff.useMutation({ onSuccess: invalidateSchoolData, onError: mutationError });
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem("edukont.language") === "fr" ? "fr" : "ht"; } catch { return "ht"; }
  });
  const [page, setPage] = useState<PageId>("overview");
  const [modal, setModal] = useState<ModalId>(null);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editingGrade, setEditingGrade] = useState<Grade | null>(null);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
  const [paymentStudentId, setPaymentStudentId] = useState<string | null>(null);
  const [detailStudentId, setDetailStudentId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [attendanceDate, setAttendanceDate] = useState(today());
  const [gradeTerm, setGradeTerm] = useState<(typeof SCHOOL_TERMS)[number]>(SCHOOL_TERMS[0]);
  const [gradeSchoolYear, setGradeSchoolYear] = useState(currentSchoolYear());

  const txt = (text: string) => tr(language, text);

  useEffect(() => {
    try { localStorage.setItem("edukont.language", language); } catch { /* Keep the in-memory language if storage is unavailable. */ }
    document.documentElement.lang = language;
    document.title = language === "fr" ? "CEBB — Gestion scolaire | EduKont" : "CEBB — Jesyon lekòl | EduKont";
    document.querySelector('meta[name="description"]')?.setAttribute("content", language === "fr"
      ? "EduKont, espace de gestion académique du Collège Évangélique Baptiste de Beaumont (CEBB) : élèves, classes, présences, notes et paiements."
      : "EduKont se espas jesyon akademik Collège Évangélique Baptiste de Beaumont (CEBB): elèv, klas, prezans, nòt ak peman.");
  }, [language]);

  const currentTitle = titles[page];
  const schoolClassName = (student: Student) => classNameFor(student, data.classes, language);
  const departmentLabel = (student: Student) => departmentNameFor(student, data.departments, language);
  const dateLabel = (value: string) => shortDate(value, language);
  const todayAttendance = data.attendance.filter((item) => item.date === today());
  const attendanceRate = todayAttendance.length ? Math.round((todayAttendance.filter((item) => item.status === "Prezante" || item.status === "An reta").length / todayAttendance.length) * 100) : null;
  const annualAverage = calculateAnnualAverage(data.grades, gradeSchoolYear);
  const averageGrade = annualAverage === null ? "—" : annualAverage.toFixed(1);
  const termGrades = data.grades.filter(grade => grade.term === gradeTerm && grade.schoolYear === gradeSchoolYear);
  const termSummary = calculateTermAverages(termGrades);
  const availableSchoolYears = [...new Set([currentSchoolYear(), ...data.grades.map(grade => grade.schoolYear).filter(Boolean)])].sort().reverse();
  const collected = data.payments.reduce((sum, payment) => sum + payment.amount, 0);
  const totalOutstanding = data.students.reduce((sum, student) => sum + outstandingFor(student, data.payments), 0);
  const pendingStudents = data.students.filter((student) => outstandingFor(student, data.payments) > 0);
  const detailStudent = data.students.find((student) => student.id === detailStudentId) ?? null;

  const matchedStudents = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    if (!term) return [];
    return data.students.filter((student) => [student.name, student.email, schoolClassName(student), departmentLabel(student)].some((item) => item.toLocaleLowerCase().includes(term))).slice(0, 5);
  }, [search, data.students, data.classes, data.departments, language]);

  const openStudentForm = (student: Student | null = null) => { setEditingStudent(student); setModal("student"); };
  const openGradeForm = (grade: Grade | null = null) => { setEditingGrade(grade); setModal("grade"); };
  const closeModal = () => { setModal(null); setEditingStudent(null); setEditingGrade(null); setEditingStaff(null); setPaymentStudentId(null); };
  const goToPage = (nextPage: PageId) => { setPage(nextPage); setMobileMenuOpen(false); setShowSearchResults(false); };

  const saveStudent = (fields: Omit<Student, "id">) => {
    const clean = { ...fields, name: fields.name.trim(), email: fields.email.trim(), phone: fields.phone.trim(), guardian: fields.guardian.trim() };
    saveStudentMutation.mutate({ ...(editingStudent ? { id: editingStudent.id } : {}), student: clean }, { onSuccess: () => { toast.success(txt(editingStudent ? "Dosye elèv la ajou." : "Nouvo elèv la anrejistre.")); closeModal(); } });
  };

  const saveGrade = (fields: Omit<Grade, "id" | "maxScore"> & { maxScore: 10 | 100 }) => {
    saveGradeMutation.mutate({ ...(editingGrade ? { id: editingGrade.id } : {}), grade: fields }, { onSuccess: () => { toast.success(txt(editingGrade ? "Nòt la ajou." : "Nòt la anrejistre.")); closeModal(); } });
  };

  const deleteGrade = (grade: Grade) => {
    if (!window.confirm(txt("Konfime sipresyon nòt sa a? Mwayèn yo ap rekalkile."))) return;
    deleteGradeMutation.mutate({ id: grade.id }, { onSuccess: () => { toast.success(txt("Nòt la siprime.")); closeModal(); } });
  };

  const savePayment = (fields: PaymentInput) => {
    createPaymentMutation.mutate({ payment: fields }, { onSuccess: () => { toast.success(txt("Peman anrejistre apre verifikasyon fich la.")); closeModal(); } });
  };

  const saveAttendance = (studentId: string, status: AttendanceStatus | "") => { saveAttendanceMutation.mutate({ studentId, date: attendanceDate, status: status || null }); };

  const saveClass = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const schoolClass = { name: String(form.get("name")).trim(), departmentId: String(form.get("departmentId")), teacher: String(form.get("teacher")).trim(), room: String(form.get("room")).trim() };
    if (!schoolClass.name || !schoolClass.departmentId) return;
    createClassMutation.mutate(schoolClass, { onSuccess: () => { toast.success(txt("Nouvo klas la kreye.")); closeModal(); } });
  };

  const saveDepartment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const department = { name: String(form.get("name")).trim(), head: String(form.get("head")).trim() };
    if (!department.name) return;
    createDepartmentMutation.mutate(department, { onSuccess: () => { toast.success(txt("Depatman an ajoute.")); closeModal(); } });
  };

  const exportStudents = () => {
    const columns = ["Non", "Imèl", "Telefòn", "Klas", "Depatman", "Responsab", "Frè trimès (Gdes)"].map(txt);
    const rows = data.students.map((student) => [student.name, student.email, student.phone, schoolClassName(student), departmentLabel(student), student.guardian, String(student.totalFee)]);
    const csv = [columns, ...rows].map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "lis-elev-edukont.csv"; link.click(); URL.revokeObjectURL(url);
    toast.success(txt("Lis elèv la telechaje kòm CSV."));
  };

  const saveStaff = (fields: Omit<Staff, "id">) => {
    const staff = { ...fields, name: fields.name.trim(), title: fields.title.trim(), email: fields.email.trim(), phone: fields.phone.trim(), department: fields.department.trim() };
    const onSuccess = () => { toast.success(txt(editingStaff ? "Dosye pèsonèl la ajou." : "Dosye pèsonèl la ajoute.")); closeModal(); };
    if (editingStaff) updateStaffMutation.mutate({ id: editingStaff.id, staff }, { onSuccess }); else createStaffMutation.mutate({ staff }, { onSuccess });
  };
  const deleteStaff = (staff: Staff) => { if (!window.confirm(txt(`Efase dosye pèsonèl ${staff.name} la?`))) return; deleteStaffMutation.mutate({ id: staff.id }, { onSuccess: () => toast.success(txt("Dosye pèsonèl la efase.")) }); };
  const openStaffForm = (staff: Staff | null = null) => { setEditingStaff(staff); setModal("staff"); };

  const addPaymentForStudent = (student: Student) => {
    setDetailStudentId(null);
    setPaymentStudentId(student.id);
    setModal("payment");
  };

  const renderDashboard = () => {
    const recentPayments = [...data.payments].sort((a, b) => b.paidOn.localeCompare(a.paidOn)).slice(0, 4);
    const weekDays = Array.from({ length: 7 }, (_, index) => { const date = new Date(); date.setDate(date.getDate() - (6 - index)); const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; const records = data.attendance.filter((record) => record.date === key); const rate = records.length ? Math.round((records.filter((record) => record.status === "Prezante" || record.status === "An reta").length / records.length) * 100) : null; return { key, rate, label: new Intl.DateTimeFormat(language === "fr" ? "fr-FR" : "ht-HT", { weekday: "narrow" }).format(date) }; });
    const hasWeeklyAttendance = weekDays.some((day) => day.rate !== null);
    return <>
      <div className="welcome-row"><div><span className="eyebrow">{getTodayLabel(language)}</span><h2>{txt("Men sa k ap pase nan lekòl la")}<span className="welcome-period">.</span></h2><p>{txt("Yon vizyon klè pou ede ekip ou a rete sou bon chemen.")}</p></div><button className="button button-primary" onClick={() => openStudentForm()}><Plus size={17} />{txt("Enskri yon elèv")}</button></div>
      <div className="stats-grid">
        <StatCard icon={UsersRound} label={txt("Elèv ki anrejistre")} value={data.students.length.toLocaleString("fr-FR")} hint={txt("Dosye nan sistèm nan")} tone="green" />
        <StatCard icon={ClipboardCheck} label={txt("Prezans jodi a")} value={attendanceRate === null ? "—" : `${attendanceRate}%`} hint={`${todayAttendance.filter((item) => item.status === "Absans").length} ${txt("absans make jodi a")}`} tone="blue" />
        <StatCard icon={TrendingUp} label={txt("Mwayèn anyèl")} value={averageGrade === "—" ? averageGrade : `${averageGrade}/20`} hint={`${data.grades.length} ${txt("rezilta anrejistre")}`} tone="orange" />
        <StatCard icon={Banknote} label={txt("Peman resevwa")} value={money(collected)} hint={`${pendingStudents.length} ${txt("elèv gen balans")}`} tone="violet" />
      </div>
      <div className="dashboard-columns">
        <section className="panel attendance-panel">
          <div className="panel-heading"><div><span className="eyebrow">{txt("Patisipasyon")}</span><h3>{txt("Prezans semèn sa a")}</h3><p>{txt("Elèv ki la oswa ki rive anreta")}</p></div><button className="select-compact" onClick={() => goToPage("attendance")}>{txt("Semèn sa a")} <ChevronDown size={14} /></button></div>
          {hasWeeklyAttendance ? <><div className="chart-summary"><strong>{attendanceRate === null ? "—" : `${attendanceRate}%`}</strong><span className="trend-positive"><CalendarDays size={14} /> {txt("Done anrejistre pou semèn nan")}</span></div><div className="bar-chart" aria-label={txt("Prezans anrejistre pandan sèt dènye jou yo")}>{weekDays.map((day, index) => <div className="bar-column" key={day.key}><span className="bar-value">{day.rate === null ? "—" : `${day.rate}%`}</span><div className="bar-track"><i style={{ height: `${day.rate ?? 0}%` }} /></div><span className={`bar-label${index === 6 ? " bar-today" : ""}`}>{day.label}</span></div>)}</div><div className="chart-footnote"><span><i className="legend-dot" /> {txt("Prezans elèv yo")}</span><span><CalendarDays size={14} /> {txt("Sèt dènye jou yo")}</span></div></> : <EmptyState title={txt("Pa gen prezans anrejistre pou semèn nan")} detail={txt("Lè prezans lan anrejistre, rezime semèn nan ap parèt isit la.")} />}
        </section>
        <section className="panel dues-panel">
          <div className="panel-heading"><div><span className="eyebrow">{txt("Swivi finansye")}</span><h3>{txt("Balans pou regle")}</h3><p>{txt("Frè trimès ki poko peye nèt")}</p></div><span className="soft-count">{pendingStudents.length} {txt("elèv")}</span></div>
          <div className="dues-total"><strong>{money(totalOutstanding)}</strong><span>{txt("Rès total pou kolekte")}</span></div>
          <div className="due-list">{pendingStudents.slice(0, 4).map((student, index) => <button className="due-row" key={student.id} onClick={() => setDetailStudentId(student.id)}><StudentAvatar name={student.name} seed={index} size="small" /><span className="due-student"><strong>{student.name}</strong><small>{schoolClassName(student)}</small></span><b>{money(outstandingFor(student, data.payments))}</b><ChevronRight size={15} /></button>)}
            {!pendingStudents.length && <p className="inline-empty">{txt("Pa gen balans elèv pou montre.")}</p>}
          </div>
          <button className="text-link" onClick={() => goToPage("payments")}>{txt("Gade tout balans yo")} <ArrowRight size={15} /></button>
        </section>
      </div>
      <div className="dashboard-bottom">
        <section className="panel recent-panel"><div className="panel-heading"><div><span className="eyebrow">{txt("Aktivite")}</span><h3>{txt("Dènye peman yo")}</h3></div><button className="text-link" onClick={() => goToPage("payments")}>{txt("Tout resi yo")} <ArrowRight size={15} /></button></div>
          <div className="activity-list">{recentPayments.map((payment, index) => { const student = byId(data.students, payment.studentId); return student ? <ActivityItem key={payment.id} kind="payment" name={student.name} detail={`${txt(payment.method)} · ${payment.reference}`} date={payment.paidOn} amount={money(payment.amount)} seed={index} /> : null; })}{!recentPayments.length && <EmptyState title={txt("Pa gen peman poko")} detail={txt("Peman elèv yo ap parèt isit la.")} />}</div>
        </section>
        <section className="panel classes-glance"><div className="panel-heading"><div><span className="eyebrow">{txt("Òganizasyon")}</span><h3>{txt("Klas yo")}</h3></div><button className="icon-button" aria-label={txt("Gade tout klas yo")} onClick={() => goToPage("classes")}><ArrowRight size={17} /></button></div>
          <div className="class-glance-list">{data.classes.slice(0, 4).map((schoolClass, index) => <button className="class-glance-row" key={schoolClass.id} onClick={() => goToPage("classes")}><span className={`class-mark mark-${index % 4}`}><BookOpen size={16} /></span><span><strong>{txt(schoolClass.name)}</strong><small>{txt(byId(data.departments, schoolClass.departmentId)?.name ?? "Depatman")}</small></span><b>{data.students.filter((student) => student.classId === schoolClass.id).length} <small>{txt("elèv")}</small></b></button>)}</div>
        </section>
      </div>
    </>;
  };

  const renderStudents = () => {
    const term = search.trim().toLocaleLowerCase();
    const list = data.students.filter((student) => [student.name, student.email, student.phone, schoolClassName(student), departmentLabel(student)].some((value) => value.toLocaleLowerCase().includes(term)));
    return <>
      <SectionTitle eyebrow={txt("Anyè akademik")} title={txt("Tout elèv yo")} description={`${data.students.length} ${txt("dosye elèv nan sistèm nan.")}`}>
        <button className="button button-outline" onClick={exportStudents}><Download size={16} />{txt("Ekspòte CSV")}</button>
        <button className="button button-primary" onClick={() => openStudentForm()}><Plus size={17} />{txt("Nouvo elèv")}</button>
      </SectionTitle>
      <section className="panel table-panel"><div className="table-toolbar"><div className="table-toolbar-label"><UsersRound size={17} /><strong>{txt("Lis elèv la")}</strong><span className="count-badge">{list.length}</span></div><button className="button button-small button-outline" onClick={() => setSearch("")}><SlidersHorizontal size={15} />{txt("Retabli filtè")}</button></div>
        <div className="table-scroll"><table><thead><tr><th>{txt("NON ELÈV LA")}</th><th>{txt("KÒD DOSYE")}</th><th>{txt("KLAS / DEPATMAN")}</th><th>{txt("TELEFÒN")}</th><th>{txt("SITIYASYON PEYE")}</th><th><span className="sr-only">{txt("Aksyon")}</span></th></tr></thead><tbody>
          {list.map((student, index) => { const balance = outstandingFor(student, data.payments); const paid = balance === 0; return <tr key={student.id} className="clickable-row" onClick={() => setDetailStudentId(student.id)}><td><div className="student-cell"><StudentAvatar name={student.name} seed={index} /><span><strong>{student.name}</strong><small>{student.email || txt("Pa gen imèl")}</small></span></div></td><td><span className="id-code">{student.id.toUpperCase().slice(0, 10)}</span></td><td><span className="table-primary-text">{schoolClassName(student)}</span><small className="table-subtext">{departmentLabel(student)}</small></td><td>{student.phone || "—"}</td><td><StatusPill status={paid ? "Peye nèt" : balance < student.totalFee ? "Pasyèl" : "Poko peye"} /></td><td><button className="icon-button row-action" aria-label={`${txt("Modifye dosye")} ${student.name}`} onClick={(event) => { event.stopPropagation(); openStudentForm(student); }}><MoreHorizontal size={18} /></button></td></tr>; })}
        </tbody></table></div>
        {!list.length && <EmptyState title={txt("Pa gen rezilta pou rechèch sa a")} detail={txt("Eseye yon lòt non, klas oswa depatman.")} />}
        <div className="table-footer"><span>{txt("Ap montre")} <strong>{list.length}</strong> {txt("sou")} <strong>{data.students.length}</strong> {txt("elèv")}</span><span>{txt("Done ki soti nan baz done a")} <CircleCheck size={14} /></span></div>
      </section>
    </>;
  };

  const renderClasses = () => <>
    <SectionTitle eyebrow={txt("Estrikti akademik")} title={txt("Klas ak depatman")} description={txt("Mete gwoup aprantisaj yo ak responsab akademik yo annòd.")}>
      <button className="button button-outline" onClick={() => setModal("department")}><Plus size={16} />{txt("Nouvo depatman")}</button>
      <button className="button button-primary" onClick={() => setModal("class")}><Plus size={17} />{txt("Kreye yon klas")}</button>
    </SectionTitle>
    <div className="department-grid">{data.departments.map((department, index) => {
      const classes = data.classes.filter((schoolClass) => schoolClass.departmentId === department.id);
      const count = data.students.filter((student) => student.departmentId === department.id).length;
      return <article className="department-card" key={department.id}><div className="department-card-top"><span className={`department-icon department-${index % 4}`}><Layers3 size={19} /></span><span className="icon-button" aria-hidden="true"><MoreHorizontal size={18} /></span></div><h3>{txt(department.name)}</h3><p>{txt("Responsab")} · {department.head || txt("Pa deziyen")}</p><div className="department-card-foot"><span><BookOpen size={14} />{classes.length} {txt("klas")}</span><span><UsersRound size={14} />{count} {txt("elèv")}</span></div></article>;
    })}</div>
    <section className="panel table-panel class-table-panel"><div className="panel-heading panel-heading-pad"><div><span className="eyebrow">{txt("Òganizasyon kou yo")}</span><h3>{txt("Lis klas yo")}</h3></div><span className="soft-count">{data.classes.length} {txt("klas")}</span></div>
      <div className="table-scroll"><table><thead><tr><th>{txt("KLAS")}</th><th>{txt("DEPATMAN")}</th><th>{txt("ANSEYAN PRINSIPAL")}</th><th>{txt("LOKAL")}</th><th>{txt("KANTITE ELÈV")}</th></tr></thead><tbody>
        {data.classes.map((schoolClass, index) => { const headCount = data.students.filter((student) => student.classId === schoolClass.id).length; return <tr key={schoolClass.id}><td><div className="class-table-cell"><span className={`class-mark mark-${index % 4}`}><BookOpen size={16} /></span><strong>{txt(schoolClass.name)}</strong></div></td><td>{txt(byId(data.departments, schoolClass.departmentId)?.name ?? "—")}</td><td>{schoolClass.teacher || "—"}</td><td>{schoolClass.room || "—"}</td><td><span className="student-count">{headCount} {txt("elèv")}</span></td></tr>; })}
      </tbody></table></div>
    </section>
  </>;

  const renderStaff = () => {
    const director = data.staff.find((member) => member.email.toLocaleLowerCase() === "bijouxroosevelt0@gmail.com" || member.name.toLocaleLowerCase() === "bijoux roosevelt");
    return <>
      <SectionTitle eyebrow={txt("Ekip lekòl la")} title={txt("Pèsonèl")} description={`${data.staff.length} ${txt("dosye pèsonèl nan sistèm nan.")}`}><button className="button button-primary" onClick={() => openStaffForm()}><Plus size={17} />{txt("Ajoute pèsonèl")}</button></SectionTitle>
      <section className="panel" style={{ padding: "20px 24px", marginBottom: 20 }}><div className="panel-heading"><div><span className="eyebrow">{txt("Direksyon CEBB")}</span><h3>{txt("Kontak direktè a")}</h3><p>{txt("Lekòl la sitiye Beaumont.")}</p></div><GraduationCap size={22} /></div>{director ? <div className="student-cell"><StudentAvatar name={director.name} /><span><strong>{director.name}</strong><small>{director.title} · {director.department || txt("Administrasyon")}</small><small>{director.email || "—"} · {director.phone || "—"}</small></span></div> : <p className="inline-empty">{txt("Kontak direktè a poko disponib nan anyè pèsonèl la.")}</p>}</section>
      <section className="panel table-panel"><div className="table-toolbar"><div className="table-toolbar-label"><UsersRound size={17} /><strong>{txt("Anyè pèsonèl")}</strong><span className="count-badge">{data.staff.length}</span></div></div><div className="table-scroll"><table><thead><tr><th>{txt("NON")}</th><th>{txt("FONKSYON")}</th><th>{txt("IMÈL")}</th><th>{txt("TELEFÒN")}</th><th>{txt("DEPATMAN")}</th><th>{txt("AKSYON")}</th></tr></thead><tbody>{data.staff.map((member, index) => <tr key={member.id}><td><div className="student-cell"><StudentAvatar name={member.name} seed={index} size="small" /><strong>{member.name}</strong></div></td><td>{member.title}</td><td>{member.email || "—"}</td><td>{member.phone || "—"}</td><td>{member.department || "—"}</td><td><div style={{ display: "flex", gap: 8 }}><button className="icon-button row-action" aria-label={`${txt("Modifye")} ${member.name}`} onClick={() => openStaffForm(member)}><Pencil size={16} /></button><button className="icon-button row-action" aria-label={`${txt("Efase")} ${member.name}`} onClick={() => deleteStaff(member)}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table></div>{!data.staff.length && <EmptyState title={txt("Pa gen dosye pèsonèl anrejistre")} detail={txt("Anplwaye yo parèt isit la apre yo fin ajoute nan baz done lekòl la.")} />}</section>
      <TeacherAssignmentsAdmin staff={data.staff} classes={data.classes} assignments={data.teacherAssignments} />
    </>;
  };

  const renderAttendance = () => {
    const records = data.attendance.filter((record) => record.date === attendanceDate);
    const present = records.filter((record) => record.status === "Prezante").length;
    const late = records.filter((record) => record.status === "An reta").length;
    const absent = records.filter((record) => record.status === "Absans").length;
    const excused = records.filter((record) => record.status === "Eskize").length;
    const statusLabels: (AttendanceStatus | "")[] = ["", "Prezante", "An reta", "Absans", "Eskize"];
    return <>
      <SectionTitle eyebrow={txt("Swivi chak jou")} title={txt("Make prezans")} description={txt("Chwazi estati chak elèv; chanjman yo anrejistre nan sistèm lekòl la.")}>
        <label className="date-picker"><CalendarDays size={16} /><input aria-label={txt("Chwazi dat prezans lan")} type="date" value={attendanceDate} onChange={(event) => setAttendanceDate(event.target.value)} /></label>
      </SectionTitle>
      <div className="attendance-stats"><div className="att-summary"><span className="att-bullet att-present" /><span><small>{txt("Prezante")}</small><strong>{present}</strong></span></div><div className="att-summary"><span className="att-bullet att-late" /><span><small>{txt("An reta")}</small><strong>{late}</strong></span></div><div className="att-summary"><span className="att-bullet att-absent" /><span><small>{txt("Absans")}</small><strong>{absent}</strong></span></div><div className="att-summary"><span className="att-bullet att-excused" /><span><small>{txt("Eskize")}</small><strong>{excused}</strong></span></div><div className="att-rate"><span>{txt("Patisipasyon")}</span><strong>{records.length ? `${Math.round(((present + late) / records.length) * 100)}%` : "—"}</strong></div></div>
      <section className="panel table-panel"><div className="table-toolbar"><div className="table-toolbar-label"><ClipboardCheck size={17} /><strong>{txt("Prezans elèv yo")}</strong><span className="count-badge">{data.students.length}</span></div><span className="autosave-note"><CircleCheck size={15} />{txt("Anrejistre nan sistèm nan")}</span></div><div className="table-scroll"><table><thead><tr><th>{txt("ELÈV")}</th><th>{txt("KÒD DOSYE")}</th><th>{txt("KLAS")}</th><th>{txt("ESTATI JODI A")}</th><th>{txt("DAT")}</th></tr></thead><tbody>
        {data.students.map((student, index) => { const record = records.find((item) => item.studentId === student.id); return <tr key={student.id}><td><div className="student-cell"><StudentAvatar name={student.name} seed={index} size="small" /><span><strong>{student.name}</strong><small>{student.email || txt("Elèv")}</small></span></div></td><td><span className="id-code">{student.id.toUpperCase().slice(0, 10)}</span></td><td>{schoolClassName(student)}</td><td><select aria-label={`${txt("Estati prezans pou")} ${student.name}`} className={`attendance-select ${record ? `attendance-${record.status === "Prezante" ? "present" : record.status === "An reta" ? "late" : record.status === "Absans" ? "absent" : "excused"}` : "attendance-unmarked"}`} value={record?.status ?? ""} onChange={(event) => saveAttendance(student.id, event.target.value as AttendanceStatus | "")}><option value="">{txt("Pa make")}</option>{statusLabels.slice(1).map((status) => <option key={status} value={status}>{txt(status)}</option>)}</select></td><td>{dateLabel(attendanceDate)}</td></tr>; })}
      </tbody></table></div><div className="table-footer"><span>{txt("Chak chanjman parèt touswit nan rezime prezans lan.")}</span><span>{txt("Done ki soti nan baz done a")} <CircleCheck size={14} /></span></div></section>
    </>;
  };

  const renderGrades = () => {
    const rows = [...data.grades].sort((a, b) => b.date.localeCompare(a.date));
    return <>
        <SectionTitle eyebrow={txt("Rezilta akademik")} title={txt("Nòt ak evalyasyon")} description={txt("Antre nòt epi swiv rezilta selon elèv ak matyè.")}>
        <label className="field-wrap"><span>{txt("Ane lekòl la")}</span><select className="field-input" value={gradeSchoolYear} onChange={event => setGradeSchoolYear(event.target.value)}>{availableSchoolYears.map(year => <option key={year} value={year}>{year}</option>)}</select></label>
        <label className="field-wrap"><span>{txt("Trimès")}</span><select className="field-input" value={gradeTerm} onChange={event => setGradeTerm(event.target.value as typeof gradeTerm)}>{SCHOOL_TERMS.map(term => <option key={term} value={term}>{txt(term)}</option>)}</select></label>
        <button className="button button-primary" onClick={() => openGradeForm()}><Plus size={17} />{txt("Antre yon nòt")}</button>
      </SectionTitle>
      <div className="grade-summary-row"><div className="grade-summary panel"><span className="grade-summary-icon"><TrendingUp size={19} /></span><span><small>{txt("Mwayèn trimès la")} · {txt(gradeTerm)}</small><strong>{termSummary.termAverage === null ? "—" : `${termSummary.termAverage.toFixed(1)}/10`}</strong></span><span className="grade-summary-note">{Object.entries(termSummary.subjectAverages).map(([subject, value]) => `${txt(subject)} ${value.toFixed(1)}`).join(" · ") || txt("Pa gen nòt nan trimès sa a")}</span></div><div className="grade-summary panel"><span className="grade-summary-icon grade-icon-light"><NotebookPen size={19} /></span><span><small>{txt("Mwayèn jeneral anyèl")} · {gradeSchoolYear}</small><strong>{averageGrade}{averageGrade !== "—" && <i>/20</i>}</strong></span><span className="grade-summary-note">{txt("Mwayèn 4 trimès yo")}</span></div><div className="grade-summary panel"><span className="grade-summary-icon grade-icon-orange"><BookMarked size={19} /></span><span><small>{txt("Elèv ki gen nòt")}</small><strong>{new Set(data.grades.map((grade) => grade.studentId)).size}</strong></span><span className="grade-summary-note">{txt("sou")} {data.students.length} {txt("elèv")}</span></div></div>
      <AnnualOutcomesAdmin students={data.students} classes={data.classes} outcomes={data.annualOutcomes} />
      <section className="panel table-panel"><div className="table-toolbar"><div className="table-toolbar-label"><NotebookPen size={17} /><strong>{txt("Rezilta ki anrejistre")}</strong><span className="count-badge">{rows.length}</span></div><span className="soft-count">{data.grades.length} {txt("nòt anrejistre")}</span></div><div className="table-scroll"><table><thead><tr><th>{txt("ELÈV")}</th><th>{txt("KLAS")}</th><th>{txt("MATYÈ")}</th><th>{txt("PERIYÒD")}</th><th>{txt("ANE LEKÒL")}</th><th>{txt("NÒT")}</th><th>{txt("DAT")}</th><th><span className="sr-only">{txt("Aksyon")}</span></th></tr></thead><tbody>
        {rows.map((grade, index) => { const student = byId(data.students, grade.studentId); if (!student) return null; const normalized = (grade.score / (grade.maxScore || 100)) * 10; return <tr key={grade.id}><td><div className="student-cell"><StudentAvatar name={student.name} seed={index} size="small" /><span><strong>{student.name}</strong><small>{student.id.toUpperCase().slice(0, 10)}</small></span></div></td><td>{schoolClassName(student)}</td><td><span className="table-primary-text">{txt(grade.subject)}</span></td><td>{txt(grade.term)}</td><td>{grade.schoolYear || txt("Ane pa make (done istorik)")}</td><td><span className={`score-value ${normalized >= 8 ? "score-high" : normalized >= 6 ? "score-mid" : "score-low"}`}>{grade.score}<small>/{grade.maxScore || 100}</small></span></td><td>{dateLabel(grade.date)}</td><td><div style={{ display: "flex", gap: 6 }}><button className="icon-button row-action" aria-label={`${txt("Modifye nòt")} ${student.name} ${txt("nan")} ${txt(grade.subject)}`} onClick={() => openGradeForm(grade)}><Pencil size={16} /></button><button className="icon-button row-action" aria-label={`${txt("Siprime nòt")} ${student.name} ${txt("nan")} ${txt(grade.subject)}`} onClick={() => deleteGrade(grade)}><Trash2 size={16} /></button></div></td></tr>; })}
      </tbody></table></div>{!rows.length && <EmptyState title={txt("Pa gen nòt poko")} detail={txt("Antre premye nòt ou pou kòmanse swiv rezilta yo.")} />}<div className="table-footer"><span>{txt("Nòt yo parèt nan dosye elèv la tou.")}</span><span>{txt("Done ki soti nan baz done a")} <CircleCheck size={14} /></span></div></section>
    </>;
  };

  const renderPayments = () => {
    const rows = [...data.payments].sort((a, b) => b.paidOn.localeCompare(a.paidOn));
    return <>
      <SectionTitle eyebrow={txt("Jesyon finansye")} title={txt("Peman ak balans")} description={txt("Anrejistre peman fizik sèlman apre verifikasyon fich lekòl oswa bank.")}>
        <button className="button button-primary" onClick={() => setModal("payment")}><Plus size={17} />{txt("Anrejistre peman")}</button>
      </SectionTitle>
      <div className="payment-overview"><div className="payment-overview-card payment-green"><span className="payment-icon"><Banknote size={19} /></span><span><small>{txt("Montan resevwa")}</small><strong>{money(collected)}</strong><em>{rows.length} {txt("tranzaksyon")}</em></span><ArrowUpRight className="payment-corner" size={18} /></div><div className="payment-overview-card payment-amber"><span className="payment-icon"><Clock3 size={19} /></span><span><small>{txt("Balans ki rete")}</small><strong>{money(totalOutstanding)}</strong><em>{pendingStudents.length} {txt("elèv gen rès pou peye")}</em></span><ArrowDownRight className="payment-corner" size={18} /></div><div className="payment-overview-card payment-lilac"><span className="payment-icon"><CreditCard size={19} /></span><span><small>{txt("Frè pou trimès la")}</small><strong>{money(data.students.reduce((sum, student) => sum + student.totalFee, 0))}</strong><em>{txt("Frè ki asosye ak elèv yo")}</em></span><ArrowRight className="payment-corner" size={18} /></div></div>
      <section className="panel table-panel payment-table"><div className="table-toolbar"><div className="table-toolbar-label"><CreditCard size={17} /><strong>{txt("Istorik tranzaksyon")}</strong><span className="count-badge">{rows.length}</span></div><button className="button button-small button-outline" onClick={() => setPage("students")}><UsersRound size={15} />{txt("Gade balans elèv")}</button></div><div className="table-scroll"><table><thead><tr><th>{txt("ELÈV")}</th><th>{txt("NIMEWO FICH LEKÒL")}</th><th>{txt("MWAYEN")}</th><th>{txt("DAT PEMAN")}</th><th>{txt("MONTAN")}</th><th>{txt("ETA FRÈ")}</th></tr></thead><tbody>
        {rows.map((payment, index) => { const student = byId(data.students, payment.studentId); if (!student) return null; const balance = outstandingFor(student, data.payments); return <tr key={payment.id}><td><div className="student-cell"><StudentAvatar name={student.name} seed={index} size="small" /><span><strong>{student.name}</strong><small>{schoolClassName(student)}</small></span></div></td><td><span className="id-code">{payment.reference}</span></td><td>{txt(payment.method)}</td><td>{dateLabel(payment.paidOn)}</td><td><strong className="table-primary-text">{money(payment.amount)}</strong></td><td><StatusPill status={balance === 0 ? "Peye nèt" : "Pasyèl"} /></td></tr>; })}
      </tbody></table></div>{!rows.length && <EmptyState title={txt("Pa gen tranzaksyon poko")} detail={txt("Peman ap parèt sèlman apre fich papye a verifye epi antre manyèlman.")} />}<div className="table-footer"><span>{txt("Balans lan kalkile selon frè trimès la ak peman anrejistre yo.")}</span><span>{txt("Done ki soti nan baz done a")} <CircleCheck size={14} /></span></div></section>
    </>;
  };

  return (
    <LanguageContext.Provider value={language}><div className="app-shell">
      <aside className={`sidebar${mobileMenuOpen ? " sidebar-mobile-open" : ""}`}>
        <div className="brand-lockup"><img className="brand-seal" src="/cebb-crest-digitized.png" alt="Emblème numérique CEBB" /><span className="brand-word">EduKont<small>CEBB · BEAUMONT</small></span><button className="mobile-close icon-button" aria-label={txt("Fèmen meni an")} onClick={() => setMobileMenuOpen(false)}><X size={19} /></button></div>
        <div className="school-switch"><span className="school-switch-copy"><strong>Collège Évangélique Baptiste de Beaumont (CEBB)</strong><small>{txt("Beaumont, Ayiti")}</small></span></div>
        <div className="nav-caption">{txt("ESPAS TRAVAY")}</div>
        <nav className="side-nav" aria-label={txt("Navigasyon prensipal")}>
          {navigation.map(({ id, label, icon: Icon }) => <button key={id} className={`nav-link${page === id ? " nav-link-active" : ""}`} onClick={() => goToPage(id)}><Icon size={18} strokeWidth={page === id ? 2.2 : 1.9} /><span>{txt(label)}</span>{id === "payments" && pendingStudents.length > 0 && <span className="nav-count">{pendingStudents.length}</span>}</button>)}
        </nav>
        <div className="sidebar-divider" />
        <div className="nav-caption">{txt("SOUTYEN")}</div>
        <button className="nav-link help-link" onClick={() => toast(txt("Kontakte administrasyon CEBB pou asistans."))}><AlertCircle size={18} /><span>{txt("Sant èd")}</span><span className="help-badge">?</span></button>
        <div className="sidebar-bottom"><div className="semester-card"><div className="semester-top"><span className="semester-indicator" />{txt("Dosye lekòl yo")}</div><strong>{data.students.length} {txt("elèv")}</strong><small>{data.classes.length} {txt("klas")} · {data.departments.length} {txt("depatman")}</small></div><button className="admin-profile" onClick={() => goToPage("staff")}><span className="admin-avatar">{currentAdminEmail === "bijouxroosevelt0@gmail.com" ? "BR" : "CA"}</span><span><strong>{currentAdminEmail === "bijouxroosevelt0@gmail.com" ? "BIJOUX Roosevelt" : currentAdminEmail}</strong><small>{txt(currentAdminEmail === "bijouxroosevelt0@gmail.com" ? "Direktè CEBB" : "Administratè CEBB")}</small></span><MoreHorizontal size={18} /></button></div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu-toggle icon-button" aria-label={txt("Ouvri meni navigasyon an")} onClick={() => setMobileMenuOpen(true)}><Menu size={20} /></button>
          <div className="breadcrumb"><span>EduKont</span><ChevronRight size={14} /><strong>{txt(currentTitle.title)}</strong></div>
        <div className="topbar-actions"><button className="language-toggle" type="button" aria-label={txt(language === "ht" ? "Passer en français" : "Chanje pou kreyòl ayisyen")} onClick={() => setLanguage((current) => current === "ht" ? "fr" : "ht")}><span>{language === "ht" ? "FR" : "HT"}</span>{language === "ht" ? "Français" : "Kreyòl"}</button><div className="global-search"><Search size={17} /><input value={search} onFocus={() => setShowSearchResults(true)} onChange={(event) => { setSearch(event.target.value); setShowSearchResults(true); }} placeholder={txt("Chèche elèv, klas...")} aria-label={txt("Chèche elèv oswa klas")} />{search && <button aria-label={txt("Efase rechèch la")} onClick={() => { setSearch(""); setShowSearchResults(false); }}><X size={14} /></button>}
            {showSearchResults && search.trim() && <div className="search-popover">{matchedStudents.length ? matchedStudents.map((student, index) => <button key={student.id} onMouseDown={(event) => event.preventDefault()} onClick={() => { setDetailStudentId(student.id); setSearch(""); setShowSearchResults(false); }}><StudentAvatar name={student.name} seed={index} size="small" /><span><strong>{student.name}</strong><small>{schoolClassName(student)} · {student.id.toUpperCase().slice(0, 10)}</small></span><ChevronRight size={15} /></button>) : <p>{txt("Pa gen elèv ki koresponn ak rechèch sa a.")}</p>}</div>}
          </div><button className="top-icon-button" aria-label={txt("Notifikasyon")} onClick={() => toast(txt("Pa gen nouvo notifikasyon pou kounye a."))}><span className="notification-dot" /><span className="bell-glyph">●</span><span className="sr-only">{txt("Notifikasyon")}</span><svg className="bell-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></svg></button><div className="topbar-user"><span className="admin-avatar">{currentAdminEmail === "bijouxroosevelt0@gmail.com" ? "BR" : "CA"}</span><ChevronDown size={14} /></div></div>
        </header>
        <div className="mobile-nav-strip">{navigation.map(({ id, label, icon: Icon }) => <button key={id} className={page === id ? "mobile-nav-active" : ""} onClick={() => goToPage(id)}><Icon size={16} />{txt(label)}</button>)}</div>
        <div className="page-content" onClick={() => { if (showSearchResults) setShowSearchResults(false); }}>
          {schoolQuery.isLoading ? <section className="panel" role="status" style={{ padding: 28 }}><h2>{txt("Ap chaje done lekòl la…")}</h2><p>{txt("Tanpri tann pandan sistèm nan ap konekte ak baz done a.")}</p></section> : schoolQuery.isError ? <section className="panel" role="alert" style={{ padding: 28 }}><h2>{txt("Done lekòl la pa disponib")}</h2><p>{txt("Done lekòl la pa ka chaje kounye a. Verifye koneksyon an epi eseye ankò.")}</p><button className="button button-outline" onClick={() => void schoolQuery.refetch()}>{txt("Eseye ankò")}</button></section> : <>
          {page === "overview" && renderDashboard()}
          {page === "students" && renderStudents()}
          {page === "classes" && renderClasses()}
          {page === "attendance" && renderAttendance()}
          {page === "grades" && renderGrades()}
          {page === "payments" && renderPayments()}
          {page === "staff" && renderStaff()}
          {page === "gallery" && <SchoolGalleryAdmin />}
          {page === "feedback" && <ParentFeedbackAdmin />}
          {page === "admissions" && <AdmissionApplicationsAdmin />}
          <footer className="page-footer"><span>{txt("© EduKont · Administrasyon akademik")}</span><span><span className="privacy-dot" />{txt("Done akademik prive · Aksè administratè sèlman")}</span></footer>
          </>}
        </div>
      </main>

      {modal === "student" && <Modal title={txt(editingStudent ? "Modifye dosye elèv" : "Enskri yon nouvo elèv")} description={txt("Ranpli enfòmasyon ki nesesè pou mete dosye a ajou.")} onClose={closeModal} wide><StudentForm initialStudent={editingStudent} classes={data.classes} departments={data.departments} onSave={saveStudent} onCancel={closeModal} /></Modal>}
      {modal === "class" && <Modal title={txt("Kreye yon klas")} description={txt("Ajoute yon gwoup nan estrikti akademik la.")} onClose={closeModal}><form className="form-stack" onSubmit={saveClass}><label className="field-wrap"><span>{txt("Non klas la")} <b>*</b></span><input className="field-input" name="name" required placeholder={txt("Pa egzanp: 9e Ane A")} autoFocus /></label><label className="field-wrap"><span>{txt("Depatman")} <b>*</b></span><select className="field-input" name="departmentId" required defaultValue=""><option value="" disabled>{txt("Chwazi yon depatman")}</option>{data.departments.map((department) => <option key={department.id} value={department.id}>{txt(department.name)}</option>)}</select></label><label className="field-wrap"><span>{txt("Anseyan prensipal")}</span><input className="field-input" name="teacher" placeholder={txt("Non anseyan an")} /></label><label className="field-wrap"><span>{txt("Lokal")}</span><input className="field-input" name="room" placeholder={txt("Pa egzanp: Sal 12")} /></label><div className="modal-actions"><button className="button button-quiet" type="button" onClick={closeModal}>{txt("Anile")}</button><button className="button button-primary" type="submit">{txt("Kreye klas la")}</button></div></form></Modal>}
      {modal === "department" && <Modal title={txt("Ajoute yon depatman")} description={txt("Kreye yon nouvo branch akademik pou lekòl la.")} onClose={closeModal}><form className="form-stack" onSubmit={saveDepartment}><label className="field-wrap"><span>{txt("Non depatman an")} <b>*</b></span><input className="field-input" name="name" required placeholder={txt("Pa egzanp: Syans enfòmatik")} autoFocus /></label><label className="field-wrap"><span>{txt("Responsab depatman")}</span><input className="field-input" name="head" placeholder={txt("Non responsab la")} /></label><div className="modal-actions"><button className="button button-quiet" type="button" onClick={closeModal}>{txt("Anile")}</button><button className="button button-primary" type="submit">{txt("Ajoute depatman")}</button></div></form></Modal>}
      {modal === "grade" && <Modal title={txt(editingGrade ? "Modifye rezilta a" : "Antre yon nòt")} description={txt("Rezilta a ap parèt nan tablo rezilta ak nan dosye elèv la.")} onClose={closeModal}><GradeForm students={data.students} classes={data.classes} initialGrade={editingGrade} onSave={saveGrade} onDelete={editingGrade ? () => deleteGrade(editingGrade) : undefined} onCancel={closeModal} /></Modal>}
      {modal === "payment" && <Modal title={txt("Anrejistre yon peman")} description={txt("Anrejistre sèlman apre ou fin verifye fich papye lekòl la oswa bank lan.")} onClose={closeModal}><PaymentForm students={data.students} payments={data.payments} initialStudentId={paymentStudentId} onSave={savePayment} onCancel={closeModal} /></Modal>}
      {modal === "staff" && <Modal title={txt(editingStaff ? "Modifye dosye pèsonèl" : "Ajoute yon anplwaye")} description={txt("Dosye yo soti nan baz done lekòl la.")} onClose={closeModal}><StaffForm initialStaff={editingStaff} onSave={saveStaff} onCancel={closeModal} /></Modal>}
      {detailStudent && <Modal title={detailStudent.name} description={`${schoolClassName(detailStudent)} · ${departmentLabel(detailStudent)}`} onClose={() => setDetailStudentId(null)} wide>
        <div className="student-profile-head"><StudentAvatar name={detailStudent.name} seed={data.students.indexOf(detailStudent)} /><div><h3>{detailStudent.name}</h3><p>{detailStudent.email || txt("Pa gen imèl")} <span>·</span> {detailStudent.phone || txt("Pa gen telefòn")}</p><span className="profile-code">{txt("Dosye")} {detailStudent.id.toUpperCase()}</span></div><button className="button button-outline button-small" onClick={() => { setDetailStudentId(null); openStudentForm(detailStudent); }}><MoreHorizontal size={15} />{txt("Modifye dosye")}</button></div>
        <div className="profile-summary-grid"><div><small>{txt("Paran oswa responsab")}</small><strong>{detailStudent.guardian || txt("Pa deziyen")}</strong></div><div><small>{txt("Enskripsyon")}</small><strong>{dateLabel(detailStudent.enrolledOn)}</strong></div><div><small>{txt("Frè trimès la")}</small><strong>{money(detailStudent.totalFee)}</strong></div><div><small>{txt("Balans ki rete")}</small><strong className={outstandingFor(detailStudent, data.payments) ? "text-warning" : "text-success"}>{money(outstandingFor(detailStudent, data.payments))}</strong></div></div>
        <div className="profile-columns"><section><h4><ClipboardCheck size={16} />{txt("Prezans resan")}</h4>{data.attendance.filter((item) => item.studentId === detailStudent.id).slice(0, 4).map((item) => <div className="profile-list-row" key={item.id}><span>{dateLabel(item.date)}</span><StatusPill status={item.status} /></div>)}{!data.attendance.some((item) => item.studentId === detailStudent.id) && <small className="muted">{txt("Pa gen prezans anrejistre.")}</small>}</section>
          <section><h4><NotebookPen size={16} />{txt("Nòt resan")}</h4>{data.grades.filter((item) => item.studentId === detailStudent.id).slice(0, 4).map((item) => <div className="profile-list-row" key={item.id}><span>{txt(item.subject)} · {dateLabel(item.date)}</span><strong>{item.score}/{item.maxScore}</strong></div>)}{!data.grades.some((item) => item.studentId === detailStudent.id) && <small className="muted">{txt("Pa gen nòt anrejistre.")}</small>}</section></div>
        <div className="profile-payments"><div><h4><CreditCard size={16} />{txt("Dènye peman")}</h4><span>{data.payments.filter((item) => item.studentId === detailStudent.id).length} {txt("tranzaksyon")} · {money(paidFor(detailStudent.id, data.payments))} {txt("peye")}</span></div><button className="button button-primary button-small" onClick={() => addPaymentForStudent(detailStudent)}><Plus size={15} />{txt("Ajoute peman")}</button></div>
      </Modal>}
    </div></LanguageContext.Provider>
  );
}
