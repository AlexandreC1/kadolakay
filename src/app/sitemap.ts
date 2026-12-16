import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

const publicPaths = ["", "/find", "/discover", "/browse", "/gifts", "/business", "/privacy", "/terms", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/$/, "");
  if (!base) return [];
  return publicPaths.map((path) => ({
    url: `${base}/${routing.defaultLocale}${path}`,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((locale) => [locale, `${base}/${locale}${path}`])),
    },
  }));
}
