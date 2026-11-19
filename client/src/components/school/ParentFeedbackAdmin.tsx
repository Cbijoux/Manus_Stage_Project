import { Check, MessageSquareText, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { tr, useLanguage } from "@/lib/language";
import { trpc } from "@/lib/trpc";

export default function ParentFeedbackAdmin() {
  const language = useLanguage();
  const txt = (text: string) => tr(language, text);
  const utils = trpc.useUtils();
  const query = trpc.school.admin.feedbackList.useQuery(undefined, { refetchOnWindowFocus: false });
  const markReviewed = trpc.school.admin.markFeedbackReviewed.useMutation({
    onSuccess: () => utils.school.admin.feedbackList.invalidate(),
    onError: error => toast.error(`${txt("Pa t kapab mete estati fidbak la ajou.")} ${error.message}`),
  });
  return <section className="school-feedback-page">
    <header className="school-media-heading"><div><span className="eyebrow">{txt("Konfidansyalite paran")}</span><h2>{txt("Fidbak prive paran yo")}</h2><p>{txt("Mesaj yo vizib sèlman pou de administratè ki otorize yo; pa gen fonksyon piblikasyon oswa pataj ant paran.")}</p></div><span className="privacy-mark"><ShieldCheck size={17} />{txt("Admin sèlman")}</span></header>
    <section className="panel feedback-admin-list"><div className="panel-heading"><div><span className="eyebrow">{txt("Bwat resepsyon prive")}</span><h3>{txt("Mesaj resevwa")}</h3></div><span className="soft-count">{query.data?.length ?? 0}</span></div>
      {query.isLoading ? <p className="inline-empty">{txt("N ap chaje mesaj yo…")}</p> : query.isError ? <div className="inline-error" role="alert">{txt("Pa t kapab chaje fidbak paran yo.")}</div> : query.data?.length ? <div className="feedback-admin-items">{query.data.map(item => <article className={`feedback-admin-item${item.status === "submitted" ? " feedback-new" : ""}`} key={item.id}>
        <div className="feedback-admin-meta"><span className="feedback-sender"><MessageSquareText size={17} /><strong>{item.parentEmail}</strong></span><span className={`status-pill status-${item.status === "reviewed" ? "positive" : "warning"}`}>{txt(item.status === "reviewed" ? "Revize" : "Nouvo")}</span></div>
        <p>{item.body}</p>
        <div className="feedback-admin-foot"><time>{new Intl.DateTimeFormat(language === "fr" ? "fr-FR" : "ht-HT", { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.createdAt))}</time>{item.status === "submitted" && <button className="button button-outline button-small" type="button" disabled={markReviewed.isPending} onClick={() => markReviewed.mutate({ id: item.id })}><Check size={14} />{txt("Make revize")}</button>}</div>
      </article>)}</div> : <div className="empty-state"><span><MessageSquareText size={22} /></span><strong>{txt("Pa gen fidbak pou kounye a")}</strong><p>{txt("Mesaj paran yo ap parèt isit la apre verifikasyon idantite sou sèvè a.")}</p></div>}
    </section>
  </section>;
}
