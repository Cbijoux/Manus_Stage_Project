import { useEffect, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ArrowRight,
  ClipboardCheck,
  GraduationCap,
  Image,
  LockKeyhole,
  LogIn,
  ShieldCheck,
  UserPlus,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import { LanguageContext, tr, type Language } from "@/lib/language";
import AdmissionRequestForm from "@/components/school/AdmissionRequestForm";
import FamilyPortal from "@/pages/FamilyPortal";
import Home from "@/pages/Home";
import TeacherWorkspace from "@/components/school/TeacherWorkspace";
import { trpc } from "@/lib/trpc";

const DIRECTOR_EMAIL = "bijouxroosevelt0@gmail.com";
const SCHOOL_ADMIN_EMAILS = new Set([
  DIRECTOR_EMAIL,
  "bijouxchrisling63@gmail.com",
]);
const ACCESS_CATEGORIES = [
  { label: "Enskripsyon", icon: GraduationCap },
  { label: "Klas", icon: BookOpen },
  { label: "Prezans", icon: CalendarDays },
  { label: "Nòt", icon: GraduationCap },
  { label: "Peman fizik", icon: WalletCards },
  { label: "Pèsonèl", icon: UsersRound },
] as const;

function readLanguage(): Language {
  try { return localStorage.getItem("edukont.language") === "fr" ? "fr" : "ht"; } catch { return "ht"; }
}

function LoginScreen({ language, setLanguage, onLogin, loginError }: { language: Language; setLanguage: (language: Language) => void; onLogin: () => void; loginError: string }) {
  const txt = (text: string) => tr(language, text);
  return <main className="access-shell" lang={language}>
    <div className="access-home">
      <header className="access-masthead">
        <div className="access-topline"><span>{txt("Byenvini nan CEBB")} · {txt("Beaumont, Ayiti")}</span><span>{txt("Edikasyon")} · {txt("Lafwa")} · {txt("Avni")}</span></div>
        <div className="access-navbar">
          <div className="access-logo"><img src="/cebb-crest-digitized.png" alt={txt("Anblèm dijital CEBB")} /><span><strong>Collège Évangélique Baptiste de Beaumont</strong><small>CEBB · EduKont</small></span></div>
          <div className="access-navbar-actions"><span className="access-level-chip">Kindergarten–NS4</span><a className="access-contact-button" href={`mailto:${DIRECTOR_EMAIL}`}>{txt("Kontakte nou")} <span aria-hidden="true">↗</span></a></div>
        </div>
      </header>
      <section className="access-main">
        <div className="access-hero">
          <span className="access-hero-kicker"><i aria-hidden="true" />{txt("YON LEKÒL KI KWÈ NAN AVNI OU")}</span>
          <h1>{txt("Aprann jodi a.")}<em>{txt("Dirije demen.")}</em></h1>
          <p>{txt("Nan Collège Évangélique Baptiste de Beaumont, nou akonpaye chak elèv pou l aprann, grandi nan bon prensip, epi prepare tèt li pou lavni.")}</p>
          <div className="access-hero-proof"><ShieldCheck size={17} /><span>{txt("Yon espas dijital ki òganize, bileng epi pwoteje pou kominote CEBB la.")}</span></div>
          <nav className="access-family-options" aria-label={txt("Opsyon pou paran ak responsab")}>
            <a className="access-family-option" href="#admission-title">
              <span className="access-family-option-icon"><UserPlus size={18} /></span>
              <span className="access-family-option-copy"><strong>{txt("Demann admisyon")}</strong><small>{txt("Kòmanse yon demann pou pitit ou a.")}</small></span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="access-family-option access-family-option-test" href="/admission-test">
              <span className="access-family-option-icon"><ClipboardCheck size={18} /></span>
              <span className="access-family-option-copy"><strong>{txt("Tès admisyon")}</strong><small>{txt("Ou gen lyen prive CEBB la? Ouvri tès la la.")}</small></span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </nav>
          <div className="access-module-grid" aria-label={txt("Kategori sistèm lekòl la")}>
            {ACCESS_CATEGORIES.map(({ label, icon: Icon }) => <div className="access-module-card" key={label}><span><Icon size={17} /></span><strong>{txt(label)}</strong></div>)}
          </div>
        </div>
        <section className="access-card">
          <span className="access-kicker"><LockKeyhole size={15} />{txt("Aksè pwoteje")}</span>
          <h2>{txt("Espas dijital CEBB")}</h2>
          <p className="access-description">{txt("Paran oswa responsab ki poko gen kont ka chwazi “Kreye kont”; moun ki deja gen kont chwazi “Konekte”. Nouvo kont yo pase atravè otantifikasyon Manus, epi aksè a done CEBB mande imèl la matche ak dosye pitit la ak verifikasyon administrasyon an.")}</p>
          <div className="access-assurance"><ShieldCheck size={18} /><span>{txt("Admin yo jere sistèm nan. Paran ak elèv yo wè sèlman enfòmasyon ki otorize pou yo.")}</span></div>
          <div className="access-auth-actions">
            <button className="button button-primary access-login-button" type="button" onClick={onLogin}><UserPlus size={17} />{txt("Kreye kont")}</button>
            <button className="button access-login-secondary" type="button" onClick={onLogin}><LogIn size={17} />{txt("Mwen deja gen kont — konekte")}</button>
          </div>
          <p className="access-auth-note">{txt("Kreye kont la ouvri pòtay sekirite Manus la; sèvi ak opsyon kreyasyon kont ki parèt la si ou se nouvo itilizatè.")}</p>
          {loginError && <p className="form-error" role="alert">{loginError}</p>}
          <div className="access-language"><span>{txt("Lang entèfas")}</span><button type="button" className="language-toggle" onClick={() => setLanguage(language === "ht" ? "fr" : "ht")}><span>{language === "ht" ? "FR" : "HT"}</span>{language === "ht" ? "Français" : "Kreyòl"}</button></div>
          <div className="access-contact"><strong>{txt("Sipò lekòl")}</strong><a href={`mailto:${DIRECTOR_EMAIL}`}>bijouxroosevelt0@gmail.com</a><a href="tel:+50936278271">+50936278271 / 32170837</a><span>{txt("Beaumont, Ayiti")}</span></div>
          <div className="access-leadership"><span>{txt("Direktè")}: <strong>BIJOUX Roosevelt</strong></span><span>{txt("Administratè lekòl")}: <strong>Jonas BEAUZILE</strong></span></div>
          <a className="access-gallery-link" href="/galri"><Image size={16} />{txt("Galri foto elèv yo")}</a>
        </section>
      </section>
      <AdmissionRequestForm />
      <footer className="access-footer"><span>© 2026 EduKont · Collège Évangélique Baptiste de Beaumont (CEBB)</span><span>{txt("Konfidansyalite")}</span></footer>
    </div>
  </main>;
}

export default function Access() {
  const auth = useAuth();
  const [language, setLanguage] = useState<Language>(readLanguage);
  const [loginError, setLoginError] = useState("");
  const email = auth.user?.email?.trim().toLowerCase() ?? "";
  const isSchoolAdmin = SCHOOL_ADMIN_EMAILS.has(email);
  const teacherWorkspace = trpc.school.teacher.workspace.useQuery(undefined, {
    enabled: auth.isAuthenticated && !isSchoolAdmin,
    retry: false,
  });

  useEffect(() => {
    try { localStorage.setItem("edukont.language", language); } catch { /* Language preference is optional. */ }
    document.documentElement.lang = language;
    document.title = language === "fr" ? "CEBB — Connexion | EduKont" : "CEBB — Koneksyon | EduKont";
  }, [language]);

  const handleLogin = () => {
    try { startLogin(); } catch { setLoginError(tr(language, "Koneksyon an pa disponib kounye a. Eseye ankò oswa kontakte lekòl la.")); }
  };

  if (auth.loading) return <main className="access-loading"><div className="loading-mark"><img src="/cebb-crest-digitized.png" alt="" /></div><p>{tr(language, "N ap verifye aksè a…")}</p></main>;
  if (!auth.isAuthenticated) return <LanguageContext.Provider value={language}><LoginScreen language={language} setLanguage={setLanguage} onLogin={handleLogin} loginError={loginError} /></LanguageContext.Provider>;

  if (isSchoolAdmin) return <Home currentAdminEmail={email} />;
  if (teacherWorkspace.data?.assignments.length) return <LanguageContext.Provider value={language}><TeacherWorkspace onLogout={auth.logout} onLanguageChange={setLanguage} /></LanguageContext.Provider>;

  return <LanguageContext.Provider value={language}><FamilyPortal onLogout={auth.logout} onLanguageChange={setLanguage} /></LanguageContext.Provider>;
}
