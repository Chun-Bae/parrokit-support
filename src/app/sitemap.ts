import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/site";
import { HELP_DOCS } from "./help/docs";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/try", "/community", "/help", "/support", "/terms", "/privacy"];
  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...HELP_DOCS.map((d) => ({
      url: `${SITE_URL}/help/${d.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
