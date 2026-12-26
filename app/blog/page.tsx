import { getPublishedEditorialPosts } from "@/lib/content/editorial-posts";
import { readEnv } from "@/lib/config/env";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return {
    title: "농산물 시세와 장보기 인사이트",
    description:
      "농산물 시세, 장보기 보관, 대체재, 가격 읽기 기준을 정리한 농수산고고 SEO/AEO 콘텐츠 모음입니다.",
    alternates: {
      canonical: `${readEnv().SITE_URL}/blog`,
    },
  };
}

type BlogIndexProps = {
  searchParams: Promise<{ q?: string | string[] }>;
};

export default async function BlogIndex({ searchParams }: BlogIndexProps) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 50) ?? "";
  const posts = searchPosts(getPublishedEditorialPosts(), query);
  const [featuredPost, ...remainingPosts] = posts;
  const filters = ["전체", "제철", "가격", "보관", "대체"];

  return (
    <main>
      <header className="blog-header">
        <p className="eyebrow">농수산고고 인사이트</p>
        <h1>가격을 읽으면, 장보기가 쉬워집니다</h1>
        <p>
          품목별 가격, 보관 손실, 대체재, 계절 변동을 함께 보며 실제
          장바구니 판단에 도움이 되는 글만 순차 공개합니다.
        </p>
      </header>

      <nav className="filter-pills" aria-label="글 주제">
        {filters.map((filter) => {
          const value = filter === "전체" ? "" : filter;
          return (
            <a
              aria-current={value === query ? "page" : undefined}
              href={value ? `/blog?q=${encodeURIComponent(value)}` : "/blog"}
              key={filter}
            >
              {filter}
            </a>
          );
        })}
      </nav>

      {query ? (
        <p role="status">
          “{query}” 검색 결과 {posts.length}개
        </p>
      ) : null}

      {posts.length > 0 ? (
        <>
          <section className="featured-post" aria-label="대표 글">
            <div>
              <span className="blog-card-meta">
                {featuredPost.category} · {featuredPost.intent}
              </span>
              <h2>{featuredPost.title}</h2>
              <p>{featuredPost.excerpt}</p>
            </div>
            <a className="read-more-link" href={`/blog/${featuredPost.slug}`}>
              대표 글 보기
            </a>
          </section>

          <section className="blog-card-grid" aria-label="블로그 글 목록">
            {remainingPosts.map((post) => (
              <a className="blog-card" href={`/blog/${post.slug}`} key={post.slug}>
                <span className="blog-card-meta">
                  {post.category} · {post.intent}
                </span>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <div className="blog-card-keywords" aria-label="주요 키워드">
                  <span>{post.mainKeyword}</span>
                  {post.expandedKeywords.slice(0, 2).map((keyword) => (
                    <span key={keyword}>{keyword}</span>
                  ))}
                </div>
              </a>
            ))}
          </section>
        </>
      ) : (
        <section className="panel">
          <h2>{query ? "맞는 글이 없습니다" : "공개 예정 글을 준비 중입니다"}</h2>
          <p>
            {query
              ? "다른 품목 이름으로 검색하거나 전체 글을 둘러보세요."
              : "품질 기준을 통과한 글만 예약 시간에 맞춰 공개합니다."}
          </p>
        </section>
      )}
    </main>
  );
}

function searchPosts(
  posts: ReturnType<typeof getPublishedEditorialPosts>,
  query: string,
) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return posts;

  return posts.filter((post) => {
    const text = [
      post.title,
      post.subtitle,
      post.category,
      post.intent,
      ...post.expandedKeywords,
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
