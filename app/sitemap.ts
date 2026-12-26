import type { MetadataRoute } from "next";
import { readEnv } from "@/lib/config/env";
import { loadKeywordPagesSafe } from "@/lib/content/db-keyword-pages";
import {
  getOptionalDatabase,
  loadPublicPagesSafe,
} from "@/lib/content/db-pages";
import { createDatabase } from "@/lib/db/client";
import { isPublicLaunchAllowedForDb } from "@/lib/gates/public-launch";
import { buildSitemapEntries } from "@/lib/seo/sitemap";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const env = readEnv();
  const db = getOptionalDatabase(createDatabase);
  // Articles are always listed; price and keyword pages wait for the launch gates.
  const launched = await isPublicLaunchAllowedForDb(db);
  const hasKamisApi = Boolean(env.KAMIS_CERT_ID && env.KAMIS_CERT_KEY);
  const pages = launched && hasKamisApi ? await loadPublicPagesSafe(db) : [];
  const keywordPages = launched ? await loadKeywordPagesSafe(db) : [];

  return buildSitemapEntries(env.SITE_URL, pages, keywordPages);
}
