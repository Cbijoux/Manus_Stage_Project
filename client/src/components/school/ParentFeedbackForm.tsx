import { useState, type FormEvent } from "react";
import { LockKeyhole, Send } from "lucide-react";
import { tr, useLanguage } from "@/lib/language";
import { trpc } from "@/lib/trpc";

export default function ParentFeedbackForm() {
  const language = useLanguage();
  const txt = (text: string) => tr(language, text);
  const [body, setBody] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const mutation = trpc.school.portal.submitFeedback.useMutation({
    onSuccess: () => {
      setBody("");
      setSubmitted(true);
    },
  });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(false);
    mutation.mutate({ body: body.trim() });
  };
  return <section className="family-feedback panel" id="family-feedback">
    <div className="portal-section-heading"><span className="portal-icon"><LockKeyhole size={18} /></span><div><h3>{txt("Fidbak prive pou lekòl la")}</h3><p>{txt("Mesaj sa a ale sèlman nan bwat resepsyon administratè CEBB yo; lòt paran ak piblik la pa ka wè li.")}</p></div></div>
    <form className="family-feedback-form" onSubmit={submit}>
      <label className="field-wrap"><span>{txt("Mesaj ou pou administrasyon an")}</span><textarea className="field-input" required minLength={20} maxLength={2000} rows={5} value={body} onChange={event => setBody(event.target.value)} placeholder={txt("Ekri yon sijesyon oswa yon kesyon pou lekòl la…")} /></label>
      <div className="family-feedback-foot"><small>{body.length}/2000 · {txt("20 karaktè minimòm · maksimòm 3 mesaj chak 24 èdtan")}</small><button className="button button-primary" type="submit" disabled={mutation.isPending || body.trim().length < 20}><Send size={15} />{txt(mutation.isPending ? "Ap voye…" : "Voye fidbak an prive")}</button></div>
      {submitted && <p className="feedback-success" role="status">{txt("Mèsi. Fidbak la antre nan bwat prive administrasyon an.")}</p>}
      {mutation.isError && <p className="form-error" role="alert">{txt("Nou pa t kapab voye fidbak la. Verifye aksè paran ou epi eseye ankò pita.")}</p>}
    </form>
  </section>;
}
