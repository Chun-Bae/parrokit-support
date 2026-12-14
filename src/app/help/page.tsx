import type { Metadata } from "next";
import Link from "next/link";
import { HELP_DOCS } from "./docs";

export const metadata: Metadata = {
  title: "도움말",
  description: "패로킷 화면을 따라 하는 단계별 안내입니다.",
  alternates: { canonical: "/help" },
};

const GROUPS = ["시작하기", "학습", "커뮤니티", "구독·결제", "계정·데이터"] as const;

export default function HelpIndex() {
  return (
    <div className="page-container py-14 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-bold text-primary">도움말</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">화면을 따라 해 보세요</h1>
        <p className="mt-3 text-text-2">
          단계마다 앱 화면을 보여 드려요. <span className="font-semibold text-highlight">빨간 테두리</span>가 누를 곳이에요.
        </p>

        {GROUPS.map((g) => {
          const docs = HELP_DOCS.filter((d) => d.group === g);
          if (docs.length === 0) return null;
          return (
            <section key={g} className="mt-12">
              <h2 className="text-lg font-bold">{g}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {docs.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/help/${d.slug}`}
                      className="block h-full rounded-2xl border border-border p-5 transition-colors hover:border-primary hover:bg-primary-soft"
                    >
                      <p className="font-bold">{d.title}</p>
                      <p className="mt-1 text-sm text-text-2">{d.summary}</p>
                      <p className="mt-3 text-xs font-semibold text-text-3">{d.steps.length}단계</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <p className="mt-14 text-text-2">
          찾는 안내가 없다면 <Link href="/support" className="font-semibold text-primary hover:underline">자주 묻는 질문</Link>을 봐 주세요.
        </p>
      </div>
    </div>
  );
}
