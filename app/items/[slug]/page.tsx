import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ad-slot";
import { Disclosure } from "@/components/disclosure";
import { PriceChart } from "@/components/price-chart";
import { PriceSourceGuide } from "@/components/price-source-guide";
import { PriceTool } from "@/components/price-tool";
import { readEnv } from "@/lib/config/env";
import {
  findPublicPageSafe,
  getOptionalDatabase,
} from "@/lib/content/db-pages";
import { categoryLabels, getQualityPassedPages, priceLabels } from "@/lib/content/site-pages";
import { createDatabase } from "@/lib/db/client";
import { canUseFixturePublicFallback } from "@/lib/gates/public-launch";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  if (!canUseFixturePublicFallback()) {
    return [];
  }

  return getQualityPassedPages().map((page) => ({ slug: page.slug }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await findPublicPageSafe(
    getOptionalDatabase(createDatabase),
    slug,
  );

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.summary,
    alternates: {
      canonical: `${readEnv().SITE_URL}/items/${page.slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.summary,
      type: "article",
    },
  };
}

export default async function ItemPage({ params }: PageProps) {
  const { slug } = await params;
  const page = await findPublicPageSafe(
    getOptionalDatabase(createDatabase),
    slug,
  );

  if (!page) {
    notFound();
  }

  const labels = priceLabels(page);
  const isExample = page.priceKind === "example";

  return (
    <main>
      <p className="eyebrow">{categoryLabels[page.category]}</p>
      <h1>{page.title}</h1>
      <p>{page.summary}</p>

      <section className="metric-grid" aria-label="price summary">
        <div className="metric">
          <span>{labels.amount}</span>
          <strong>
            {!isExample || page.price === null
              ? "값 없음"
              : `${page.price.toLocaleString("ko-KR")}원`}
          </strong>
        </div>
        <div className="metric">
          <span>단위</span>
          <strong>{isExample ? page.unit : "확인 필요"}</strong>
        </div>
        <div className="metric">
          <span>상태</span>
          <strong>{labels.state}</strong>
        </div>
      </section>

      <div className="section-stack">
        <section className="notice">
          <p>{isExample ? "가상 수치이며 실제 조사 가격이 아닙니다." : "이 페이지에는 확인된 조사 가격을 표시하지 않습니다."}</p>
          <p>실제 가격은 <a href="https://www.kamis.or.kr/customer/price/retail/period.do">aT KAMIS 소매가격 조회</a>에서 날짜·품목·등급·단위를 맞춰 확인하세요. 도매와 소매는 같은 거래 단위처럼 비교하지 마세요.</p>
        </section>
        {isExample ? (
          <>
            <section className="panel">
              <h2>{labels.chart}</h2>
              <PriceChart observations={page.observations.map((row) => ({ ...row, label: row.label === "현재" ? "기준값 예시" : row.label + " 예시" }))} />
            </section>
            <section className="panel">
              <h2>예시 가격의 단위 표시</h2>
              <PriceTool price={page.price} unit={page.unit} pricePerKg={page.pricePerKg} />
            </section>
          </>
        ) : null}
        <PriceSourceGuide itemName={page.itemName} />
        <AdSlot label="시세 페이지 광고 슬롯" />
        {isExample && page.price === null ? (
          <section className="notice">
            <p>예시의 기준값이 비어 있습니다. 비어 있는 값은 0이나 임의의 가격으로 채우지 않습니다.</p>
          </section>
        ) : null}
        <section className="panel">
          <h2>FAQ</h2>
          {page.faq.map((entry) => (
            <article key={entry.question}>
              <h3>{entry.question}</h3>
              <p>{entry.answer}</p>
            </article>
          ))}
        </section>
      </div>

      <Disclosure />
    </main>
  );
}
