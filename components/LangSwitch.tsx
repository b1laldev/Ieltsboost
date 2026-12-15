import { asset } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n";

/** UZ | EN switch. Plain links so each language is a real, crawlable URL. */
export default function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  return (
    <div className="lang" role="group" aria-label={label}>
      {(["uz", "en"] as Locale[]).map((l) => (
        <a
          key={l}
          href={asset(localePath(l))}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          data-lang={l}
          onClick={undefined}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
