import { useState, type FormEvent } from "react";
import { Check, Eye, EyeOff, ImagePlus, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { tr, useLanguage } from "@/lib/language";
import { trpc } from "@/lib/trpc";

export default function SchoolGalleryAdmin() {
  const language = useLanguage();
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const utils = trpc.useUtils();
  const query = trpc.school.admin.galleryList.useQuery(undefined, { refetchOnWindowFocus: false });
  const upload = trpc.school.admin.uploadGalleryPhoto.useMutation({
    onSuccess: async () => {
      await Promise.all([utils.school.admin.galleryList.invalidate(), utils.school.gallery.publicList.invalidate()]);
      setTitle("");
      setCaption("");
      setImageFile(null);
      setConsentConfirmed(false);
      toast.success(tr(language, "Foto a antre pou modération; li poko piblik."));
      const input = document.getElementById("school-gallery-file") as HTMLInputElement | null;
      if (input) input.value = "";
    },
    onError: error => toast.error(`${tr(language, "Upload foto a echwe.")} ${error.message}`),
  });
  const moderate = trpc.school.admin.setGalleryStatus.useMutation({
    onSuccess: async () => {
      await Promise.all([utils.school.admin.galleryList.invalidate(), utils.school.gallery.publicList.invalidate()]);
    },
    onError: error => toast.error(`${tr(language, "Pa t kapab mete estati foto a ajou.")} ${error.message}`),
  });
  const txt = (text: string) => tr(language, text);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!imageFile || !consentConfirmed) return;
    const imageBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error(txt("Pa t kapab li fichye a.")));
      reader.onload = () => {
        const value = String(reader.result ?? "");
        const separator = value.indexOf(",");
        if (separator < 0) reject(new Error(txt("Pa t kapab li fichye a.")));
        else resolve(value.slice(separator + 1));
      };
      reader.readAsDataURL(imageFile);
    }).catch(error => {
      toast.error(error instanceof Error ? error.message : txt("Pa t kapab li fichye a."));
      return "";
    });
    if (!imageBase64) return;
    upload.mutate({ title: title.trim(), caption: caption.trim(), imageBase64, mimeType: imageFile.type as "image/jpeg" | "image/png" | "image/webp", consentConfirmed: true });
  };

  return <section className="school-media-page">
    <header className="school-media-heading"><div><span className="eyebrow">{txt("Pwoteksyon elèv yo")}</span><h2>{txt("Galri foto CEBB")}</h2><p>{txt("Tout foto kòmanse an atant. Se admin ki ka apwouve, epi sèlman foto ak konsantman ekri konfime parèt piblikman.")}</p></div><a className="button button-outline" href="/galri" target="_blank" rel="noreferrer">{txt("Gade galri piblik la")}</a></header>

    <form className="panel school-upload-form" onSubmit={event => void submit(event)}>
      <div className="panel-heading"><div><span className="eyebrow">{txt("Nouvo foto")}</span><h3>{txt("Ajoute yon foto ki otorize")}</h3><p>{txt("PNG, JPEG oswa WebP · maksimòm 3 MiB. Metadata sansib retire anvan depo.")}</p></div><ImagePlus size={22} /></div>
      <div className="form-grid">
        <label className="field-wrap"><span>{txt("Tit")}</span><input className="field-input" required maxLength={160} value={title} onChange={event => setTitle(event.target.value)} /></label>
        <label className="field-wrap"><span>{txt("Lejand (opsyonèl)")}</span><input className="field-input" maxLength={500} value={caption} onChange={event => setCaption(event.target.value)} /></label>
        <label className="field-wrap field-span-2"><span>{txt("Fichye imaj")}</span><input id="school-gallery-file" className="field-input" type="file" accept="image/jpeg,image/png,image/webp" required onChange={event => setImageFile(event.target.files?.[0] ?? null)} /><small className="field-hint">{txt("Pa mete non konplè elèv nan tit oswa lejand piblik la.")}</small></label>
        <label className="consent-check field-span-2"><input type="checkbox" checked={consentConfirmed} onChange={event => setConsentConfirmed(event.target.checked)} required /><span><strong>{txt("Mwen konfime konsantman ekri responsab legal la egziste epi li kouvri piblikasyon foto sa a.")}</strong><small>{txt("San konsantman sa a, pa telechaje foto a. Apwobasyon admin obligatwa apre upload.")}</small></span><ShieldCheck size={20} /></label>
      </div>
      <div className="modal-actions"><button className="button button-primary" type="submit" disabled={!imageFile || !consentConfirmed || upload.isPending}><ImagePlus size={16} />{txt(upload.isPending ? "Ap telechaje…" : "Telechaje pou moderasyon")}</button></div>
    </form>

    <section className="gallery-admin-list"><div className="panel-heading"><div><span className="eyebrow">{txt("Moderasyon")}</span><h3>{txt("Foto yo")}</h3><p>{txt("Foto kache ak foto an atant rete vizib pou admin sèlman.")}</p></div><span className="soft-count">{query.data?.length ?? 0}</span></div>
      {query.isLoading ? <p className="inline-empty">{txt("N ap chaje galri a…")}</p> : query.isError ? <div className="inline-error" role="alert">{txt("Pa t kapab chaje galri a.")}</div> : query.data?.length ? <div className="gallery-admin-grid">{query.data.map(item => <article className="panel gallery-admin-card" key={item.id}>
        <img src={item.imageUrl} alt={item.title} loading="lazy" />
        <div className="gallery-admin-copy"><div className="gallery-admin-title"><strong>{item.title}</strong><span className={`status-pill status-${item.status === "approved" ? "positive" : item.status === "hidden" ? "neutral" : "warning"}`}>{txt(item.status === "approved" ? "Apwouve" : item.status === "hidden" ? "Kache" : "An atant")}</span></div>
          {item.caption && <p>{item.caption}</p>}
          <small>{txt("Konsantman konfime pa")}: {item.consentConfirmedByEmail}</small>
          {item.approvedByEmail && <small>{txt("Dènye apwobasyon")}: {item.approvedByEmail}</small>}
          <div className="gallery-admin-actions">
            {item.status !== "approved" && item.consentConfirmed && <button className="button button-primary button-small" type="button" disabled={moderate.isPending} onClick={() => moderate.mutate({ id: item.id, status: "approved" })}><Check size={14} />{txt("Apwouve piblikasyon")}</button>}
            {item.status !== "hidden" && <button className="button button-outline button-small" type="button" disabled={moderate.isPending} onClick={() => moderate.mutate({ id: item.id, status: "hidden" })}><EyeOff size={14} />{txt("Kache")}</button>}
            {item.status === "hidden" && <span className="gallery-hidden-note"><Eye size={14} />{txt("Kache pou piblik la")}</span>}
          </div>
        </div>
      </article>)}</div> : <div className="empty-state"><span><ImagePlus size={22} /></span><strong>{txt("Galri a vid pou kounye a")}</strong><p>{txt("Pa gen foto elèv ki ajoute. Li rete vid jiskaske gen konsantman ekri epi admin apwouve foto a.")}</p></div>}
    </section>
  </section>;
}
