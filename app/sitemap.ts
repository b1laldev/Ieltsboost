import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { localePath, LOCALES } from "@/lib/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const languages = Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}${localePath(l)}`]));
  const images = [`${SITE_URL}/img/logo.png`, `${SITE_URL}/img/celta.webp`, `${SITE_URL}/img/ielts.webp`, `${SITE_URL}/img/british-council.webp`];
  return LOCALES.map((l) => ({
    url: `${SITE_URL}${localePath(l)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: l === "uz" ? 1 : 0.9,
    alternates: { languages },
    images,
  }));
}
