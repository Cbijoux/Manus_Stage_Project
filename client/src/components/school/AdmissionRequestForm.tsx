import { useState, type FormEvent } from "react";
import { CheckCircle2, GraduationCap, Send, ShieldCheck } from "lucide-react";
import { tr, useLanguage } from "@/lib/language";
import { trpc } from "@/lib/trpc";

const admissionClasses = [
  "Kindergarten",
  "1e AF",
  "2e AF",
  "3e AF",
  "4e AF",
  "5e AF",
  "6e AF",
  "7e AF",
  "8e AF",
  "9e AF",
  "NS1",
  "NS2",
  "NS3",
  "NS4",
] as const;

export default function AdmissionRequestForm() {
  const language = useLanguage();
  const txt = (text: string) => tr(language, text);
  const [submitted, setSubmitted] = useState(false);
  const [assessmentLink, setAssessmentLink] = useState("");
  const [assessmentDurationMinutes, setAssessmentDurationMinutes] = useState(30);
  const [noTestRequired, setNoTestRequired] = useState(false);
  const [error, setError] = useState("");
  const submit = trpc.school.admissions.submit.useMutation();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitted(false);
    setNoTestRequired(false);
    const form = event.currentTarget;
    const values = new FormData(form);
    if (values.get("privacyAcknowledged") !== "true") return;
    submit.mutate(
      {
        studentName: String(values.get("studentName") ?? ""),
        requestedClass: String(values.get("requestedClass") ?? "") as (typeof admissionClasses)[number],
        guardianName: String(values.get("guardianName") ?? ""),
        guardianEmail: String(values.get("guardianEmail") ?? ""),
        guardianPhone: String(values.get("guardianPhone") ?? ""),
        privacyAcknowledged: true,
        website: String(values.get("website") ?? ""),
      },
      {
        onSuccess: result => {
          form.reset();
          const token = "testToken" in result && typeof result.testToken === "string" ? result.testToken : "";
          setAssessmentLink(token ? `/admission-test#${encodeURIComponent(token)}` : "");
          const requestedClass = String(values.get("requestedClass") ?? "");
          setAssessmentDurationMinutes(["NS1", "NS2", "NS3", "NS4"].includes(requestedClass) ? 90 : 30);
          setNoTestRequired(["Kindergarten", "1e AF", "2e AF", "3e AF", "4e AF", "5e AF", "6e AF"].includes(requestedClass));
          setSubmitted(true);
        },
        onError: rpcError => {
          setError(
            rpcError.data?.code === "TOO_MANY_REQUESTS"
              ? txt("Nou resevwa plizyè demann dènyèman ak imèl sa a. Kontakte CEBB si ou bezwen asistans.")
              : txt("Nou pa t kapab voye demann lan kounye a. Verifye enfòmasyon yo oswa kontakte lekòl la.")
          );
        },
      }
    );
  };

  return (
    <section className="access-admission" aria-labelledby="admission-title">
      <header className="access-admission-heading">
        <span className="access-hero-kicker"><i aria-hidden="true" />{txt("ENSKRIPSYON CEBB")}</span>
        <h2 id="admission-title"><GraduationCap size={24} />{txt("Demann admisyon sou entènèt")}</h2>
        <p>{txt("Ranpli fòm sa a pou mande enfòmasyon sou admisyon. Soumèt la se yon demann sèlman; li pa enskri elèv la otomatikman.")}</p>
      </header>

      <div className="access-admission-card">
        {submitted ? (
          <div className="admission-success" role="status" aria-live="polite">
            <CheckCircle2 size={23} />
            <div><strong>{txt("Nou resevwa demann lan.")}</strong>{assessmentLink ? <><p>{txt(assessmentDurationMinutes === 90 ? "Demann lan anrejistre an atant. Lè elèv la pare, louvri lyen sa a pou pase tès admisyon an yon sèl fwa. Tan limit 90 minit la kòmanse lè li peze Kòmanse." : "Demann lan anrejistre an atant. Lè elèv la pare, louvri lyen sa a pou pase tès admisyon an yon sèl fwa. Tan limit 30 minit la kòmanse lè li peze Kòmanse.")}</p><a className="button button-primary admission-assessment-link" href={assessmentLink}>{txt("Pase tès admisyon an")}</a><small>{txt("Kenbe lyen prive sa a; li bay aksè ak tès la.")}</small></> : <p>{noTestRequired ? txt("Pou Kindergarten rive nan 6e AF, pa gen tès admisyon. Administrasyon CEBB ap kontakte paran oswa responsab la.") : txt("Nou resevwa demann lan.")}</p>}</div>
          </div>
        ) : (
          <form className="admission-form" onSubmit={handleSubmit}>
            <div className="admission-fields">
              <label className="field-wrap"><span>{txt("Non konplè elèv la")} <b>*</b></span><input className="field-input" name="studentName" autoComplete="off" maxLength={200} required /></label>
              <label className="field-wrap"><span>{txt("Nivo yo mande a")} <b>*</b></span><select className="field-input" name="requestedClass" defaultValue="" required><option value="" disabled>{txt("Chwazi nivo a")}</option>{admissionClasses.map(grade => <option value={grade} key={grade}>{txt(grade)}</option>)}</select></label>
              <label className="field-wrap"><span>{txt("Non paran oswa responsab la")} <b>*</b></span><input className="field-input" name="guardianName" autoComplete="name" maxLength={200} required /></label>
              <label className="field-wrap"><span>{txt("Imèl paran/responsab la")} <b>*</b></span><input className="field-input" type="email" name="guardianEmail" autoComplete="email" maxLength={320} required /></label>
              <label className="field-wrap"><span>{txt("Telefòn paran/responsab la")} <b>*</b></span><input className="field-input" type="tel" name="guardianPhone" autoComplete="tel" inputMode="tel" pattern="[0-9+().\\-\\s]{7,48}" maxLength={48} required /></label>
            </div>

            <div className="admission-privacy"><ShieldCheck size={17} /><p>{txt("Nou mande sèlman enfòmasyon kontak ak nivo klas la. Aplikasyon an vizib sèlman pou administrasyon CEBB ki otorize; li pap kreye dosye elèv otomatikman. Tanpri pa mete enfòmasyon medikal oswa lòt detay sansib.")}</p></div>
            <label className="admission-consent"><input type="checkbox" name="privacyAcknowledged" value="true" required /><span>{txt("Mwen se paran/responsab la, mwen li avi konfidansyalite a, epi mwen dakò CEBB itilize enfòmasyon sa yo pou kontakte m sou demann admisyon sa a.")} <b>*</b></span></label>

            <div className="admission-honeypot" aria-hidden="true"><label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            {submitted && <p className="feedback-success" role="status">{txt("Nou resevwa demann lan.")}</p>}
            <div className="admission-submit-row"><small>{txt("Chan ki make ak * obligatwa. Maksimòm 3 demann pa imèl chak 24 èdtan.")}</small><button className="button button-primary" type="submit" disabled={submit.isPending}><Send size={15} />{submit.isPending ? txt("Ap voye…") : txt("Voye demann lan")}</button></div>
          </form>
        )}
      </div>
    </section>
  );
}
