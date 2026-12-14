"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type PhoneScreen = { src: string; label: string; caption: string };

export const SCREENS: PhoneScreen[] = [
  { src: "/screens/home.webp", label: "홈", caption: "앵무새가 문장을 읽어 주고, 따라 말하면 점수가 나와요" },
  { src: "/screens/sentences.webp", label: "문장", caption: "영상에서 모은 문장을 단계별로 익혀요" },
  { src: "/screens/words.webp", label: "단어", caption: "단어장과 7가지 단어 게임, 잊을 때쯤 복습까지" },
  { src: "/screens/shorts.webp", label: "쇼츠", caption: "자막·발음·번역을 붙인 내 영상을 넘겨 보며 연습해요" },
];

const INTERVAL = 3800;

export default function PhoneSimulator() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % SCREENS.length), INTERVAL);
    return () => clearInterval(id);
  }, [paused]);

  const screen = SCREENS[index];

  return (
    <div
      className="flex flex-col items-center gap-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative w-[260px] sm:w-[290px] rounded-[3rem] bg-[#0b0c0e] p-[10px] shadow-[0_30px_80px_-20px_rgba(0,40,120,0.35)] ring-1 ring-black/10">
        <div className="relative overflow-hidden rounded-[2.4rem] bg-white" style={{ aspectRatio: "660 / 1434" }}>
          {SCREENS.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={`패로킷 ${s.label} 화면`}
              fill
              sizes="290px"
              priority={i === 0}
              className={`object-cover transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>

      <div role="tablist" aria-label="앱 화면 고르기" className="flex gap-1.5 rounded-full bg-surface p-1">
        {SCREENS.map((s, i) => (
          <button
            key={s.src}
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              i === index ? "bg-background text-foreground shadow-sm" : "text-text-2 hover:text-foreground"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="min-h-[2.75rem] max-w-[290px] text-center text-sm text-text-2">
        {screen.caption}
      </p>
    </div>
  );
}
