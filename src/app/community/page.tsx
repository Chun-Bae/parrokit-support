import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import StoreButtons from "@/components/StoreButtons";

export const metadata: Metadata = {
  title: "커뮤니티",
  description: "패로킷 커뮤니티에서 문장을 나누고, 질문하고, 투표해요.",
  alternates: { canonical: "/community" },
};

// 실제 글은 앱에서만 보여 준다. 게시글 읽기는 로그인한 사용자에게만 열려 있고(firestore.rules),
// 개인정보처리방침도 '다른 이용자에게 노출'까지만 적고 있어서 웹에 그대로 내보내지 않는다.
const tabs = [
  { name: "게시판", body: "자유·추천해요·꿀팁·일상·분석 주제로 학습 이야기를 나눠요." },
  { name: "문장", body: "내 문장을 공유하고, 다른 사람의 문장을 내 보관함으로 가져와요. 하루 10개까지 나눌 수 있어요." },
  { name: "질문", body: "크래커 100~5,000개를 현상금으로 걸고 물어봐요. 채택된 답에 현상금이 가고, 마감까지 채택이 없으면 돌려받아요." },
  { name: "투표", body: "여러 사람의 생각을 투표로 모아요." },
];

export default function CommunityPage() {
  return (
    <div className="page-container py-14 sm:py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1fr_280px]">
        <div>
          <p className="text-sm font-bold text-primary">커뮤니티</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">같이 공부하는 사람들</h1>
          <p className="mt-3 text-lg text-text-2">앱의 커뮤니티 탭에서 문장을 나누고, 질문하고, 투표해요.</p>

          <dl className="mt-10 space-y-6">
            {tabs.map((t) => (
              <div key={t.name} className="flex gap-4">
                <dt className="w-16 shrink-0 font-bold">{t.name}</dt>
                <dd className="text-text-2">{t.body}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 rounded-2xl bg-surface p-5 text-sm text-text-2">
            글은 앱에 로그인한 사용자끼리만 볼 수 있어요. 불쾌한 글이나 사용자는 앱에서 신고·차단할 수 있어요.
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <StoreButtons />
            <Link href="/help/community-post" className="font-semibold text-primary hover:underline">
              글쓰기 안내 보기 →
            </Link>
          </div>
        </div>

        <div className="mx-auto w-[240px] md:w-[280px] rounded-[2.4rem] bg-[#0b0c0e] p-2 shadow-xl">
          <div className="relative overflow-hidden rounded-[2rem]" style={{ aspectRatio: "600 / 1304" }}>
            <Image src="/help/community/02.webp" alt="커뮤니티에 무엇을 올릴지 고르는 화면" fill sizes="280px" className="object-cover" priority />
          </div>
        </div>
      </div>
    </div>
  );
}
