import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/*/admin", "/*/dashboard", "/*/settings", "/*/security", "/*/orders", "/*/purchases", "/*/track", "/*/business/", "/*/onboarding"],
    },
    ...(base ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}
