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
import { STUDENTS } from "@/lib/students";
import { asset, SITE_URL, NAME, BRAND, TELEGRAM, CHANNEL, MAPS, FAQ } from "@/lib/site";

const certs: Cert[] = [
  { src: asset("/img/celta.webp"), sm: asset("/img/celta-sm.webp"), alt: "CELTA certificate, Cambridge Assessment English", title: "CELTA — Pass", meta: "Cambridge, Aug 2022" },
  { src: asset("/img/ielts.webp"), sm: asset("/img/ielts-sm.webp"), alt: "IELTS Academic Test Report Form, January 2021", title: "IELTS Academic 7.0", meta: "Jan 2021 · earlier result" },
  { src: asset("/img/british-council.webp"), sm: asset("/img/british-council-sm.webp"), alt: "British Council IELTS Teacher Training Seminar certificate", title: "IELTS teacher training", meta: "British Council, May 2025" },
];

const facts = [
  { k: "10+ years", v: "Teaching experience." },
  { k: "CELTA · Pass", v: "Cambridge English Level 5 Certificate in Teaching English to Speakers of Other Languages, August 2022." },
  { k: "IELTS 8.0", v: "Academic, latest result. Earlier result: 7.0, CEFR level C1, January 2021." },
  { k: "British Council", v: "IELTS teacher training seminar on Writing and Speaking, 7 hours, 13 May 2025." },
];

const words = ["IELTS", "Speaking", "Writing", "Listening", "Reading", "CELTA", "Band 7+", "Offline courses"];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: BRAND,
      alternateName: ["IELTSBoost", "IELTS Boost Anaskhon Yunusov", `${NAME} IELTS`],
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": ["EducationalOrganization", "Organization"],
      "@id": `${SITE_URL}/#org`,
      name: BRAND,
      alternateName: ["IELTSBoost", "IELTS Boost by Anaskhon Yunusov"],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/img/logo.png`,
      image: `${SITE_URL}/img/logo.png`,
      description: "IELTS preparation: offline courses, Speaking and Writing, taught by Anaskhon Yunusov.",
      founder: { "@id": `${SITE_URL}/#person` },
      sameAs: [CHANNEL, TELEGRAM],
      knowsAbout: ["IELTS", "IELTS Speaking", "IELTS Writing", "IELTS Listening", "IELTS Reading", "English language teaching"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: NAME,
      alternateName: ["Anaskhon Yunusov IELTS", "Anaskhan Yunusov", "Анасхон Юнусов"],
      jobTitle: "IELTS teacher, English teacher",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/img/logo.png`,
      worksFor: { "@id": `${SITE_URL}/#org` },
      sameAs: [TELEGRAM, CHANNEL],
      knowsAbout: ["IELTS", "CELTA", "English language teaching"],
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", name: "Cambridge CELTA, Pass", credentialCategory: "certificate", recognizedBy: { "@type": "Organization", name: "Cambridge Assessment English" } },
        { "@type": "EducationalOccupationalCredential", name: "IELTS Academic 8.0", credentialCategory: "certificate" },
        { "@type": "EducationalOccupationalCredential", name: "IELTS Teacher Training Seminar, Writing and Speaking", credentialCategory: "certificate", recognizedBy: { "@type": "Organization", name: "British Council" } },
      ],
    },
    {
      "@type": "Course",
      "@id": `${SITE_URL}/#course`,
      name: "IELTS preparation — offline course",
      description: "Offline IELTS preparation course by Anaskhon Yunusov: Listening, Reading, Writing and Speaking.",
      provider: { "@id": `${SITE_URL}/#org` },
      instructor: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
      educationalLevel: "Intermediate to advanced",
      teaches: ["IELTS Listening", "IELTS Reading", "IELTS Writing", "IELTS Speaking"],
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "onsite", instructor: { "@id": `${SITE_URL}/#person` } },
      url: `${SITE_URL}/#contact`,
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: `${NAME} — ${BRAND}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/opengraph-image.png`, width: 1200, height: 630 },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Effects />
      <a className="skip" href="#main">Skip to content</a>

      <header className="top">
        <div className="wrap navbar">
          <a href="#top" className="brand" aria-label={`${BRAND} — home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/logo.png")} alt="" width="32" height="32" />
            <span>{BRAND}</span>
          </a>
          <nav aria-label="Primary">
            <a href="#about">About</a>
            <a href="#certificates">Certificates</a>
            <a href="#students">Students</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="right">
            <a className="btn sm" href={TELEGRAM} target="_blank" rel="noopener">Join</a>
            <ThemeToggle />
            <MobileMenu telegram={TELEGRAM} />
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
              <p className="eyebrow">IELTS preparation</p>
              <h1>
                <span className="ln"><span>Anaskhon</span></span>
                <span className="ln"><span>Yunusov</span></span>
                <span className="sr">{` — ${BRAND}, IELTS teacher`}</span>
              </h1>
              <p className="lead">English teacher, 10+ years. Cambridge&nbsp;CELTA. IELTS&nbsp;8.0. Offline courses for the score you need.</p>
              <div className="actions">
                <a className="btn" href={TELEGRAM} target="_blank" rel="noopener">Join offline courses <span aria-hidden="true">→</span></a>
                <a className="btn ghost" href={CHANNEL} target="_blank" rel="noopener">Telegram channel</a>
              </div>
            </div>
            <HeroDeck items={certs.map((c) => ({ src: c.sm, alt: c.alt, title: c.title, meta: c.meta }))} />
            <dl className="stats">
              <div><dt>Years teaching</dt><dd><CountUp to={10} decimals={0} suffix="+" /></dd></div>
              <div><dt>IELTS Academic</dt><dd><CountUp to={8} /></dd></div>
              <div><dt>Top student band</dt><dd><CountUp to={8} /></dd></div>
            </dl>
          </div>
          <div className="scroll" aria-hidden="true"><i /></div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[0, 1].map((n) => (
              <ul key={n}>{words.map((w) => <li key={w}>{w}</li>)}</ul>
            ))}
          </div>
        </div>

        <section id="about" className="sec">
          <div className="wrap">
            <Reveal><p className="eyebrow">01 — About</p><h2>Experience and qualifications</h2></Reveal>
            <dl className="facts">
              {facts.map((f, i) => (
                <Reveal key={f.k} delay={i * 80}>
                  <div className="fact"><dt>{f.k}</dt><dd>{f.v}</dd></div>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section id="certificates" className="sec">
          <div className="wrap">
            <Reveal><p className="eyebrow">02 — Proof</p><h2>Certificates</h2></Reveal>
            <Certificates items={certs} />
          </div>
        </section>

                <section id="students" className="sec sc-sec">
          <div className="wrap">
            <Reveal><p className="eyebrow">03 — Students</p><h2>Student certificates</h2></Reveal>
          </div>
          <StudentCarousel items={STUDENTS.map((x) => ({ ...x, thumb: asset(`/img/students/${x.id}-thumb.webp`), full: asset(`/img/students/${x.id}-full.webp`) }))} />
          <div className="wrap"><p className="note">Real IELTS Academic results of IELTS Boost students. Candidate IDs, dates of birth and girls’ photos are hidden. Tap a card to enlarge.</p></div>
        </section>

        <section id="faq" className="sec">
          <div className="wrap narrow">
            <Reveal><p className="eyebrow">04 — FAQ</p><h2>Questions</h2></Reveal>
            <div className="faq">
              {FAQ.map((f, i) => (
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
              <p className="eyebrow">05 — Contact</p>
              <h2 className="big">Ready to boost<br />your band?</h2>
              <p className="lead">To join an offline course, message <strong>@Yunusov_A1</strong> on Telegram.</p>
              <div className="actions">
                <a className="btn" href={TELEGRAM} target="_blank" rel="noopener">Message @Yunusov_A1 <span aria-hidden="true">→</span></a>
                <a className="btn ghost" href={MAPS} target="_blank" rel="noopener">Location on Google Maps</a>
              </div>
              <ContactActions handle="@Yunusov_A1" url={CHANNEL} title={`${NAME} — ${BRAND}`} />
              <p className="uz" lang="uz">IELTS Boost — Anaskhon Yunusov bilan IELTS ga tayyorlanish: offline kurslar, Speaking va Writing. Yozilish uchun Telegram: @Yunusov_A1.</p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <span>© 2026 {NAME} · {BRAND}</span>
          <span className="links"><a href={TELEGRAM} target="_blank" rel="noopener">Telegram</a><a href={CHANNEL} target="_blank" rel="noopener">Channel</a></span>
        </div>
      </footer>
      <StickyCta href={TELEGRAM} />
    </>
  );
}
