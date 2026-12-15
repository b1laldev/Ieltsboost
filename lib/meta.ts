import type { Metadata } from "next";
import { SITE_URL, NAME, BRAND, KEYWORDS } from "@/lib/site";
import { dicts, localePath, type Locale } from "@/lib/i18n";

export function buildMetadata(locale: Locale): Metadata {
  const t = dicts[locale];
  const other: Locale = locale === "uz" ? "en" : "uz";
  const path = localePath(locale);
  return {
    metadataBase: new URL(SITE_URL + "/"),
    title: { default: t.meta.title, template: `%s | ${BRAND}` },
    description: t.meta.description,
    keywords: KEYWORDS,
    applicationName: BRAND,
    authors: [{ name: NAME, url: SITE_URL }],
    creator: NAME,
    publisher: BRAND,
    alternates: {
      canonical: path,
      languages: { uz: localePath("uz"), en: localePath("en"), "x-default": localePath("uz") },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: BRAND,
      title: t.meta.title,
      description: t.meta.description,
      locale: t.ogLocale,
      alternateLocale: [dicts[other].ogLocale],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    category: "education",
    verification: {
      google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
      other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined,
    },
    formatDetection: { telephone: false },
  };
}
