import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KeywordPageView } from "@/components/keyword-page-view";
import { readEnv } from "@/lib/config/env";
import {
  findKeywordPageSafe,
  getDbKeywordStaticParams,
} from "@/lib/content/db-keyword-pages";
import { getOptionalDatabase } from "@/lib/content/db-pages";
import { createDatabase } from "@/lib/db/client";
import { buildKeywordSeo } from "@/lib/seo/adsense-metadata";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getDbKeywordStaticParams(
    getOptionalDatabase(createDatabase),
    "timing",
  );
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await findKeywordPageSafe(
    getOptionalDatabase(createDatabase),
    "timing",
    slug,
  );
  if (!page) return {};
  return {
    ...buildKeywordSeo(page),
    title: { absolute: buildKeywordSeo(page).title },
    alternates: { canonical: `${readEnv().SITE_URL}${page.path}` },
  };
}

export default async function TimingPage({ params }: PageProps) {
  const { slug } = await params;
  const page = await findKeywordPageSafe(
    getOptionalDatabase(createDatabase),
    "timing",
    slug,
  );
  if (!page) notFound();
  return <KeywordPageView page={page} />;
}
