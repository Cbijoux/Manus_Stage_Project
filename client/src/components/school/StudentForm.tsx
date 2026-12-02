import { useEffect, useState, type FormEvent } from "react";
import { ShieldCheck } from "lucide-react";
import type { Department, SchoolClass, Student } from "@/lib/school-data";
import { tr, useLanguage } from "@/lib/language";

type StudentFields = Omit<Student, "id">;
type Props = {
  initialStudent?: Student | null;
  classes: SchoolClass[];
  departments: Department[];
  onSave: (student: StudentFields) => void;
  onCancel: () => void;
};

const blankStudent: StudentFields = {
  name: "",
  email: "",
  phone: "",
  guardian: "",
  guardianEmail: "",
  guardianEmailVerified: false,
  studentEmailVerified: false,
  dateOfBirth: null,
  gender: "unspecified",
  classId: "",
  departmentId: "",
  enrolledOn: new Date().toISOString().slice(0, 10),
  totalFee: 0,
};

export default function StudentForm({ initialStudent, classes, departments, onSave, onCancel }: Props) {
  const language = useLanguage();
  const [form, setForm] = useState<StudentFields>(blankStudent);
  const [error, setError] = useState("");

  useEffect(() => {
    const firstClass = classes[0];
    const enrolledClass = initialStudent && classes.find((item) => item.id === initialStudent.classId);
    setForm(initialStudent ? { ...initialStudent, departmentId: enrolledClass?.departmentId ?? initialStudent.departmentId } : {
      ...blankStudent,
      classId: firstClass?.id ?? "",
      departmentId: firstClass?.departmentId ?? departments[0]?.id ?? "",
    });
    setError("");
  }, [initialStudent, classes, departments]);

  const update = (field: keyof StudentFields, value: string | number | boolean | null) => setForm((current) => ({ ...current, [field]: value }));
  const updateEmail = (field: "email" | "guardianEmail", value: string) => setForm((current) => {
    const changed = current[field].trim().toLowerCase() !== value.trim().toLowerCase();
    return field === "email"
      ? { ...current, email: value, studentEmailVerified: changed ? false : current.studentEmailVerified }
      : { ...current, guardianEmail: value, guardianEmailVerified: changed ? false : current.guardianEmailVerified };
  });
  const selectedClass = classes.find((schoolClass) => schoolClass.id === form.classId);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.classId || !form.departmentId) {
      setError(tr(language, "Tanpri kreye yon klas ak yon depatman anvan ou anrejistre elèv la."));
      return;
    }
    onSave(form);
  };

  return (
    <form className="form-stack" onSubmit={submit}>
      <div className="form-grid">
        <label className="field-wrap field-span-2">
          <span>{tr(language, "Non konplè")} <b>*</b></span>
          <input className="field-input" required autoFocus placeholder={tr(language, "Pa egzanp: Maya Jean-Baptiste")} value={form.name} onChange={(event) => update("name", event.target.value)} />
        </label>
        <label className="field-wrap">
          <span>{tr(language, "Imèl")}</span>
          <input className="field-input" type="email" placeholder={tr(language, "elèv@lekòl.ht")} value={form.email} onChange={(event) => updateEmail("email", event.target.value)} />
        </label>
        <label className="verification-check field-span-2">
          <input type="checkbox" checked={form.studentEmailVerified} disabled={!form.email.trim()} onChange={(event) => update("studentEmailVerified", event.target.checked)} />
          <ShieldCheck size={17} aria-hidden="true" />
          <span><strong>{tr(language, "Verifye imèl elèv la")}</strong><small>{tr(language, "Make sa sèlman apre administrasyon CEBB konfime adrès la.")}</small></span>
        </label>
        <label className="field-wrap">
          <span>{tr(language, "Telefòn")}</span>
          <input className="field-input" type="tel" placeholder="+509 37 00 00 00" value={form.phone} onChange={(event) => update("phone", event.target.value)} />
        </label>
        <label className="field-wrap">
          <span>{tr(language, "Klas")} <b>*</b></span>
          <select className="field-input" required value={form.classId} onChange={(event) => {
            const chosen = classes.find((item) => item.id === event.target.value);
            setForm((current) => ({ ...current, classId: event.target.value, departmentId: chosen?.departmentId ?? current.departmentId }));
          }}>
            <option value="" disabled>{tr(language, "Chwazi yon klas")}</option>
            {classes.map((schoolClass) => <option key={schoolClass.id} value={schoolClass.id}>{tr(language, schoolClass.name)}</option>)}
          </select>
        </label>
        <label className="field-wrap">
          <span>{tr(language, "Depatman")} <b>*</b></span>
          <select className="field-input" required value={form.departmentId} disabled={Boolean(selectedClass?.departmentId)} onChange={(event) => update("departmentId", event.target.value)}>
            <option value="" disabled>{tr(language, "Chwazi yon depatman")}</option>
            {departments.map((department) => <option key={department.id} value={department.id}>{tr(language, department.name)}</option>)}
          </select>
          {selectedClass?.departmentId && <small className="field-hint">{tr(language, "Depatman an lye ak klas ou chwazi a.")}</small>}
        </label>
        <label className="field-wrap">
          <span>{tr(language, "Paran oswa responsab")}</span>
          <input className="field-input" placeholder={tr(language, "Non moun pou kontakte")} value={form.guardian} onChange={(event) => update("guardian", event.target.value)} />
        </label>
        <label className="field-wrap">
          <span>{tr(language, "Imèl paran/responsab")}</span>
          <input className="field-input" type="email" value={form.guardianEmail} onChange={(event) => updateEmail("guardianEmail", event.target.value)} placeholder="paran@egzanp.ht" />
        </label>
        <label className="verification-check field-span-2">
          <input type="checkbox" checked={form.guardianEmailVerified} disabled={!form.guardianEmail.trim()} onChange={(event) => update("guardianEmailVerified", event.target.checked)} />
          <ShieldCheck size={17} aria-hidden="true" />
          <span><strong>{tr(language, "Verifye imèl paran/responsab la")}</strong><small>{tr(language, "Apre verifikasyon an sèlman, paran an ka wè dosye timoun ki lye a.")}</small></span>
        </label>
        <label className="field-wrap">
          <span>{tr(language, "Dat nesans")}</span>
          <input className="field-input" type="date" value={form.dateOfBirth ?? ""} onChange={(event) => update("dateOfBirth", event.target.value || null)} />
        </label>
        <label className="field-wrap">
          <span>{tr(language, "Sèks")}</span>
          <select className="field-input" value={form.gender} onChange={(event) => update("gender", event.target.value)}>
            <option value="unspecified">{tr(language, "Pa espesifye")}</option>
            <option value="female">{tr(language, "Fi")}</option>
            <option value="male">{tr(language, "Gason")}</option>
          </select>
        </label>
        <label className="field-wrap">
          <span>{tr(language, "Frè pou trimès la (Gdes)")}</span>
          <input className="field-input" type="number" min="0" step="500" value={form.totalFee} onChange={(event) => update("totalFee", Number(event.target.value))} />
        </label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="modal-actions">
        <button className="button button-quiet" type="button" onClick={onCancel}>{tr(language, "Anile")}</button>
        <button className="button button-primary" type="submit">{tr(language, initialStudent ? "Sove chanjman" : "Anrejistre elèv")}</button>
      </div>
    </form>
  );
}
