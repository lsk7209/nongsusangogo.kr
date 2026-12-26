import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
};

export default function NotFound() {
  return (
    <main className="legal-page">
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>주소가 바뀌었거나 아직 공개되지 않은 페이지입니다.</p>
      <p>
        <a href="/">홈으로 가기</a> · <a href="/blog">블로그 글 보기</a>
      </p>
    </main>
  );
}
