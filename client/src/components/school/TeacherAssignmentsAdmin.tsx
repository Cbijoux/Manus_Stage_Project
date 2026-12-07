import { useMemo, useState } from "react";
import { Trash2, UserRoundCog } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { tr, useLanguage } from "@/lib/language";
import type { SchoolClass, Staff, TeacherAssignment } from "@/lib/school-data";
import { subjectsForClassName } from "@shared/grades";

export default function TeacherAssignmentsAdmin({ staff, classes, assignments }: {
  staff: Staff[];
  classes: SchoolClass[];
  assignments: TeacherAssignment[];
}) {
  const language = useLanguage();
  const utils = trpc.useUtils();
  const txt = (value: string) => tr(language, value);
  const [teacherEmail, setTeacherEmail] = useState("");
  const [classId, setClassId] = useState("");
  const [subject, setSubject] = useState("");
  const selectedClass = classes.find(item => item.id === classId);
  const subjects = useMemo(() => selectedClass ? subjectsForClassName(selectedClass.name) : [], [selectedClass]);
  const refresh = () => utils.school.admin.getData.invalidate();
  const create = trpc.school.admin.createTeacherAssignment.useMutation({ onSuccess: () => { toast.success(txt("Afektasyon an sove.")); refresh(); }, onError: error => toast.error(error.message) });
  const remove = trpc.school.admin.deleteTeacherAssignment.useMutation({ onSuccess: () => { toast.success(txt("Afektasyon an retire.")); refresh(); }, onError: error => toast.error(error.message) });
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!teacherEmail || !classId || !subject) return;
    create.mutate({ teacherEmail, classId, subject });
  };
  return <section className="panel table-panel" style={{ marginTop: 20 }}>
    <div className="table-toolbar"><div className="table-toolbar-label"><UserRoundCog size={17} /><strong>{txt("Afektasyon pwofesè")}</strong><span className="count-badge">{assignments.length}</span></div></div>
    <form className="form-grid" style={{ padding: 18 }} onSubmit={submit}>
      <label className="field-wrap"><span>{txt("Pwofesè")}</span><select className="field-input" required value={teacherEmail} onChange={event => setTeacherEmail(event.target.value)}><option value="">{txt("Chwazi pwofesè")}</option>{staff.filter(item => item.email.includes("@")).map(item => <option key={item.id} value={item.email.trim().toLowerCase()}>{item.name} · {item.email}</option>)}</select></label>
      <label className="field-wrap"><span>{txt("Klas")}</span><select className="field-input" required value={classId} onChange={event => { setClassId(event.target.value); setSubject(""); }}><option value="">{txt("Chwazi klas")}</option>{classes.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label className="field-wrap"><span>{txt("Matyè")}</span><select className="field-input" required value={subject} onChange={event => setSubject(event.target.value)}><option value="">{txt("Chwazi matyè")}</option>{subjects.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
      <div className="field-wrap" style={{ alignSelf: "end" }}><button className="button button-primary" disabled={create.isPending || !subjects.length}>{txt("Bay afektasyon")}</button></div>
    </form>
    <div className="table-scroll"><table><thead><tr><th>{txt("Pwofesè")}</th><th>{txt("Klas")}</th><th>{txt("Matyè")}</th><th>{txt("Aksyon")}</th></tr></thead><tbody>{assignments.map(item => <tr key={item.id}><td>{staff.find(person => person.email.trim().toLowerCase() === item.teacherEmail)?.name ?? item.teacherEmail}</td><td>{classes.find(schoolClass => schoolClass.id === item.classId)?.name ?? "—"}</td><td>{item.subject}</td><td><button className="icon-button row-action" type="button" aria-label={txt("Retire afektasyon") } onClick={() => { if (window.confirm(txt("Retire aksè pwofesè sa a pou klas ak matyè sa a?"))) remove.mutate({ id: item.id }); }}><Trash2 size={16} /></button></td></tr>)}</tbody></table></div>
    {!staff.some(item => item.email.includes("@")) && <p className="field-hint" style={{ padding: 18 }}>{txt("Ajoute pwofesè yo nan anyè pèsonèl la epi mete imèl yo anvan afekte yo.")}</p>}
  </section>;
}
