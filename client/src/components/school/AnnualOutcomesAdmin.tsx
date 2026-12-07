import { useMemo, useState } from "react";
import { Check, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { tr, useLanguage } from "@/lib/language";
import type { SchoolClass, Student, StudentAnnualOutcome } from "@/lib/school-data";

const outcomeLabels = {
  admis: { ht: "Admis(e)", fr: "Admis(e)" },
  maintenu: { ht: "Maintenu(e)", fr: "Maintenu(e)" },
  admis_ailleurs: { ht: "Admis(e) ailleurs", fr: "Admis(e) ailleurs" },
  maintenu_ailleurs: { ht: "Maintenu(e) ailleurs", fr: "Maintenu(e) ailleurs" },
} as const;

function currentSchoolYear() {
  const start = new Date().getFullYear();
  return `${start}-${start + 1}`;
}

export default function AnnualOutcomesAdmin({ students, classes, outcomes }: {
  students: Student[];
  classes: SchoolClass[];
  outcomes: StudentAnnualOutcome[];
}) {
  const language = useLanguage();
  const utils = trpc.useUtils();
  const [studentId, setStudentId] = useState(students[0]?.id ?? "");
  const [schoolYear, setSchoolYear] = useState(currentSchoolYear);
  const [outcome, setOutcome] = useState<StudentAnnualOutcome["outcome"]>("admis");
  const txt = (value: string) => tr(language, value);
  const save = trpc.school.admin.saveAnnualOutcome.useMutation({
    onSuccess: () => {
      toast.success(txt("Mansyon anyèl la anrejistre."));
      void utils.school.admin.getData.invalidate();
    },
    onError: error => toast.error(error.message),
  });
  const yearOutcomes = useMemo(
    () => outcomes.filter(item => item.schoolYear === schoolYear).sort((a, b) => {
      const aName = students.find(student => student.id === a.studentId)?.name ?? "";
      const bName = students.find(student => student.id === b.studentId)?.name ?? "";
      return aName.localeCompare(bName);
    }),
    [outcomes, schoolYear, students],
  );
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!studentId || !/^\d{4}-\d{4}$/.test(schoolYear)) return;
    save.mutate({ studentId, schoolYear, outcome });
  };

  return <section className="panel table-panel" style={{ margin: "20px 0" }}>
    <div className="table-toolbar"><div className="table-toolbar-label"><GraduationCap size={17} /><strong>{txt("Mansyon fen ane")}</strong><span className="count-badge">{yearOutcomes.length}</span></div><span className="soft-count">{txt("Chwa manyèl administratè a")}</span></div>
    <p className="field-hint" style={{ padding: "4px 18px 0" }}>{txt("Admin an konsidere conduite epi chwazi mansyon an; sistèm nan pa pran desizyon admisyon otomatik.")}</p>
    <form className="form-grid" style={{ padding: 18 }} onSubmit={submit}>
      <label className="field-wrap"><span>{txt("Ane lekòl la")}</span><input className="field-input" required inputMode="numeric" pattern="[0-9]{4}-[0-9]{4}" maxLength={9} value={schoolYear} onChange={event => setSchoolYear(event.target.value)} placeholder="2026-2027" /></label>
      <label className="field-wrap"><span>{txt("Elèv")}</span><select className="field-input" required value={studentId} onChange={event => setStudentId(event.target.value)}><option value="">{txt("Chwazi yon elèv")}</option>{students.map(student => <option key={student.id} value={student.id}>{student.name} · {classes.find(item => item.id === student.classId)?.name ?? txt("San klas")}</option>)}</select></label>
      <label className="field-wrap"><span>{txt("Mansyon")}</span><select className="field-input" value={outcome} onChange={event => setOutcome(event.target.value as StudentAnnualOutcome["outcome"])}>{(Object.keys(outcomeLabels) as StudentAnnualOutcome["outcome"][]).map(value => <option key={value} value={value}>{outcomeLabels[value][language]}</option>)}</select></label>
      <div className="field-wrap" style={{ alignSelf: "end" }}><button className="button button-primary" type="submit" disabled={save.isPending || !students.length}><Check size={16} />{txt("Sove mansyon")}</button></div>
    </form>
    <div className="table-scroll"><table><thead><tr><th>{txt("ELÈV")}</th><th>{txt("KLAS")}</th><th>{txt("ANE LEKÒL")}</th><th>{txt("MANSYON")}</th><th>{txt("DÈNYE DESIZYON")}</th></tr></thead><tbody>{yearOutcomes.map(item => {
      const student = students.find(row => row.id === item.studentId);
      if (!student) return null;
      return <tr key={item.id}><td>{student.name}</td><td>{classes.find(row => row.id === student.classId)?.name ?? "—"}</td><td>{item.schoolYear}</td><td><strong>{outcomeLabels[item.outcome][language]}</strong></td><td>{new Date(item.updatedAt).toLocaleDateString(language === "fr" ? "fr-FR" : "ht-HT")}</td></tr>;
    })}</tbody></table></div>
    {!yearOutcomes.length && <p className="portal-empty" style={{ padding: 18 }}>{txt("Pa gen mansyon anrejistre pou ane lekòl sa a.")}</p>}
  </section>;
}
