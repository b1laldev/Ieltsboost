import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import Effects from "@/components/Effects";
import ThemeToggle from "@/components/ThemeToggle";
import Certificates, { type Cert } from "@/components/Certificates";
import StudentCarousel from "@/components/StudentCarousel";
import { STUDENTS } from "@/lib/students";
import { asset, SITE_URL, NAME, BRAND, TELEGRAM, CHANNEL, MAPS, FAQ } from "@/lib/site";

const certs: Cert[] = [
  { src: asset("/img/celta.webp"), alt: "CELTA certificate, Cambridge Assessment English", title: "CELTA — Pass", meta: "Cambridge, Aug 2022" },
  { src: asset("/img/ielts.webp"), alt: "IELTS Academic Test Report Form, January 2021", title: "IELTS Academic 7.0", meta: "Jan 2021 · earlier result" },
  { src: asset("/img/british-council.webp"), alt: "British Council IELTS Teacher Training Seminar certificate", title: "IELTS teacher training", meta: "British Council, May 2025" },
];

const facts = [
  { k: "10+ years", v: "Teaching experience." },
  { k: "CELTA · Pass", v: "Cambridge English Level 5 Certificate in Teaching English to Speakers of Other Languages, August 2022." },
  { k: "IELTS 8.0", v: "Academic, latest result. Earlier result: 7.0, CEFR level C1, January 2021." },
  { k: "British Council", v: "IELTS teacher training seminar on Writing and Speaking, 7 hours, 13 May 2025." },
];

const results = [
  { id: "R. A.", date: "November 2026", overall: 7.0, s: { Listening: "8.0", Reading: "7.0", Writing: "7.0", Speaking: "6.0" } },
  { id: "S. T.", date: "November 2026", overall: 7.0, s: { Listening: "8.0", Reading: "9.0*", Writing: "6.0", Speaking: "5.5" } },
  { id: "S. M.", date: "August 2026", overall: 7.5, s: { Listening: "8.0", Reading: "7.5", Writing: "7.0", Speaking: "6.5" } },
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
            <a href="#students">Students</a>
            <a href="#results">Results</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="right">
            <a className="btn sm" href={TELEGRAM} target="_blank" rel="noopener">Join</a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="spot" aria-hidden="true" />
          <div className="grid-bg" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
            <p className="eyebrow">IELTS preparation</p>
            <h1>
              <span className="ln"><span>Anaskhon</span></span>
              <span className="ln"><span>Yunusov</span></span>
              <span className="sr">{` — ${BRAND}, IELTS teacher`}</span>
            </h1>
            <p className="lead">English teacher, 10+ years. Cambridge&nbsp;CELTA. IELTS&nbsp;8.0.<br />Offline courses for the score you need.</p>
            <div className="actions">
              <a className="btn" href={TELEGRAM} target="_blank" rel="noopener">Join offline courses <span aria-hidden="true">→</span></a>
              <a className="btn ghost" href={CHANNEL} target="_blank" rel="noopener">Telegram channel</a>
            </div>
            <dl className="stats">
              <div><dt>Years teaching</dt><dd><CountUp to={10} decimals={0} suffix="+" /></dd></div>
              <div><dt>IELTS Academic</dt><dd><CountUp to={8} /></dd></div>
              <div><dt>Top student band</dt><dd><CountUp to={8} /></dd></div>
            </dl>
            </div>
            <a className="hero-certs" href="#certificates" aria-label="View certificates">
              {certs.map((c, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={c.src} className={`hc hc${i}`} src={c.src} alt="" width="360" height="480" fetchPriority={i === 1 ? "high" : "auto"} />
              ))}
            </a>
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
          <div className="wrap"><p className="note">Real IELTS Academic results of IELTS Boost students. Names, IDs and dates of birth are hidden. Tap a card to enlarge.</p></div>
        </section>

        <section id="results" className="sec">
          <div className="wrap">
            <Reveal><p className="eyebrow">04 — Results</p><h2>Recent student results</h2></Reveal>
            <ul className="results">
              {results.map((r, i) => (
                <Reveal as="li" key={r.id + r.date} delay={i * 110} className="res">
                  <div className="band"><b><CountUp to={r.overall} /></b><span>Overall</span></div>
                  <div className="who"><h3>{r.id}</h3><p>IELTS Academic, {r.date}</p></div>
                  <dl className="skills">
                    {Object.entries(r.s).map(([k, v], j) => (
                      <div key={k}>
                        <dt>{k}</dt><dd>{v}</dd>
                        <i className="bar" style={{ ["--w" as string]: `${(parseFloat(v) / 9) * 100}%`, ["--n" as string]: j }} />
                      </div>
                    ))}
                  </dl>
                </Reveal>
              ))}
            </ul>
            <p className="note">* Reading score from an IELTS One Skill Retake.</p>
          </div>
        </section>

        <section id="faq" className="sec">
          <div className="wrap narrow">
            <Reveal><p className="eyebrow">05 — FAQ</p><h2>Questions</h2></Reveal>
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
            <Reveal>
              <p className="eyebrow">06 — Contact</p>
              <h2 className="big">Ready to boost<br />your band?</h2>
              <p className="lead">To join an offline course, message <strong>@Yunusov_A1</strong> on Telegram.</p>
              <div className="actions">
                <a className="btn" href={TELEGRAM} target="_blank" rel="noopener">Message @Yunusov_A1 <span aria-hidden="true">→</span></a>
                <a className="btn ghost" href={MAPS} target="_blank" rel="noopener">Location on Google Maps</a>
              </div>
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
    </>
  );
}
