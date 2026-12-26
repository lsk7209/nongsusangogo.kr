export type PriceObservation = {
  label: string;
  price: number | null;
};

export type SitePage = {
  slug: string;
  priceKind?: "example";
  title: string;
  itemCode: string;
  itemName: string;
  category: "vegetable" | "fruit";
  status: "quality_passed" | "rejected";
  summary: string;
  unit: string;
  price: number | null;
  pricePerKg: number | null;
  observations: PriceObservation[];
  activeSections: string[];
  faq: Array<{ question: string; answer: string }>;
};

export const sitePages: SitePage[] = [
  {
    slug: "baechu-price",
    priceKind: "example",
    title: "배추 1포기 가격표 읽는 법: 예시 비교",
    itemCode: "KAMIS-BAECHU",
    itemName: "배추",
    category: "vegetable",
    status: "quality_passed",
    summary: "배추 1포기 단위의 가상 가격표로, 서로 다른 시점의 숫자를 비교하는 방법을 설명합니다.",
    unit: "1포기",
    price: 3200,
    pricePerKg: null,
    observations: [
      { label: "현재", price: 3200 },
      { label: "전일", price: 3100 },
      { label: "전월", price: 3050 },
      { label: "평년", price: 2850 },
    ],
    activeSections: ["price_trend", "comparison_summary"],
    faq: commonFaq("배추"),
  },
  {
    slug: "apple-price",
    priceKind: "example",
    title: "사과 10개 가격표 읽는 법: 예시 비교",
    itemCode: "KAMIS-APPLE",
    itemName: "사과",
    category: "fruit",
    status: "quality_passed",
    summary: "사과 10개 단위의 가상 가격표입니다. 도매 관측값이 아니며 실제 시세는 공식 조회에서 확인하세요.",
    unit: "10개",
    price: 28000,
    pricePerKg: null,
    observations: [
      { label: "현재", price: 28000 },
      { label: "전일", price: 27500 },
      { label: "전월", price: 26900 },
      { label: "평년", price: 23300 },
    ],
    activeSections: ["price_trend", "comparison_summary"],
    faq: commonFaq("사과"),
  },
  {
    slug: "mu-price",
    priceKind: "example",
    title: "무 가격표에서 빠진 값 읽는 법: 예시 비교",
    itemCode: "KAMIS-MU",
    itemName: "무",
    category: "vegetable",
    status: "quality_passed",
    summary: "무 가격표에서 비어 있는 값을 임의로 채우지 않는 방법을 가상 수치로 설명합니다.",
    unit: "1개",
    price: null,
    pricePerKg: null,
    observations: [
      { label: "현재", price: null },
      { label: "전월", price: 1450 },
      { label: "전년", price: 1300 },
      { label: "평년", price: 1250 },
    ],
    activeSections: ["missing_data_notice", "comparison_summary"],
    faq: commonFaq("무"),
  },
  {
    slug: "weak-sample",
    title: "품질 미달 샘플",
    itemCode: "WEAK",
    itemName: "품질 미달",
    category: "vegetable",
    status: "rejected",
    summary: "sitemap과 허브에 포함되지 않아야 하는 샘플입니다.",
    unit: "unknown",
    price: null,
    pricePerKg: null,
    observations: [],
    activeSections: [],
    faq: [],
  },
];

export const hubs = [
  {
    slug: "vegetable",
    title: "채소 시세 허브",
    category: "vegetable",
    description: "채소 가격표 읽는 법과 빠진 값의 예시를 확인하세요. 실제 조사 가격은 공식 자료에서 확인합니다.",
  },
  {
    slug: "fruit",
    title: "과일 시세 허브",
    category: "fruit",
    description: "과일 가격표의 비교 예시를 보고, 실제 도매·소매 가격은 각 거래 단위로 따로 조회하세요.",
  },
] as const;

export function getQualityPassedPages() {
  return sitePages.filter((page) => page.status === "quality_passed");
}

export const categoryLabels: Record<string, string> = {
  vegetable: "채소",
  fruit: "과일",
};

export function getSitePage(slug: string) {
  return getQualityPassedPages().find((page) => page.slug === slug);
}

export function getHub(slug: string) {
  return hubs.find((hub) => hub.slug === slug);
}

export function getHubPages(slug: string) {
  const hub = getHub(slug);

  if (!hub) {
    return [];
  }

  return getQualityPassedPages().filter((page) => page.category === hub.category);
}

function commonFaq(itemName: string) {
  return [
    {
      question: `${itemName} 가격은 어떤 기준으로 표시되나요?`,
      answer:
        "이 페이지의 가격은 비교 방법을 설명하기 위한 예시입니다. 실제 시세는 KAMIS에서 조사일, 등급, 거래 구분, 지역을 확인해 주세요.",
    },
    {
      question: "결측 가격은 어떻게 처리하나요?",
      answer:
        "결측값은 임의로 보간하지 않습니다. 비교 가능한 이동평균이나 평년 지표가 있을 때만 별도 섹션에서 분리해 보여줍니다.",
    },
    {
      question: "원/kg 환산은 언제 활성화되나요?",
      answer:
        "무게 기준이 확인되지 않은 품목은 원/kg 환산을 제공하지 않습니다. 포장 단위를 맞춘 뒤 직접 비교해 주세요.",
    },
  ];
}


export function priceLabels(page: SitePage) {
  return page.priceKind === "example"
    ? { state: "가상 예시", amount: "예시 가격", chart: "예시 가격 비교" }
    : { state: "검증된 관측값 미제공", amount: "가격 정보", chart: "가격 비교" };
}
