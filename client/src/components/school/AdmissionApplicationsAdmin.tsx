import { useEffect, useState, type FormEvent } from "react";
import { Check, Clock3, GraduationCap, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";
import { tr, useLanguage } from "@/lib/language";
import { trpc } from "@/lib/trpc";
import AdmissionQuestionSettings from "./AdmissionQuestionSettings";

type ApplicationStatus = "pending" | "approved" | "rejected";
type AdmissionRow = {
  status: ApplicationStatus;
  requestedClass: string;
  assessmentStartedAt: Date | null;
  assessmentExpiresAt: Date | null;
  assessmentSubmittedAt: Date | null;
};

export default function AdmissionApplicationsAdmin() {
  const language = useLanguage();
  const txt = (text: string) => tr(language, text);
  const utils = trpc.useUtils();
  const [reviewId, setReviewId] = useState<string | null>(null);
  const [scoreDraft, setScoreDraft] = useState("");
  const query = trpc.school.admin.admissionApplications.useQuery(undefined, {
    refetchOnWindowFocus: false,
  });
  const review = trpc.school.admin.admissionAssessmentReview.useQuery(
    { id: reviewId ?? "" },
    { enabled: Boolean(reviewId), retry: false, refetchOnWindowFocus: false }
  );
  const updateStatus = trpc.school.admin.setAdmissionApplicationStatus.useMutation({
    onSuccess: () => {
      void utils.school.admin.admissionApplications.invalidate();
      toast.success(txt("Estati aplikasyon an ajou."));
    },
    onError: () => toast.error(txt("Pa t kapab mete estati aplikasyon an ajou.")),
  });
  const saveWrittenScore = trpc.school.admin.setAdmissionAssessmentWrittenScore.useMutation({
    onSuccess: () => {
      if (reviewId) void utils.school.admin.admissionAssessmentReview.invalidate({ id: reviewId });
      void utils.school.admin.admissionApplications.invalidate();
      toast.success(txt("Nòt ekri a sove."));
    },
    onError: () => toast.error(txt("Pa t kapab sove nòt ekri a.")),
  });
  const pendingCount = query.data?.filter(item => item.status === "pending").length ?? 0;
  const statusLabel = (status: ApplicationStatus) =>
    txt(status === "pending" ? "An atant" : status === "approved" ? "Apwouve" : "Refize");
  const dateLabel = (date: Date) => new Intl.DateTimeFormat(
    language === "fr" ? "fr-FR" : "ht-HT",
    { dateStyle: "medium", timeStyle: "short" }
  ).format(new Date(date));
  const testStatus = (application: AdmissionRow) => {
    if (["Kindergarten", "1e AF", "2e AF", "3e AF", "4e AF", "5e AF", "6e AF"].includes(application.requestedClass)) return txt("Pa nesesè");
    if (application.assessmentSubmittedAt) return txt("Tès soumèt");
    if (!application.assessmentStartedAt) return txt("Pa kòmanse");
    return application.assessmentExpiresAt && new Date(application.assessmentExpiresAt).getTime() <= Date.now()
      ? txt("Tan fini")
      : txt("An kou");
  };
  const writtenMaximum = review.data?.writtenMaximum ?? review.data?.questions.reduce(
    (sum, question) => sum + (question.type === "short" ? 1 : question.type === "long" ? 2 : 0),
    0
  ) ?? 0;

  useEffect(() => {
    if (review.data) setScoreDraft(String(review.data.writtenScore ?? ""));
  }, [review.data]);

  const submitScore = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reviewId || scoreDraft.trim() === "") return;
    saveWrittenScore.mutate({ id: reviewId, writtenScore: Number(scoreDraft) });
  };

  return (
    <section className="school-feedback-page" aria-labelledby="admission-admin-title">
      <header className="school-media-heading">
        <div><span className="eyebrow">{txt("Dosye konfidansyèl")}</span><h2 id="admission-admin-title">{txt("Demann admisyon")}</h2><p>{txt("Aplikasyon yo vizib sèlman pou administratè CEBB otorize yo. Apwobasyon an pa kreye yon fich elèv; enskripsyon an fèt manyèlman apre verifikasyon.")}</p></div>
        <span className="privacy-mark"><ShieldCheck size={17} />{txt("Admin sèlman")}</span>
      </header>

      <AdmissionQuestionSettings />

      <section className="panel feedback-admin-list">
        <div className="panel-heading"><div><span className="eyebrow">{txt("Bwat resepsyon prive")}</span><h3>{txt("Aplikasyon resevwa")}</h3></div><span className="soft-count" aria-label={`${pendingCount} ${txt("an atant")}`}>{pendingCount}</span></div>
        {query.isLoading ? <p className="inline-empty">{txt("N ap chaje aplikasyon yo…")}</p> : query.isError ? <div className="inline-error" role="alert">{txt("Pa t kapab chaje aplikasyon yo.")}</div> : query.data?.length ? <div className="feedback-admin-items">{query.data.map(application => <article className={`feedback-admin-item admission-admin-item${application.status === "pending" ? " feedback-new" : ""}`} key={application.id}>
          <div className="feedback-admin-meta"><span className="feedback-sender"><GraduationCap size={17} /><strong>{application.studentName}</strong><span>·</span>{txt(application.requestedClass)}</span><span className={`status-pill status-${application.status === "approved" ? "positive" : application.status === "rejected" ? "neutral" : "warning"}`}>{statusLabel(application.status)}</span></div>
          <div className="admission-admin-details"><div><small>{txt("Paran oswa responsab")}</small><strong>{application.guardianName}</strong></div><div><small>{txt("Imèl")}</small><a href={`mailto:${application.guardianEmail}`}>{application.guardianEmail}</a></div><div><small>{txt("Telefòn")}</small><a href={`tel:${application.guardianPhone.replace(/[^+0-9]/g, "")}`}>{application.guardianPhone}</a></div></div>
          <div className="admission-assessment-summary"><span>{txt("Estati tès la")}: <strong>{testStatus(application)}</strong></span>{application.assessmentSubmittedAt && <span>{txt("Nòt QCM")}: {application.assessmentAutoScore ?? "—"}/{application.assessmentAutoMaximum}{application.assessmentScore !== null && ` · ${txt("Nòt total")}: ${application.assessmentScore}`}</span>}</div>
          <div className="feedback-admin-foot"><time><Clock3 size={13} />{dateLabel(application.createdAt)}</time>{application.status === "pending" ? <div className="admission-admin-actions"><button className="button button-primary button-small" type="button" disabled={updateStatus.isPending} onClick={() => updateStatus.mutate({ id: application.id, status: "approved" })}><Check size={14} />{txt("Apwouve")}</button><button className="button button-outline button-small" type="button" disabled={updateStatus.isPending} onClick={() => updateStatus.mutate({ id: application.id, status: "rejected" })}><X size={14} />{txt("Refize")}</button></div> : <div className="admission-admin-reviewed"><small>{application.reviewedByEmail ? `${txt("Revize pa")} ${application.reviewedByEmail}` : ""}</small>{application.reviewedAt && <time>{dateLabel(application.reviewedAt)}</time>}<button className="button button-outline button-small" type="button" disabled={updateStatus.isPending} onClick={() => updateStatus.mutate({ id: application.id, status: "pending" })}>{txt("Retounen an atant")}</button></div>}</div>
          {application.assessmentSubmittedAt && <div className="admission-admin-review-action"><button className="button button-outline button-small" type="button" onClick={() => setReviewId(current => current === application.id ? null : application.id)}>{reviewId === application.id ? txt("Kache repons yo") : txt("Gade epi korije tès la")}</button></div>}
          {reviewId === application.id && <div className="admission-review-panel">
            {review.isLoading ? <p className="inline-empty">{txt("N ap chaje repons tès la…")}</p> : review.isError ? <div className="inline-error" role="alert">{txt("Pa t kapab chaje repons tès la.")}</div> : review.data && <>
              <div className="admission-review-score"><span>{txt("Nòt QCM")}: <strong>{review.data.autoScore ?? "—"}/{review.data.autoMaximum}</strong></span><span>{txt("Nòt ekri")}: <strong>{review.data.writtenScore ?? "—"}/{writtenMaximum}</strong></span><span>{txt("Nòt total")}: <strong>{review.data.score ?? "—"}/{review.data.autoMaximum + writtenMaximum}</strong></span></div>
              {review.data.questions.map((question, index) => {
                const answer = question.type === "mcq" && typeof question.answer === "number"
                  ? question.choices[question.answer] ?? txt("Pa reponn")
                  : typeof question.answer === "string" && question.answer.trim() ? question.answer : txt("Pa reponn");
                return <section className="admission-review-question" key={question.id}>
                  <h4>{txt("Kesyon")} {index + 1} · {txt(question.subject)} <small>({txt(question.type === "mcq" ? "Chwa miltip" : question.type === "short" ? "Repons kout" : "Repons long")})</small></h4>
                  <p>{question.prompt}</p>
                  <p><strong>{txt("Repons kandida a")}:</strong> {answer}</p>
                  <p><strong>{txt("Gid repons lan")}:</strong> {question.answerGuide}</p>
                  <p><strong>{txt("Kritè koreksyon")}:</strong> {question.rubric}</p>
                </section>;
              })}
              {writtenMaximum > 0 ? <form className="admission-score-form" onSubmit={submitScore}>
                <label className="field-wrap"><span>{txt("Nòt ekri (0–")} {writtenMaximum}; {txt("etap 0.5")}</span><input className="field-input" type="number" min="0" max={writtenMaximum} step="0.5" required value={scoreDraft} onChange={event => setScoreDraft(event.target.value)} /></label>
                <button className="button button-primary button-small" type="submit" disabled={saveWrittenScore.isPending || scoreDraft.trim() === ""}>{saveWrittenScore.isPending ? txt("Ap voye…") : txt("Anrejistre nòt ekri")}</button>
                {review.data.reviewedByEmail && <small>{txt("Revize pa")} {review.data.reviewedByEmail}{review.data.reviewedAt ? ` · ${dateLabel(review.data.reviewedAt)}` : ""}</small>}
              </form> : <p className="inline-empty">{txt("Tès sa a pa gen repons ekri pou korije manyèlman.")}</p>}
            </>}
          </div>}
        </article>)}</div> : <div className="empty-state"><span><GraduationCap size={22} /></span><strong>{txt("Pa gen aplikasyon pou kounye a")}</strong><p>{txt("Nouvo demann paran yo ap parèt isit la sèlman apre CEBB resevwa yo.")}</p></div>}
      </section>
    </section>
  );
}
