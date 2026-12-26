import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Disclosure } from "@/components/disclosure";
import { readEnv } from "@/lib/config/env";
import {
  getOptionalDatabase,
  loadPublicPagesSafe,
} from "@/lib/content/db-pages";
import {
  categoryLabels,
  getHub,
  getHubPages,
  hubs,
  priceLabels,
} from "@/lib/content/site-pages";
import { createDatabase } from "@/lib/db/client";
import {
  canExposePublicContentForDb,
  canUseFixturePublicFallback,
} from "@/lib/gates/public-launch";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const db = getOptionalDatabase(createDatabase);

  if (!(await canExposePublicContentForDb(db))) {
    return [];
  }

  return hubs.map((hub) => ({ slug: hub.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = getHub(slug);

  if (!hub) {
    return {};
  }

  return {
    title: hub.title,
    description: hub.description,
    alternates: {
      canonical: `${readEnv().SITE_URL}/hubs/${hub.slug}`,
    },
  };
}

export default async function HubPage({ params }: PageProps) {
  const { slug } = await params;
  const db = getOptionalDatabase(createDatabase);

  if (!(await canExposePublicContentForDb(db))) {
    notFound();
  }

  const hub = getHub(slug);

  if (!hub) {
    notFound();
  }

  const publicPages = await loadPublicPagesSafe(db);
  const dbPages = publicPages.filter((page) => page.category === hub.category);
  const pages =
    dbPages.length > 0 || !canUseFixturePublicFallback()
      ? dbPages
      : getHubPages(slug);

  return (
    <main>
      <p className="eyebrow">{categoryLabels[hub.category]}</p>
      <h1>{hub.title}</h1>
      <p>{hub.description}</p>
      <section className="card-grid">
        {pages.map((page) => (
          <a className="card" href={`/items/${page.slug}`} key={page.slug}>
            <span>{priceLabels(page).state}</span>
            <h3>{page.title}</h3>
            <p>{page.summary}</p>
          </a>
        ))}
      </section>
      <Disclosure />
    </main>
  );
}
