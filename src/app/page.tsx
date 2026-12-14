import Image from "next/image";
import Link from "next/link";
import PhoneSimulator from "@/components/PhoneSimulator";
import StoreButtons from "@/components/StoreButtons";
import DownloadQR from "@/components/DownloadQR";

const steps = [
  { n: "01", title: "영상 올리기", body: "내가 가진 영상 클립을 고르면 끝이에요." },
  { n: "02", title: "AI 자막", body: "소리를 듣고 원문·번역·발음 자막을 붙여요." },
  { n: "03", title: "따라 말하기", body: "한 문장씩 듣고 말하면 얼마나 비슷한지 점수로 보여 줘요." },
  { n: "04", title: "단어 게임", body: "모은 단어를 7가지 게임으로 익혀요." },
  { n: "05", title: "복습", body: "잊을 때쯤 다시 꺼내 보여 줘요." },
];

const features = [
  {
    id: "subtitles",
    eyebrow: "AI 자동 자막",
    title: "처음 보는 언어도\n읽을 수 있게",
    points: ["영상 소리를 듣고 자막을 만들어요", "번역과 함께 읽는 법(발음)도 적어 줘요", "쇼츠처럼 넘기며 문장마다 반복해요"],
    screen: "/screens/shorts.webp",
  },
  {
    id: "shadowing",
    eyebrow: "쉐도잉",
    title: "듣고, 따라 말하고,\n점수로 확인",
    points: ["앵무새가 문장을 읽어 줘요", "마이크로 따라 말하면 비슷한 정도를 점수로", "듣고 말할수록 문장 단계가 올라가요"],
    screen: "/screens/home.webp",
  },
  {
    id: "sentences",
    eyebrow: "문장 모으기",
    title: "영상 속 문장이\n나만의 교재로",
    points: ["뜻·발음·원문을 자동으로 채워요", "오늘 다시 볼 문장을 복습 카드로 띄워요", "다른 사람이 공유한 문장도 둘러봐요"],
    screen: "/screens/sentences.webp",
  },
  {
    id: "words",
    eyebrow: "단어장 · 단어 게임",
    title: "외우는 대신\n게임으로",
    points: [
      "예문 빈칸 채우기 · 뜻 고르기 · 듣고 고르기",
      "OX 퀴즈 · 카드 짝 맞추기 · 뜻 쓰기 · 스펠링 쓰기",
      "단어 시험지(PDF)로 뽑아 볼 수도 있어요",
    ],
    screen: "/screens/words.webp",
  },
];

// 숫자는 앱 코드 기준(.claude/app-facts.md 구독 단계 표). 가격은 스토어마다 달라 적지 않는다.
type Tier = { name: string; level: number; parrot: number; backup?: string; fill: number; example: number; pick?: boolean };

const tiers: Tier[] = [
  { name: "무료", level: 0, parrot: 0, fill: 3, example: 10 },
  { name: "라이트", level: 1, parrot: 100, backup: "10GB", fill: 15, example: 30 },
  { name: "플러스", level: 2, parrot: 250, backup: "20GB", fill: 30, example: 80 },
  { name: "프로", level: 3, parrot: 400, backup: "30GB", fill: 60, example: 200, pick: true },
  { name: "맥스", level: 4, parrot: 700, backup: "80GB", fill: 120, example: 500 },
];

function Check({ on }: { on: boolean }) {
  return on ? (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden className="shrink-0">
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity="0.15" />
      <path d="m6 10.2 2.6 2.6L14 7.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden className="shrink-0 opacity-50">
      <path d="M6 10h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function TierCard({ t }: { t: Tier }) {
  const paid = t.level > 0;
  const rows = [
    { on: paid, label: "광고", value: paid ? "없음" : "있음" },
    { on: !!t.backup, label: "클립 백업", value: t.backup ?? "없음" },
    { on: true, label: "뜻·발음", value: `하루 ${t.fill}번` },
    { on: true, label: "예문", value: `하루 ${t.example}번` },
  ];
  return (
    <div
      className={`relative flex flex-col rounded-3xl p-6 ${
        t.pick
          ? "bg-gradient-to-b from-[#1a75ff] to-[#0050d8] text-white shadow-[0_24px_60px_-20px_rgba(0,100,255,0.6)] lg:-my-4 lg:py-10"
          : paid
            ? "border border-border bg-background"
            : "border border-dashed border-border bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="font-bold">{t.name}</p>
        {t.pick ? (
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">추천</span>
        ) : (
          <span className="flex gap-1" aria-hidden>
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className={`h-1.5 w-1.5 rounded-full ${i <= t.level ? "bg-primary" : "bg-border"}`} />
            ))}
          </span>
        )}
      </div>

      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="text-4xl font-bold tabular-nums tracking-tight">{t.parrot.toLocaleString("ko-KR")}</span>
        <span className={`text-sm ${t.pick ? "text-white/80" : "text-text-2"}`}>패롯</span>
      </p>
      <p className={`text-xs ${t.pick ? "text-white/70" : "text-text-3"}`}>구독 패롯</p>

      <ul className={`mt-6 space-y-2.5 border-t pt-6 text-sm ${t.pick ? "border-white/20" : "border-border"}`}>
        {rows.map((r) => (
          <li
            key={r.label}
            className={`flex items-center gap-2 ${r.on ? (t.pick ? "" : "[&>svg]:text-primary") : t.pick ? "text-white/60" : "text-text-3"}`}
          >
            <Check on={r.on} />
            <span className={r.on ? (t.pick ? "text-white/80" : "text-text-2") : ""}>{r.label}</span>
            <span className="ml-auto font-semibold tabular-nums whitespace-nowrap">{r.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* 첫 화면 */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_80%_-10%,var(--primary-soft),transparent)]" />
        <div className="page-container grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-semibold text-primary">
              영어 · 일본어 · 중국어
            </p>
            <h1 className="text-[2.5rem] leading-[1.2] sm:text-6xl sm:leading-[1.15] font-bold tracking-tight">
              좋아하는 영상이
              <br />
              <span className="text-primary">외국어 교재</span>가 돼요
            </h1>
            <p className="max-w-lg text-lg text-text-2">
              영상에 AI 자막을 붙이고, 문장은 따라 말하며, 단어는 게임과 복습으로 익히는 외국어 학습 앱
              <strong className="text-foreground"> 패로킷</strong>.
            </p>
            <StoreButtons />
            <div className="hidden lg:block">
              <DownloadQR />
            </div>
          </div>
          <PhoneSimulator />
        </div>
      </section>

      {/* 흐름 */}
      <section className="border-y border-border bg-surface">
        <div className="page-container py-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">영상 하나로 시작하는 다섯 걸음</h2>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s) => (
              <li key={s.n} className="rounded-2xl bg-background p-5 border border-border">
                <span className="text-sm font-bold text-primary">{s.n}</span>
                <p className="mt-2 font-bold">{s.title}</p>
                <p className="mt-1 text-sm text-text-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 기능 */}
      <section id="features" className="scroll-mt-16">
        <div className="page-container py-20 space-y-24">
          {features.map((f, i) => (
            <div key={f.id} className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="space-y-5">
                <p className="text-sm font-bold text-primary">{f.eyebrow}</p>
                <h2 className="whitespace-pre-line text-3xl sm:text-4xl font-bold leading-tight tracking-tight">{f.title}</h2>
                <ul className="space-y-3">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-3 text-text-2">
                      <svg className="mt-1 shrink-0 text-primary" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M5 12.5 10 17 19 7" />
                      </svg>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center rounded-[2rem] bg-surface py-10">
                <div className="w-[220px] rounded-[2.4rem] bg-[#0b0c0e] p-2 shadow-xl">
                  <div className="relative overflow-hidden rounded-[2rem]" style={{ aspectRatio: "660 / 1434" }}>
                    <Image src={f.screen} alt={`${f.eyebrow} 화면`} fill sizes="220px" className="object-cover" />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* 커뮤니티·체험 */}
          <div className="grid gap-4 md:grid-cols-2">
            <Link href="/community" className="group rounded-[2rem] border border-border p-8 transition-colors hover:border-primary">
              <p className="text-sm font-bold text-primary">커뮤니티</p>
              <h2 className="mt-3 text-2xl font-bold">같이 공부해요</h2>
              <p className="mt-3 text-text-2">문장을 나누고, 질문하고, 투표해요. 연습할수록 캐릭터도 자라요.</p>
              <span className="mt-6 inline-block font-semibold text-primary group-hover:translate-x-1 transition-transform">둘러보기 →</span>
            </Link>
            <Link href="/try" className="group rounded-[2rem] bg-primary p-8 text-white">
              <p className="text-sm font-bold opacity-80">체험</p>
              <h2 className="mt-3 text-2xl font-bold">앱 받기 전에 맛보기</h2>
              <p className="mt-3 opacity-90">단어 게임과 따라 말하기를 여기서 바로 해 보세요.</p>
              <span className="mt-6 inline-block font-semibold group-hover:translate-x-1 transition-transform">체험해 보기 →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 구독 */}
      <section className="border-t border-border bg-surface">
        <div className="page-container py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-primary">구독</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">무료로 시작하고, 더 필요하면 구독</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-center">
            {tiers.map((t) => (
              <TierCard key={t.name} t={t} />
            ))}
          </div>
          <ul className="mt-10 flex flex-wrap gap-2 text-xs text-text-2">
            {["월간 · 연간", "가격은 앱 구독 화면에서", "해지는 스토어 구독 관리에서"].map((x) => (
              <li key={x} className="rounded-full border border-border bg-background px-3 py-1.5">
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
