import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { getQualityPassedPages, priceLabels } from "@/lib/content/site-pages";

describe("public price provenance", () => {
  it("identifies examples including a missing reference value", () => {
    const examples = getQualityPassedPages();
    expect(examples.map(({ price }) => price)).toEqual([3200, 28000, null]);
    expect(examples.map(priceLabels)).toEqual(examples.map(() => ({ state: "가상 예시", amount: "예시 가격", chart: "예시 가격 비교" })));
    expect(examples.every(({ title }) => title.includes("예시"))).toBe(true);
    expect(priceLabels({ ...examples[0], priceKind: undefined }).state).toBe("검증된 관측값 미제공");
  });
  it("does not advertise examples as a live observation or verified dataset", () => {
    const item = readFileSync("app/items/[slug]/page.tsx", "utf8");
    expect(item).not.toMatch(/현재가|WholesaleRetailGauge|["']Dataset["']/);
    expect(item).toContain("https://www.kamis.or.kr/customer/price/retail/period.do");
    expect(readFileSync("app/hubs/[slug]/page.tsx", "utf8")).toContain("priceLabels(page).state");
  });
});
