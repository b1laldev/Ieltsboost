import type { MetadataRoute } from "next";
import { asset, BRAND, NAME, BASE_PATH } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${NAME} — ${BRAND}`,
    short_name: BRAND,
    description: "IELTS teacher & preparation courses",
    start_url: `${BASE_PATH}/`,
    scope: `${BASE_PATH}/`,
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      { src: asset("/img/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/img/logo.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
