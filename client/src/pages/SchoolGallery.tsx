import { useState } from "react";
import { ArrowLeft, Image, ShieldCheck } from "lucide-react";
import { LanguageContext, tr, type Language } from "@/lib/language";
import { trpc } from "@/lib/trpc";

function readLanguage(): Language {
  try { return localStorage.getItem("edukont.language") === "fr" ? "fr" : "ht"; } catch { return "ht"; }
}

export default function SchoolGallery() {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const query = trpc.school.gallery.publicList.useQuery(undefined, { refetchOnWindowFocus: false });
  const txt = (text: string) => tr(language, text);
  const toggleLanguage = () => {
    const next = language === "ht" ? "fr" : "ht";
    setLanguage(next);
    try { localStorage.setItem("edukont.language", next); } catch { /* Language preference is optional. */ }
  };
  return <LanguageContext.Provider value={language}><main className="public-gallery-shell" lang={language}>
    <header className="public-gallery-nav"><a className="public-gallery-brand" href="/"><img src="/cebb-crest-digitized.png" alt={txt("Anblèm dijital CEBB")} /><span><strong>Collège Évangélique Baptiste de Beaumont</strong><small>CEBB · EduKont</small></span></a><div><button className="language-toggle" type="button" onClick={toggleLanguage}><span>{language === "ht" ? "FR" : "HT"}</span>{language === "ht" ? "Français" : "Kreyòl"}</button><a className="button button-outline" href="/"><ArrowLeft size={15} />{txt("Retounen")}</a></div></header>
    <section className="public-gallery-content"><span className="eyebrow">{txt("Kominote CEBB")}</span><h1>{txt("Galri foto elèv yo")}</h1><p className="public-gallery-intro">{txt("Foto ki parèt isit la gen konsantman ekri responsab legal la epi administrasyon CEBB apwouve yo.")}</p><div className="public-gallery-privacy"><ShieldCheck size={18} /><span>{txt("Pou pwoteje vi prive elèv yo, se sèlman foto otorize ki parèt. Nou pa montre non konplè elèv yo.")}</span></div>
      {query.isLoading ? <div className="public-gallery-empty"><Image size={26} /><p>{txt("N ap chaje galri a…")}</p></div> : query.isError ? <div className="public-gallery-empty" role="alert"><p>{txt("Galri a pa disponib kounye a. Eseye ankò pita.")}</p></div> : query.data?.length ? <div className="public-gallery-grid">{query.data.map(item => <article className="public-gallery-card" key={item.id}><img src={item.imageUrl} alt={item.title} loading="lazy" /><div><h2>{item.title}</h2>{item.caption && <p>{item.caption}</p>}</div></article>)}</div> : <div className="public-gallery-empty"><Image size={26} /><strong>{txt("Galri a vid pou kounye a")}</strong><p>{txt("Nou poko pibliye foto. Galri a ap rete vid jiskaske gen konsantman ekri epi apwobasyon administrasyon an.")}</p></div>}
      <footer className="public-gallery-footer">© 2026 EduKont · Collège Évangélique Baptiste de Beaumont (CEBB)</footer>
    </section>
  </main></LanguageContext.Provider>;
}
