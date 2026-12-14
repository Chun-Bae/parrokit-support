import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import FaqList from "./FaqList";
import { FAQS } from "./faqs";
import { CONTACT_EMAIL } from "@/components/site";

export const metadata: Metadata = {
  title: "자주 묻는 질문",
  description: "패로킷 계정, 구독·환불, 패롯, 자동 자막, 학습, 백업, 커뮤니티에 대해 자주 묻는 질문과 답입니다.",
  alternates: { canonical: "/support" },
};

// 검색이 붙기 전(또는 JS 없이)에도 모든 질문과 답이 HTML에 들어가게 한다.
function StaticList() {
  return (
    <ul className="mt-8 divide-y divide-border border-y border-border">
      {FAQS.map((f) => (
        <li key={f.id} className="py-4">
          <p className="font-semibold">{f.q}</p>
          <div className="mt-2 space-y-2 text-text-2">
            {f.a.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
  })),
};

export default function SupportPage() {
  return (
    <div className="page-container py-14 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-bold text-primary">고객지원</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">자주 묻는 질문</h1>
        <p className="mt-3 text-text-2">
          화면을 따라 하는 안내는 <Link href="/help" className="font-semibold text-primary hover:underline">도움말</Link>에 있어요.
        </p>

        <div className="mt-10">
          <Suspense fallback={<StaticList />}>
            <FaqList />
          </Suspense>
        </div>

        <section className="mt-16 rounded-3xl bg-surface p-8">
          <h2 className="text-xl font-bold">답을 못 찾았나요?</h2>
          <p className="mt-2 text-text-2">
            메일로 물어봐 주세요. 앱의 더보기 화면 캡처와 쓰는 기기(아이폰/안드로이드)를 함께 적어 주시면 더 빨리 도와드릴 수 있어요.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[패로킷 문의]")}`}
            className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 font-semibold text-white hover:bg-primary-pressed"
          >
            메일 보내기
          </a>
          <p className="mt-3 text-sm text-text-3">{CONTACT_EMAIL}</p>
        </section>
      </div>
    </div>
  );
}
