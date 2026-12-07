import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** Robots configuration at /robots.txt. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.domain}/sitemap.xml`,
  };
}
