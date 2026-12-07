import { useState } from "react";
import { BookOpen, LogOut, NotebookPen, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { tr, useLanguage } from "@/lib/language";
import { SCHOOL_TERMS } from "@shared/grades";
import { today } from "@/lib/school-data";

export default function TeacherWorkspace({ onLogout, onLanguageChange }: { onLogout: () => Promise<void>; onLanguageChange: (language: "ht" | "fr") => void }) {
  const language = useLanguage();
  const utils = trpc.useUtils();
  const query = trpc.school.teacher.workspace.useQuery(undefined, { retry: false });
  const [term, setTerm] = useState<(typeof SCHOOL_TERMS)[number]>(SCHOOL_TERMS[0]);
  const yearNow = new Date().getFullYear();
  const [schoolYear, setSchoolYear] = useState(`${yearNow}-${yearNow + 1}`);
  const [date, setDate] = useState(today());
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const txt = (value: string) => tr(language, value);
  const save = trpc.school.teacher.saveGrade.useMutation({
    onSuccess: () => { toast.success(txt("Nòt la anrejistre.")); setDrafts({}); void utils.school.teacher.workspace.invalidate(); },
    onError: error => toast.error(error.message),
  });
  return <main className="portal-shell" lang={language}>
    <header className="portal-topbar"><a className="portal-brand" href="/" aria-label="EduKont CEBB"><img src="/cebb-crest-digitized.png" alt="CEBB" /><span><strong>Collège Évangélique Baptiste de Beaumont</strong><small>CEBB · EduKont</small></span></a><div className="portal-actions"><button className="language-toggle" type="button" onClick={() => onLanguageChange(language === "ht" ? "fr" : "ht")}><span>{language === "ht" ? "FR" : "HT"}</span>{language === "ht" ? "Français" : "Kreyòl"}</button><button className="button button-quiet" type="button" onClick={() => void onLogout()}><LogOut size={16} />{txt("Dekonekte")}</button></div></header>
    <section className="portal-content"><div className="portal-welcome"><span className="eyebrow">CEBB · Beaumont</span><h1>{txt("Espas pwofesè")}</h1><p>{txt("Ou ka wè sèlman klas ak matyè administrasyon an afekte ou.")}</p></div><div className="portal-privacy-note"><ShieldCheck size={18} /><p>{txt("Nòt yo sou 10. Ou pa kapab wè lòt klas, peman oswa efase nòt.")}</p></div>
      <div className="form-grid" style={{ margin: "18px 0" }}><label className="field-wrap"><span>{txt("Ane lekòl la")}</span><input className="field-input" required inputMode="numeric" pattern="[0-9]{4}-[0-9]{4}" maxLength={9} value={schoolYear} onChange={event => setSchoolYear(event.target.value)} placeholder="2026-2027" /></label><label className="field-wrap"><span>{txt("Trimès")}</span><select className="field-input" value={term} onChange={event => setTerm(event.target.value as typeof term)}>{SCHOOL_TERMS.map(item => <option key={item} value={item}>{txt(item)}</option>)}</select></label><label className="field-wrap"><span>{txt("Dat nòt la")}</span><input className="field-input" type="date" value={date} onChange={event => setDate(event.target.value)} /></label></div>
      {query.isLoading && <p className="portal-state">{txt("N ap chaje afektasyon yo…")}</p>}
      {query.isError && <div className="portal-state portal-denied"><ShieldCheck size={26} /><h2>{txt("Espas pwofesè a pa disponib")}</h2><p>{txt("Kont lan pa gen afektasyon aktif. Kontakte administrasyon CEBB la.")}</p></div>}
      {query.data?.assignments.map(assignment => <section className="panel table-panel" style={{ margin: "20px 0" }} key={assignment.id}><div className="table-toolbar"><div className="table-toolbar-label"><BookOpen size={17} /><strong>{assignment.className} · {txt(assignment.subject)}</strong><span className="count-badge">{assignment.students.length}</span></div></div><div className="table-scroll"><table><thead><tr><th>{txt("Elèv")}</th><th>{txt("Nòt /10")}</th><th>{txt("Nòt deja antre nan trimès la")}</th><th>{txt("Aksyon")}</th></tr></thead><tbody>{assignment.students.map(student => { const key = `${assignment.id}:${student.id}`; const termGrades = student.grades.filter(grade => grade.term === term && grade.schoolYear === schoolYear); return <tr key={student.id}><td>{student.name}</td><td><input className="field-input" type="number" min="0" max="10" step="1" aria-label={`${txt("Nòt /10")} ${student.name}`} value={drafts[key] ?? ""} onChange={event => setDrafts(current => ({ ...current, [key]: event.target.value }))} /></td><td>{termGrades.map(grade => `${grade.score}/${grade.maxScore}`).join(", ") || "—"}</td><td><button className="button button-primary button-small" type="button" disabled={save.isPending || drafts[key] === undefined || drafts[key] === ""} onClick={() => save.mutate({ grade: { studentId: student.id, subject: assignment.subject, score: Number(drafts[key]), maxScore: 10, term, schoolYear, date } })}><NotebookPen size={14} />{txt("Anrejistre")}</button></td></tr>; })}</tbody></table></div>{!assignment.students.length && <p className="portal-empty">{txt("Pa gen elèv ki nan klas sa a kounye a.")}</p>}</section>)}
      {query.data && !query.data.assignments.length && <div className="portal-state portal-denied"><ShieldCheck size={26} /><h2>{txt("Pa gen afektasyon aktif")}</h2><p>{txt("Kont pwofesè a poko resevwa klas oswa matyè. Kontakte administrasyon CEBB la.")}</p></div>}
    </section>
  </main>;
}
