import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1, images: [`${SITE_URL}/img/logo.png`, `${SITE_URL}/img/celta.webp`, `${SITE_URL}/img/ielts.webp`, `${SITE_URL}/img/british-council.webp`] },
  ];
}
