import { useEffect, useState, type FormEvent } from "react";
import type { Staff } from "@/lib/school-data";
import { tr, useLanguage } from "@/lib/language";

type StaffFields = Omit<Staff, "id">;
type Props = { initialStaff?: Staff | null; onSave: (staff: StaffFields) => void; onCancel: () => void };
const blankStaff: StaffFields = { name: "", title: "", email: "", phone: "", department: "" };

export default function StaffForm({ initialStaff, onSave, onCancel }: Props) {
  const language = useLanguage();
  const [form, setForm] = useState<StaffFields>(blankStaff);
  const update = (field: keyof StaffFields, value: string) => setForm((current) => ({ ...current, [field]: value }));

  useEffect(() => { setForm(initialStaff ? { name: initialStaff.name, title: initialStaff.title, email: initialStaff.email, phone: initialStaff.phone, department: initialStaff.department } : blankStaff); }, [initialStaff]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave({ ...form, name: form.name.trim(), title: form.title.trim(), email: form.email.trim(), phone: form.phone.trim(), department: form.department.trim() });
  };

  return <form className="form-stack" onSubmit={submit}>
    <div className="form-grid">
      <label className="field-wrap field-span-2"><span>{tr(language, "Non konplè")} <b>*</b></span><input className="field-input" autoFocus required value={form.name} onChange={(event) => update("name", event.target.value)} placeholder={tr(language, "Non anplwaye a")} /></label>
      <label className="field-wrap field-span-2"><span>{tr(language, "Fonksyon nan lekòl la")} <b>*</b></span><input className="field-input" required value={form.title} onChange={(event) => update("title", event.target.value)} placeholder={tr(language, "Pa egzanp: Pwofesè")}/></label>
      <label className="field-wrap"><span>{tr(language, "Imèl")}</span><input className="field-input" type="email" value={form.email} onChange={(event) => update("email", event.target.value)} /></label>
      <label className="field-wrap"><span>{tr(language, "Telefòn")}</span><input className="field-input" type="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} /></label>
      <label className="field-wrap field-span-2"><span>{tr(language, "Depatman")}</span><input className="field-input" value={form.department} onChange={(event) => update("department", event.target.value)} placeholder={tr(language, "Opsyonèl")}/></label>
    </div>
    <div className="modal-actions"><button className="button button-quiet" type="button" onClick={onCancel}>{tr(language, "Anile")}</button><button className="button button-primary" type="submit">{tr(language, initialStaff ? "Sove chanjman" : "Ajoute anplwaye")}</button></div>
  </form>;
}
