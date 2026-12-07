import { useEffect } from "react";
import { BookOpen, CalendarDays, CheckCircle2, CreditCard, GraduationCap, LogOut, ShieldCheck, UsersRound, WalletCards } from "lucide-react";
import { Button } from "@/components/ui/button";
import ParentFeedbackForm from "@/components/school/ParentFeedbackForm";
import { trpc } from "@/lib/trpc";
import { tr, useLanguage, type Language } from "@/lib/language";
import { calculateAnnualAverage, calculateTermAverages, SCHOOL_TERMS } from "@shared/grades";

function money(value: number) {
  return `${Math.round(value).toLocaleString("fr-FR")} Gdes`;
}

function dateLabel(value: string | null | undefined, language: Language) {
  if (!value) return "—";
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return "—";
  const months = language === "fr"
    ? ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]
    : ["janv.", "fev.", "mas", "avr.", "me", "jen", "jiyè", "out", "sept.", "okt.", "nov.", "des."];
  return `${day} ${months[month - 1]} ${year}`;
}

function ageFrom(dateOfBirth: string | null | undefined) {
  if (!dateOfBirth) return null;
  const birth = new Date(`${dateOfBirth.slice(0, 10)}T12:00:00`);
  if (Number.isNaN(birth.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now.getMonth() < birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())) age -= 1;
  return age >= 0 ? age : null;
}

type ClassSummaryData = { classId: string; name: string; studentCount: number; femaleCount: number; maleCount: number; unspecifiedGenderCount: number };

const EMPTY_PORTAL_CATEGORIES = [
  { id: "classes", label: "Klas", detail: "Kantite elèv ak estatistik pa sèks, san non oswa dosye lòt timoun.", icon: BookOpen },
  { id: "grades", label: "Nòt", detail: "Paran ki verifye ka wè nòt pitit li sèlman; kont elèv pa wè nòt.", icon: GraduationCap },
  { id: "attendance", label: "Prezans", detail: "Se prezans timoun paran verifye a sèlman ki ka parèt.", icon: CalendarDays },
  { id: "payments", label: "Peman fizik", detail: "Peman fèt lekòl oswa bank; admin antre fich la apre verifikasyon. Montan prive pou admin ak paran ki lye a.", icon: WalletCards },
] as const;

function ClassSummary({ summary, id }: { summary: ClassSummaryData; id?: string }) {
  const language = useLanguage();
  return <section className="portal-class-summary" id={id}>
    <div className="portal-section-heading"><span className="portal-icon"><UsersRound size={18} /></span><div><h3>{tr(language, "Rezime klas la")} · {tr(language, summary.name)}</h3><p>{tr(language, "Estatistik an jeneral; non ak dosye lòt elèv yo rete prive.")}</p></div></div>
    <div className="portal-count-grid">
      <div><strong>{summary.studentCount}</strong><span>{tr(language, "Elèv nan klas la")}</span></div>
      <div><strong>{summary.femaleCount}</strong><span>{tr(language, "Fi")}</span></div>
      <div><strong>{summary.maleCount}</strong><span>{tr(language, "Gason")}</span></div>
      <div><strong>{summary.unspecifiedGenderCount}</strong><span>{tr(language, "Pa espesifye")}</span></div>
    </div>
  </section>;
}

export default function FamilyPortal({ onLogout, onLanguageChange }: { onLogout: () => Promise<void>; onLanguageChange: (language: Language) => void }) {
  const language = useLanguage();
  const query = trpc.school.portal.getData.useQuery(undefined, { retry: false, refetchOnWindowFocus: false });
  const txt = (text: string) => tr(language, text);
  const portal = query.data;
  const noLinkedData = !query.isLoading && !portal;
  const accessDenied = query.error?.data?.code === "FORBIDDEN";

  useEffect(() => {
    document.title = language === "fr" ? "CEBB — Espace famille | EduKont" : "CEBB — Espas fanmi | EduKont";
    document.documentElement.lang = language;
  }, [language]);

  return <main className="portal-shell" lang={language}>
    <header className="portal-topbar">
      <a className="portal-brand" href="/" aria-label="EduKont CEBB"><img src="/cebb-crest-digitized.png" alt={txt("Anblèm dijital CEBB")} /><span><strong>Collège Évangélique Baptiste de Beaumont</strong><small>CEBB · EduKont</small></span></a>
      <div className="portal-actions"><button className="language-toggle" type="button" onClick={() => onLanguageChange(language === "ht" ? "fr" : "ht")}><span>{language === "ht" ? "FR" : "HT"}</span>{language === "ht" ? "Français" : "Kreyòl"}</button><Button variant="outline" onClick={() => void onLogout()}><LogOut size={16} />{txt("Dekonekte")}</Button></div>
    </header>
    <section className="portal-content">
      <div className="portal-welcome" id="portal-family-overview"><span className="eyebrow">CEBB · Beaumont</span><h1>{txt("Espas prive fanmi an")}</h1><p>{txt("Ou ka wè enfòmasyon ki asosye ak kont ou sèlman. Lòt dosye elèv yo rete prive.")}</p></div>
      <div className="portal-privacy-note"><ShieldCheck size={18} /><p>{txt("Pa gen lis lòt elèv, laj, nòt oswa peman fanmi yo nan espas sa a. Sèl rezime klas an jeneral ki vizib.")}</p></div>
      {portal?.access === "parent" && <nav className="portal-quick-nav" aria-label={txt("Navige rapid")}>
        <strong>{txt("Navige rapid")}</strong><a href="#portal-family-overview">{txt("Apèsi")}</a>
        {portal.children.flatMap(({ student, classSummary }) => [
          <a key={`class-${student.id}`} href={`#class-${student.id}`}>{txt("Klas")} · {student.name}</a>,
          <a key={`grades-${student.id}`} href={`#grades-${student.id}`}>{txt("Nòt")} · {student.name}</a>,
          <a key={`attendance-${student.id}`} href={`#attendance-${student.id}`}>{txt("Prezans")} · {student.name}</a>,
          <a key={`payments-${student.id}`} href={`#payments-${student.id}`}>{txt("Peman")} · {student.name}</a>,
        ])}
      </nav>}
      {portal?.access === "student" && <nav className="portal-quick-nav" aria-label={txt("Navige rapid")}><strong>{txt("Navige rapid")}</strong><a href="#student-class-summary">{txt("Klas pa ou")}</a></nav>}
      {noLinkedData && <nav className="portal-quick-nav portal-quick-nav-empty" aria-label={txt("Navige rapid")}><strong>{txt("Navige rapid")}</strong>{EMPTY_PORTAL_CATEGORIES.map(({ id, label }) => <a key={id} href={`#portal-category-${id}`}>{txt(label)}</a>)}</nav>}
      {query.isLoading && <div className="portal-state"><span className="loading-mark"><img src="/cebb-crest-digitized.png" alt="" /></span><p>{txt("N ap chèche dosye ki lye ak kont ou a…")}</p></div>}
      {query.isError && <div className="portal-state portal-denied"><ShieldCheck size={28} /><h2>{txt(accessDenied ? "Pa gen dosye ki lye ak kont sa a" : "Portal la pa disponib kounye a")}</h2><p>{txt(accessDenied ? "Kont ou a pa asosye ak yon dosye paran oswa elèv. Kontakte administrasyon CEBB la pou yo verifye imèl la." : "Nou pa t kapab chaje enfòmasyon yo kounye a. Eseye ankò pita oswa kontakte administrasyon CEBB la.")}</p><a href="mailto:bijouxroosevelt0@gmail.com">bijouxroosevelt0@gmail.com</a></div>}
      {noLinkedData && <section className="portal-empty-categories" aria-label={txt("Kategori portal la")}><div className="portal-section-heading"><span className="portal-icon"><ShieldCheck size={18} /></span><div><h2>{txt("Kategori portal la")}</h2><p>{txt("Kategori yo rete vizib; done prive yo parèt sèlman apre verifikasyon ak lyen dosye a.")}</p></div></div><div className="portal-category-grid">{EMPTY_PORTAL_CATEGORIES.map(({ id, label, detail, icon: Icon }) => <article className="portal-category-card" id={`portal-category-${id}`} key={id}><span className="portal-icon"><Icon size={18} /></span><div><h3>{txt(label)}</h3><p>{txt(detail)}</p></div></article>)}</div></section>}
      {portal?.access === "parent" && <div className="portal-child-list">{portal.children.map(({ student, grades, attendance, payments, classSummary }) => {
        const totalPaid = payments.reduce((sum, payment) => sum + payment.amount, 0);
        const balance = Math.max(0, student.totalFee - totalPaid);
        const age = ageFrom(student.dateOfBirth);
        const years = [...new Set(grades.map(grade => grade.schoolYear).filter(Boolean))].sort().reverse();
        const annualSummary = years.map(schoolYear => ({
          schoolYear,
          terms: SCHOOL_TERMS.map(term => ({ term, average: calculateTermAverages(grades.filter(grade => grade.schoolYear === schoolYear && grade.term === term)).termAverage })),
          annual: calculateAnnualAverage(grades, schoolYear),
        }));
        return <article className="portal-child-card" id={`child-${student.id}`} key={student.id}>
          <div className="portal-child-head"><span className="portal-child-avatar">{student.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")}</span><div><span className="eyebrow">{txt("Dosye pitit ou")}</span><h2>{student.name}</h2><p><BookOpen size={15} />{txt(classSummary.name)}</p></div><span className="portal-private-tag"><ShieldCheck size={14} />{txt("Prive pou fanmi an")}</span></div>
          <div className="portal-child-facts"><div><small>{txt("Laj pitit ou")}</small><strong>{age === null ? "—" : `${age} ${txt("an")}`}</strong></div><div><small>{txt("Dat enskripsyon")}</small><strong>{dateLabel(student.enrolledOn, language)}</strong></div><div><small>{txt("Frè trimès la")}</small><strong>{money(student.totalFee)}</strong></div><div><small>{txt("Balans pitit ou")}</small><strong>{money(balance)}</strong></div></div>
          <ClassSummary summary={classSummary} id={`class-${student.id}`} />
          <div className="portal-child-columns">
            <section className="portal-private-section" id={`grades-${student.id}`}><div className="portal-section-heading"><span className="portal-icon"><GraduationCap size={18} /></span><div><h3>{txt("Nòt pitit ou")}</h3><p>{txt("Se rezilta pitit ou sèlman; pa gen mwayèn lòt elèv.")}</p></div></div>{grades.length ? <div className="portal-record-list">{grades.slice().sort((a, b) => b.date.localeCompare(a.date)).map((grade) => <div className="portal-record-row" key={grade.id}><span>{txt(grade.subject)} · {txt(grade.term)}{grade.schoolYear ? ` · ${grade.schoolYear}` : ""}</span><strong>{grade.score}/{grade.maxScore || 100}</strong><small>{dateLabel(grade.date, language)}</small></div>)}</div> : <p className="portal-empty">{txt("Pa gen nòt pou montre kounye a.")}</p>}{annualSummary.map(summary => <div className="portal-record-list" key={summary.schoolYear} style={{ marginTop: 14 }}><div className="portal-record-row"><strong>{txt("Ane lekòl la")} · {summary.schoolYear}</strong><strong>{summary.annual === null ? "—" : `${summary.annual.toFixed(1)}/20`}</strong></div>{summary.terms.map(({ term, average }) => <div className="portal-record-row" key={term}><span>{txt(term)}</span><strong>{average === null ? "—" : `${average.toFixed(1)}/10`}</strong></div>)}</div>)}{grades.some(grade => !grade.schoolYear) && <p className="portal-payment-note" style={{ marginTop: 12 }}>{txt("Gen nòt istorik ki poko gen ane lekòl make; yo pa antre nan mwayèn anyèl pou evite melanje ane yo.")}</p>}{portal.children.find(item => item.student.id === student.id)?.annualOutcomes?.slice().sort((a, b) => b.schoolYear.localeCompare(a.schoolYear)).map(item => <div className="portal-record-row" key={item.id}><span>{txt("Mansyon fen ane")} · {item.schoolYear}</span><strong>{item.outcome === "admis" ? "Admis(e)" : item.outcome === "maintenu" ? "Maintenu(e)" : item.outcome === "admis_ailleurs" ? "Admis(e) ailleurs" : "Maintenu(e) ailleurs"}</strong></div>)}</section>
            <section className="portal-private-section" id={`attendance-${student.id}`}><div className="portal-section-heading"><span className="portal-icon"><CalendarDays size={18} /></span><div><h3>{txt("Prezans pitit ou")}</h3><p>{txt("Dosye prezans ki lye ak pitit ou sèlman.")}</p></div></div>{attendance.length ? <div className="portal-record-list">{attendance.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6).map((record) => <div className="portal-record-row" key={record.id}><span>{dateLabel(record.date, language)}</span><strong>{txt(record.status)}</strong></div>)}</div> : <p className="portal-empty">{txt("Pa gen prezans ki anrejistre pou kounye a.")}</p>}</section>
          </div>
          <section className="portal-private-section portal-payment-section" id={`payments-${student.id}`}><div className="portal-section-heading"><span className="portal-icon"><CreditCard size={18} /></span><div><h3>{txt("Peman pitit ou")}</h3><p>{txt("Montan yo disponib pou fanmi ki lye ak dosye a sèlman.")}</p></div><span className="portal-paid-total"><CheckCircle2 size={15} />{money(totalPaid)} · {txt("peye")}</span></div><p className="portal-payment-note">{txt("Fanmi an peye nan lekòl la oswa nan bank; administrasyon an antre enfòmasyon fich fizik la sèlman apre verifikasyon.")}</p>{payments.length ? <div className="portal-record-list">{payments.slice().sort((a, b) => b.paidOn.localeCompare(a.paidOn)).map((payment) => <div className="portal-record-row" key={payment.id}><span>{dateLabel(payment.paidOn, language)} · {txt(payment.method)}</span><strong>{money(payment.amount)}</strong><small>{payment.reference}</small></div>)}</div> : <p className="portal-empty">{txt("Pa gen peman ki anrejistre pou kounye a.")}</p>}</section>
        </article>;
      })}</div>}
      {portal?.access === "parent" && <ParentFeedbackForm />}
      {portal?.access === "student" && <article className="portal-student-card"><span className="portal-child-avatar">{portal.student.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")}</span><div><span className="eyebrow">{txt("Klas pa ou")}</span><h2>{txt(portal.student.className)}</h2><p>{portal.student.name}</p></div><ClassSummary summary={portal.classSummary} id="student-class-summary" /><div className="portal-privacy-note"><ShieldCheck size={18} /><p>{txt("Pou pwoteje tout elèv yo, portal sa a pa montre laj, nòt, prezans, frè oswa non lòt timoun.")}</p></div></article>}
      <footer className="portal-footer"><span>{txt("Collège Évangélique Baptiste de Beaumont")}</span><span>{txt("Pou kesyon sou aksè, kontakte administrasyon lekòl la.")} · <a href="mailto:bijouxroosevelt0@gmail.com">bijouxroosevelt0@gmail.com</a> · <a href="tel:+50936278271">+50936278271 / 32170837</a></span></footer>
    </section>
  </main>;
}
