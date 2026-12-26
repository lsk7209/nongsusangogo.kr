import type { MetadataRoute } from "next";
import { readEnv } from "@/lib/config/env";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${readEnv().SITE_URL}/sitemap.xml`,
  };
}
