import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KeywordPageView } from "@/components/keyword-page-view";
import { readEnv } from "@/lib/config/env";
import { getKeywordPage, getKeywordPagesByIntent } from "@/lib/content/keyword-pages";
import { canUseFixturePublicFallback } from "@/lib/gates/public-launch";
import { buildKeywordSeo } from "@/lib/seo/adsense-metadata";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  if (!canUseFixturePublicFallback()) {
    return [];
  }

  return getKeywordPagesByIntent("learn").map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!canUseFixturePublicFallback()) return {};

  const page = getKeywordPage("learn", slug);
  if (!page) return {};
  return {
    ...buildKeywordSeo(page),
    title: { absolute: buildKeywordSeo(page).title },
    alternates: { canonical: `${readEnv().SITE_URL}${page.path}` },
  };
}

export default async function LearnPage({ params }: PageProps) {
  const { slug } = await params;
  if (!canUseFixturePublicFallback()) notFound();

  const page = getKeywordPage("learn", slug);
  if (!page) notFound();
  return <KeywordPageView page={page} />;
}
