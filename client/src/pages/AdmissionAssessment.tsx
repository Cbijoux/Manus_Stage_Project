import { useEffect, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, Clock3, GraduationCap, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { tr, useLanguage } from "@/lib/language";
import { trpc } from "@/lib/trpc";

type TestQuestion = {
  id: string;
  subject: string;
  language: "ht" | "fr" | "en" | "es";
  type: "mcq" | "short" | "long";
  prompt: string;
  choices: string[];
};
type TestAnswer = number | string | null;

export default function AdmissionAssessment() {
  const language = useLanguage();
  const txt = (text: string) => tr(language, text);
  const [token] = useState(() => window.location.hash.slice(1));
  const assessment = trpc.school.admissions.assessment.useQuery(
    { token: token || "invalid" },
    { enabled: Boolean(token), retry: false, refetchOnWindowFocus: false }
  );
  const start = trpc.school.admissions.startAssessment.useMutation();
  const submit = trpc.school.admissions.submitAssessment.useMutation();
  const [attempt, setAttempt] = useState<typeof assessment.data>();
  const [answers, setAnswers] = useState<Record<string, TestAnswer>>({});
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const submittingRef = useRef(false);
  const autoSubmitRef = useRef(false);
  const autoRetryAfterRef = useRef(0);
  const state = attempt ?? assessment.data;
  const questions: TestQuestion[] = state?.status === "in_progress" ? state.questions : [];
  const expiresAt = state?.status === "in_progress" ? state.expiresAt : null;
  const answeredCount = questions.filter(question => {
    const value = answers[question.id];
    return value !== undefined && value !== null && (typeof value !== "string" || value.trim().length > 0);
  }).length;

  const submitNow = (automatic = false) => {
    if (!token || !questions.length || submittingRef.current || submitted) return;
    submittingRef.current = true;
    setSubmitError("");
    submit.mutate(
      {
        token,
        answers: questions.map(question => ({
          questionId: question.id,
          value: answers[question.id] ?? null,
        })),
      },
      {
        onSuccess: result => {
          setAttempt(result);
          setSubmitted(true);
        },
        onError: () => {
          submittingRef.current = false;
          if (automatic) {
            autoSubmitRef.current = false;
            autoRetryAfterRef.current = Date.now() + 3000;
          }
          setSubmitError(txt(automatic
            ? "Tan an fini, men repons yo pa t kapab transmèt. Tcheke koneksyon an epi eseye voye yo ankò."
            : "Nou pa t kapab soumèt tès la. Verifye koneksyon an epi eseye ankò."));
        },
      }
    );
  };

  useEffect(() => {
    if (!expiresAt || state?.status !== "in_progress") return;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining <= 5 && !autoSubmitRef.current && !submitted && Date.now() >= autoRetryAfterRef.current) {
        autoSubmitRef.current = true;
        submitNow(true);
      }
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [expiresAt, state?.status, answers, submitted]);

  const startAttempt = () => {
    if (!token) return;
    start.mutate({ token }, { onSuccess: result => setAttempt(result) });
  };

  const updateAnswer = (questionId: string, value: TestAnswer) => {
    setAnswers(current => ({ ...current, [questionId]: value }));
  };

  const timerLabel = secondsLeft === null
    ? "--:--"
    : `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(secondsLeft % 60).padStart(2, "0")}`;
  const done = submitted || state?.status === "submitted";
  const submittedResult = state?.status === "submitted" ? state : null;

  return (
    <main className="admission-test-page">
      <header className="admission-test-nav">
        <Link href="/" className="public-gallery-brand">
          <img src="/cebb-logo.png" alt={txt("So ofisyèl CEBB")} />
          <span><strong>Collège Évangélique Baptiste de Beaumont</strong><small>CEBB · EduKont</small></span>
        </Link>
        <Link href="/" className="button button-outline button-small"><ArrowLeft size={14} />{txt("Retounen lakay")}</Link>
      </header>

      <section className="admission-test-content">
        <div className="admission-test-heading">
          <span className="eyebrow">{txt("Aksè prive pou tès la")}</span>
          <h1><GraduationCap size={27} />{txt("Tès admisyon CEBB")}</h1>
          <p>{txt("Tès sa a se yon bouyon pou CEBB revize, se pa yon pwogram ofisyèl. Koreksyon an fèt otomatikman epi nòt kandida a parèt tousuit apre soumèt. Sistèm nan pa pran desizyon admisyon otomatik.")}</p>
        </div>

        {!token ? (
          <div className="admission-test-state">
            <ShieldCheck />
            <strong>{txt("Lyen tès la pa konplè.")}</strong>
            <p>{txt("Sèvi ak lyen prive CEBB te bay apre demann admisyon an.")}</p>
            <a className="button button-outline" href="/#admission-title">{txt("Voye demann admisyon")}</a>
          </div>
        ) : assessment.isLoading && !attempt ? (
          <div className="admission-test-state"><Clock3 /><p>{txt("N ap verifye lyen tès la…")}</p></div>
        ) : assessment.isError && !attempt ? (
          <div className="admission-test-state admission-test-error"><ShieldCheck /><strong>{txt("Lyen tès la pa valab oswa li pa disponib.")}</strong><p>{txt("Kontakte administrasyon CEBB la si ou bezwen asistans.")}</p></div>
        ) : done ? (
          <div className="admission-test-state admission-test-success" role="status">
            <CheckCircle2 /><strong>{txt("Nou resevwa tès la.")}</strong>
            {submittedResult?.score !== null && submittedResult ? (
              <p><strong>{txt("Nòt ou")}:</strong> {submittedResult.score}/{submittedResult.maxScore}. {txt("Koreksyon an fèt otomatikman.")}</p>
            ) : submittedResult ? (
              <>
                <p><strong>{txt("Nòt QCM ou")}:</strong> {submittedResult.autoScore ?? "—"}/{submittedResult.autoMaximum}.</p>
                {submittedResult.writtenPending && <p>{txt("Kesyon ekri yo poko korije pa administrasyon an; nòt QCM sa a se rezilta ki disponib tousuit.")}</p>}
              </>
            ) : null}
            <p>{txt("Sistèm nan pa pran desizyon admisyon otomatik.")}</p>
          </div>
        ) : state?.status === "expired" ? (
          <div className="admission-test-state admission-test-error"><Clock3 /><strong>{txt("Tan tès la fini.")}</strong><p>{txt("Tantativ sa a fini. Kontakte administrasyon CEBB la pou asistans.")}</p></div>
        ) : state?.status === "ready" ? (
          <div className="admission-test-state">
            <ShieldCheck /><strong>{txt("Tès la pare")}: {txt(state.grade)}</strong>
            <p>{state.questionCount} {txt("kesyon chwa miltip")} · {state.durationMinutes} {txt("minit")} · {txt("yon sèl tantativ")}. {txt("Revèy la kòmanse lè ou peze Kòmanse.")} {txt("Koreksyon an fèt otomatikman epi nòt la ap parèt tousuit apre soumèt.")}</p>
            <button className="button button-primary" type="button" onClick={startAttempt} disabled={start.isPending}>{start.isPending ? txt("N ap kòmanse…") : txt("Kòmanse tès admisyon an")}</button>
            {start.isError && <p className="form-error" role="alert">{txt("Nou pa t kapab kòmanse tès la. Eseye ankò.")}</p>}
          </div>
        ) : state?.status === "in_progress" ? (
          <>
            <div className="admission-test-toolbar">
              <strong>{txt("Nivo")}: {txt(state.grade)}</strong>
              <span className={secondsLeft !== null && secondsLeft < 120 ? "admission-timer admission-timer-warning" : "admission-timer"} aria-live="off"><Clock3 size={16} />{txt("Tan ki rete")}: {timerLabel}</span>
            </div>
            <div className="admission-test-progress">{txt("Repons ranpli")}: {answeredCount}/{questions.length}</div>
            <form className="admission-test-form" onSubmit={event => { event.preventDefault(); submitNow(false); }}>
              {questions.map((question, index) => (
                <fieldset className="admission-question" key={question.id} disabled={submit.isPending || (secondsLeft !== null && secondsLeft <= 0)}>
                  <legend><span>{txt("Kesyon")} {index + 1} · {txt(question.subject)}</span></legend>
                  <p>{question.prompt}</p>
                  {question.type === "mcq" ? (
                    <div className="admission-options">
                      {question.choices.map((choice, choiceIndex) => (
                        <label className="admission-option" key={`${question.id}-${choiceIndex}`}>
                          <input type="radio" name={question.id} checked={answers[question.id] === choiceIndex} onChange={() => updateAnswer(question.id, choiceIndex)} />
                          <span>{choice}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <label className="admission-written-answer">
                      <span>{txt(question.type === "short" ? "Repons kout" : "Repons long")}</span>
                      <textarea
                        value={typeof answers[question.id] === "string" ? answers[question.id] as string : ""}
                        onChange={event => updateAnswer(question.id, event.target.value)}
                        maxLength={question.type === "short" ? 1000 : 4000}
                        rows={question.type === "short" ? 3 : 6}
                        placeholder={txt(question.type === "short" ? "Ekri repons kout ou la…" : "Ekri repons ou epi montre etap oswa rezonman ou…")}
                      />
                    </label>
                  )}
                </fieldset>
              ))}
              {submitError && <div className="inline-error" role="alert">{submitError}</div>}
              <div className="admission-test-submitbar"><small>{txt("Apre soumèt, nòt ou ap parèt tousuit.")}</small><button className="button button-primary" type="submit" disabled={submit.isPending || (secondsLeft !== null && secondsLeft <= 0)}>{submit.isPending ? txt("Ap voye…") : txt("Soumèt tès la")}</button></div>
            </form>
          </>
        ) : null}
      </section>
    </main>
  );
}
