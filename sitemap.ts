import type { MetadataRoute } from "next";
import { STYLE_TAGS } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://your-app.vercel.app";
  const resultPages = STYLE_TAGS.map((style) => ({ url: `${siteUrl}/result/${style}` }));
  return [{ url: siteUrl }, { url: `${siteUrl}/admin` }, ...resultPages];
}
