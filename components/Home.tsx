import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import Effects from "@/components/Effects";
import ThemeToggle from "@/components/ThemeToggle";
import Certificates, { type Cert } from "@/components/Certificates";
import HeroDeck from "@/components/HeroDeck";
import MobileMenu from "@/components/MobileMenu";
import StickyCta from "@/components/StickyCta";
import ContactActions from "@/components/ContactActions";
import StudentCarousel from "@/components/StudentCarousel";
import LangSwitch from "@/components/LangSwitch";
import { STUDENTS } from "@/lib/students";
import { asset, SITE_URL, NAME, BRAND, TELEGRAM, CHANNEL, MAPS } from "@/lib/site";
import { dicts, localePath, type Locale } from "@/lib/i18n";

const CERT_FILES = ["ielts-2026", "ielts-2026-may", "celta", "british-council", "ielts-retake-2025", "ielts-2025", "duolingo", "cefr"] as const;

function buildLd(locale: Locale) {
  const t = dicts[locale];
  const url = `${SITE_URL}${localePath(locale)}`;
  const lang = locale;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: BRAND,
        alternateName: ["IELTSBoost", "IELTS Boost Anasxon Yunusov", "IELTS Boost Anasxon Yunosov", "IELTS Boost Anaskhon Yunusov", `${NAME} IELTS`],
        inLanguage: ["uz", "en"],
        publisher: { "@id": `${SITE_URL}/#org` },
      },
      {
        "@type": ["EducationalOrganization", "Organization"],
        "@id": `${SITE_URL}/#org`,
        name: BRAND,
        alternateName: ["IELTSBoost", "IELTS Boost by Anasxon Yunusov", "IELTS Boost by Anaskhon Yunusov"],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/img/logo.png`,
        image: `${SITE_URL}/img/logo.png`,
        description: t.ld.orgDesc,
        founder: { "@id": `${SITE_URL}/#person` },
        sameAs: [CHANNEL, TELEGRAM],
        knowsAbout: ["IELTS", "IELTS Speaking", "IELTS Writing", "IELTS Listening", "IELTS Reading", "English language teaching"],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: NAME,
        alternateName: ["Anaskhon Yunusov", "Anaskhon Yunusov IELTS", "Anaskhan Yunusov", "Anasxon Yunosov", "Анасхон Юнусов"],
        jobTitle: t.ld.jobTitle,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/img/logo.png`,
        worksFor: { "@id": `${SITE_URL}/#org` },
        sameAs: [TELEGRAM, CHANNEL],
        knowsAbout: ["IELTS", "CELTA", "English language teaching"],
        hasCredential: [
          { "@type": "EducationalOccupationalCredential", name: t.ld.credCelta, credentialCategory: "certificate", recognizedBy: { "@type": "Organization", name: "Cambridge Assessment English" } },
          { "@type": "EducationalOccupationalCredential", name: t.ld.credIelts, credentialCategory: "certificate" },
          { "@type": "EducationalOccupationalCredential", name: t.ld.credBc, credentialCategory: "certificate", recognizedBy: { "@type": "Organization", name: "British Council" } },
        ],
      },
      {
        "@type": "Course",
        "@id": `${url}#course`,
        name: t.ld.courseName,
        description: t.ld.courseDesc,
        provider: { "@id": `${SITE_URL}/#org` },
        instructor: { "@id": `${SITE_URL}/#person` },
        inLanguage: lang,
        educationalLevel: t.ld.level,
        teaches: ["IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking"],
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "onsite", instructor: { "@id": `${SITE_URL}/#person` } },
        url: `${url}#contact`,
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: t.meta.title,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/opengraph-image.png`, width: 1200, height: 630 },
        inLanguage: lang,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: lang,
        mainEntity: t.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

export default function Home({ locale }: { locale: Locale }) {
  const t = dicts[locale];
  const certs: Cert[] = CERT_FILES.map((f, i) => ({
    src: asset(`/img/${f}.webp`),
    sm: asset(`/img/${f}-sm.webp`),
    alt: t.certs.items[i].alt,
    title: t.certs.items[i].title,
    meta: t.certs.items[i].meta,
  }));
  const lb = { close: t.ui.close, prev: t.ui.prev, next: t.ui.next, viewer: t.ui.viewer };
  const nav: [string, string][] = [
    ["#about", t.nav.about],
    ["#certificates", t.nav.certificates],
    ["#students", t.nav.students],
    ["#faq", t.nav.faq],
    ["#contact", t.nav.contact],
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLd(locale)) }} />
      <Effects topLabel={t.ui.toTop} />
      <a className="skip" href="#main">{t.ui.skip}</a>

      <header className="top">
        <div className="wrap navbar">
          <a href="#top" className="brand" aria-label={`${BRAND} — ${t.ui.home}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/logo.png")} alt="" width="32" height="32" />
            <span>{BRAND}</span>
          </a>
          <nav aria-label={t.ui.primary}>
            {nav.slice(0, 4).map(([h, l]) => <a key={h} href={h}>{l}</a>)}
          </nav>
          <div className="right">
            <LangSwitch locale={locale} label={t.ui.lang} />
            <a className="btn sm" href={TELEGRAM} target="_blank" rel="noopener">{t.ui.join}</a>
            <ThemeToggle labels={{ toLight: t.ui.themeToLight, toDark: t.ui.themeToDark }} />
            <MobileMenu
              telegram={TELEGRAM}
              links={nav}
              cta={t.hero.cta}
              labels={{ open: t.ui.menuOpen, close: t.ui.menuClose, menu: t.ui.menuLabel }}
            />
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="spot" aria-hidden="true" />
          <div className="grid-bg" aria-hidden="true" />
          <div className="blob b1" aria-hidden="true" /><div className="blob b2" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{t.hero.eyebrow}</p>
              <h1>
                <span className="ln"><span>Anasxon</span></span>
                <span className="ln"><span>Yunusov</span></span>
                <span className="sr">{` — ${BRAND}${t.hero.h1Suffix}`}</span>
              </h1>
              <p className="lead">{t.hero.lead}</p>
              <div className="actions">
                <a className="btn" href={TELEGRAM} target="_blank" rel="noopener">{t.hero.cta} <span aria-hidden="true">→</span></a>
                <a className="btn ghost" href={CHANNEL} target="_blank" rel="noopener">{t.hero.channel}</a>
              </div>
            </div>
            <HeroDeck
              items={certs.map((c) => ({ src: c.sm, alt: c.alt, title: c.title, meta: c.meta }))}
              labels={{ aria: t.ui.deckAria, prev: t.ui.deckPrev, next: t.ui.deckNext, swipe: t.ui.swipe }}
            />
            <dl className="stats">
              <div><dt>{t.hero.years}</dt><dd><CountUp to={10} decimals={0} suffix="+" /></dd></div>
              <div><dt>{t.hero.academic}</dt><dd><CountUp to={8} /></dd></div>
              <div><dt>{t.hero.top}</dt><dd><CountUp to={8.5} /></dd></div>
            </dl>
          </div>
          <div className="scroll" aria-hidden="true"><i /></div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[0, 1].map((n) => (
              <ul key={n}>{t.words.map((w) => <li key={w}>{w}</li>)}</ul>
            ))}
          </div>
          <div className="track rev">
            {[0, 1].map((n) => (
              <ul key={n}>{[...t.words].reverse().map((w) => <li key={w}>{w}</li>)}</ul>
            ))}
          </div>
        </div>

        <section id="about" className="sec">
          <div className="wrap">
            <Reveal><p className="eyebrow">{t.about.eyebrow}</p><h2>{t.about.h2}</h2></Reveal>
            <dl className="facts">
              {t.about.facts.map((f, i) => (
                <Reveal key={f.k} delay={i * 80}>
                  <div className="fact"><dt>{f.k}</dt><dd>{f.v}</dd></div>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section id="certificates" className="sec">
          <div className="wrap">
            <Reveal><p className="eyebrow">{t.certs.eyebrow}</p><h2>{t.certs.h2}</h2></Reveal>
            <Certificates items={certs} enlarge={t.certs.enlarge} labels={lb} />
          </div>
        </section>

        <section id="students" className="sec sc-sec">
          <div className="wrap">
            <Reveal><p className="eyebrow">{t.students.eyebrow}</p><h2>{t.students.h2}</h2></Reveal>
          </div>
          <StudentCarousel
            items={STUDENTS.map((x) => ({ ...x, thumb: asset(`/img/students/${x.id}-thumb.webp`), full: asset(`/img/students/${x.id}-full.webp`) }))}
            labels={t.students}
            lb={lb}
          />
          <div className="wrap"><p className="note">{t.students.note}</p></div>
        </section>

        <section id="faq" className="sec">
          <div className="wrap narrow">
            <Reveal><p className="eyebrow">{t.faq.eyebrow}</p><h2>{t.faq.h2}</h2></Reveal>
            <div className="faq">
              {t.faq.items.map((f, i) => (
                <Reveal key={f.q} delay={i * 60}>
                  <details>
                    <summary>{f.q}<span aria-hidden="true" /></summary>
                    <p>{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="sec cta">
          <div className="wrap">
            <div className="outline" aria-hidden="true"><span>IELTS BOOST · IELTS BOOST · IELTS BOOST · IELTS BOOST ·</span></div>
            <Reveal>
              <p className="eyebrow">{t.contact.eyebrow}</p>
              <h2 className="big">{t.contact.h2[0]}<br />{t.contact.h2[1]}</h2>
              <p className="lead">{t.contact.leadPre}<strong>@Yunusov_A1</strong>{t.contact.leadPost}</p>
              <div className="actions">
                <a className="btn" href={TELEGRAM} target="_blank" rel="noopener">{t.contact.cta} <span aria-hidden="true">→</span></a>
                <a className="btn ghost" href={MAPS} target="_blank" rel="noopener">{t.contact.maps}</a>
              </div>
              <ContactActions
                handle="@Yunusov_A1"
                url={CHANNEL}
                title={`${NAME} — ${BRAND}`}
                labels={{ copy: t.contact.copy, copied: t.contact.copied, share: t.contact.share, channel: t.contact.channel }}
              />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <span>{t.footer.rights}</span>
          <span className="links"><a href={TELEGRAM} target="_blank" rel="noopener">{t.footer.telegram}</a><a href={CHANNEL} target="_blank" rel="noopener">{t.footer.channel}</a></span>
          <a className="pw" href="https://bilaldev.uz" target="_blank" rel="noopener" aria-label={`${t.footer.powered} bilaldev.uz`}>
            <i aria-hidden="true" />
            <span>{t.footer.powered}</span>
            <b>bilaldev.uz</b>
            <em aria-hidden="true">↗</em>
          </a>
        </div>
      </footer>
      <StickyCta href={TELEGRAM} label={t.ui.stickyCta} />
    </>
  );
}
