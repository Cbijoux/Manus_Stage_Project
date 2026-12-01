import { useEffect, useMemo, useState } from "react";
import { Save, Settings2 } from "lucide-react";
import { toast } from "sonner";
import { tr, useLanguage } from "@/lib/language";
import { trpc } from "@/lib/trpc";

const grades = ["7e AF", "8e AF", "9e AF", "NS1", "NS2", "NS3", "NS4"] as const;

export default function AdmissionQuestionSettings() {
  const language = useLanguage();
  const txt = (text: string) => tr(language, text);
  const utils = trpc.useUtils();
  const query = trpc.school.admin.admissionAssessmentQuestionSettings.useQuery(undefined, { refetchOnWindowFocus: false });
  const [grade, setGrade] = useState<(typeof grades)[number]>("7e AF");
  const [subject, setSubject] = useState("Français");
  const [questionIds, setQuestionIds] = useState<string[]>([]);
  const [durationMinutes, setDurationMinutes] = useState(30);
  const saved = query.data?.grades.find(item => item.grade === grade);
  const save = trpc.school.admin.saveAdmissionAssessmentQuestionSettings.useMutation({
    onSuccess: () => {
      void utils.school.admin.admissionAssessmentQuestionSettings.invalidate();
      toast.success(txt("Paramèt tès la sove."));
    },
    onError: () => toast.error(txt("Pa t kapab sove paramèt tès la.")),
  });
  useEffect(() => {
    if (saved) {
      setQuestionIds(saved.questionIds);
      setDurationMinutes(saved.durationMinutes);
    }
  }, [saved?.grade, saved?.durationMinutes, saved?.questionIds.join(",")]);

  const band = grade.startsWith("NS") ? "NS1–NS4" : "7e–9e AF";
  const questions = useMemo(() => (query.data?.questions ?? []).filter(q => q.gradeBand === band && q.subject === subject), [query.data?.questions, band, subject]);
  const toggle = (id: string) => setQuestionIds(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);

  return (
    <section className="panel admission-question-settings" aria-labelledby="admission-question-settings-title">
      <div className="panel-heading"><div><span className="eyebrow">{txt("Kontwòl administratè")}</span><h3 id="admission-question-settings-title"><Settings2 size={18} />{txt("Konfigire tès admisyon an")}</h3></div><span className="soft-count">{questionIds.length}</span></div>
      <p className="admission-settings-intro">{txt("Chwazi kestyon ki pral parèt pou chak nivo epi fikse dire a. Se kantite kestyon chwazi yo kandida a ap resevwa. Chwa sa yo aplike sèlman pou nouvo tantativ.")}</p>
      {query.isLoading ? <p className="inline-empty">{txt("N ap chaje bank kestyon an…")}</p> : query.isError ? <div className="inline-error" role="alert">{txt("Pa t kapab chaje paramèt admisyon yo.")}</div> : <>
        <div className="admission-settings-controls">
          <label><span>{txt("Nivo")}</span><select value={grade} onChange={event => setGrade(event.target.value as (typeof grades)[number])}>{grades.map(item => <option key={item}>{item}</option>)}</select></label>
          <label><span>{txt("Matyè")}</span><select value={subject} onChange={event => setSubject(event.target.value)}>{query.data?.subjects.map(item => <option key={item}>{item}</option>)}</select></label>
          <label><span>{txt("Dire (minit)")}</span><input type="number" min={1} max={240} step={1} value={durationMinutes} onChange={event => setDurationMinutes(Number(event.target.value))} /></label>
        </div>
        <div className="admission-settings-count">{txt("Kesyon chwazi")}: <strong>{questionIds.length}</strong> · {txt("Disponib pou matyè sa a")}: {questions.length}</div>
        <div className="admission-settings-questions">{questions.map(question => <label className="admission-settings-question" key={question.id}>
          <input type="checkbox" checked={questionIds.includes(question.id)} onChange={() => toggle(question.id)} />
          <span><strong>{question.id} · {question.difficulty}</strong><span>{question.prompt}</span></span>
        </label>)}</div>
        <div className="admission-settings-footer"><small>{txt("Kesyon yo an franse pou kounye a. Valè inisyal yo se 20 kestyon/30 minit pou 7e–9e AF ak 50 kestyon/90 minit pou NS1–NS4. Administratè a ka chanje paramèt yo.")}</small><button className="button button-primary button-small" type="button" disabled={save.isPending || questionIds.length < 1 || questionIds.length > 100 || !Number.isInteger(durationMinutes) || durationMinutes < 1 || durationMinutes > 240} onClick={() => save.mutate({ grade, questionIds, durationMinutes })}><Save size={14} />{save.isPending ? txt("Ap sove…") : txt("Sove paramèt")}</button></div>
      </>}
    </section>
  );
}
