"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CATEGORIES, FAQS, type FaqCategory } from "./faqs";

const ALL = "전체";

function normalize(s: string) {
  return s.toLowerCase().replace(/\s+/g, "");
}

export default function FaqList() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState<FaqCategory | typeof ALL>(ALL);

  const items = useMemo(() => {
    const q = normalize(query);
    return FAQS.filter(
      (f) =>
        (category === ALL || f.category === category) &&
        (!q || normalize(f.q).includes(q) || f.a.some((line) => normalize(line).includes(q))),
    );
  }, [query, category]);

  return (
    <div>
      <label className="relative block">
        <span className="sr-only">질문 검색</span>
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-text-3" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="예: 환불, 비밀번호, 자막"
          className="w-full rounded-2xl border border-border bg-background py-4 pl-12 pr-4 text-base outline-none focus:border-primary"
        />
      </label>

      <div role="group" aria-label="분류" className="mt-4 flex flex-wrap gap-2">
        {[ALL, ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c as FaqCategory | typeof ALL)}
            aria-pressed={category === c}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              category === c ? "bg-foreground text-background" : "bg-surface text-text-2 hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-8 divide-y divide-border border-y border-border">
        {items.map((f) => (
          <li key={f.id} id={f.id} className="scroll-mt-24">
            <details className="group py-1" open={items.length <= 2}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4">
                <span>
                  <span className="mr-2 text-xs font-bold text-primary">{f.category}</span>
                  <span className="font-semibold">{f.q}</span>
                </span>
                <svg className="mt-1 shrink-0 text-text-3 transition-transform group-open:rotate-180" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <div className="space-y-2 pb-5 pr-8 text-text-2">
                {f.a.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </details>
          </li>
        ))}
      </ul>
      {items.length === 0 ? (
        <p className="py-10 text-center text-text-2">찾는 질문이 없어요. 아래 메일로 물어봐 주세요.</p>
      ) : null}
    </div>
  );
}
