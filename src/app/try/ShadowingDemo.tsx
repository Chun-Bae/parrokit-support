"use client";

import { useRef, useState } from "react";
import { SENTENCES, SPEECH_PASS_SCORE, speak, speechMatchScore } from "./data";

// 브라우저 음성 인식(크롬·사파리). 타입은 표준에 아직 없어서 필요한 만큼만 적는다.
type Recognition = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

function createRecognition(): Recognition | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

type Result = { heard: string; score: number } | { error: string };

export default function ShadowingDemo() {
  const [index, setIndex] = useState(0);
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const recognition = useRef<Recognition | null>(null);
  const sentence = SENTENCES[index];

  const pick = (i: number) => {
    recognition.current?.stop();
    setIndex(i);
    setResult(null);
  };

  const listen = () => {
    if (!speak(sentence.text, sentence.lang)) setResult({ error: "이 브라우저는 소리 내 읽기를 지원하지 않아요." });
  };

  const record = () => {
    if (listening) {
      recognition.current?.stop();
      return;
    }
    const r = createRecognition();
    if (!r) {
      setResult({ error: "이 브라우저는 음성 인식을 지원하지 않아요. 크롬이나 사파리에서 해 보세요. 앱에서는 바로 돼요." });
      return;
    }
    r.lang = sentence.lang;
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e) => {
      const heard = e.results[0]?.[0]?.transcript ?? "";
      setResult({ heard, score: speechMatchScore(sentence.text, heard) });
    };
    r.onerror = (e) => {
      const msg =
        e.error === "not-allowed" || e.error === "service-not-allowed"
          ? "마이크 사용을 허락해 주세요. 주소창 옆 자물쇠에서 바꿀 수 있어요."
          : e.error === "no-speech"
            ? "소리가 들리지 않았어요. 다시 해 볼까요?"
            : "음성 인식을 쓸 수 없어요. 잠시 뒤 다시 해 보세요.";
      setResult({ error: msg });
    };
    r.onend = () => setListening(false);
    recognition.current = r;
    setResult(null);
    setListening(true);
    r.start();
  };

  const scored = result && "score" in result ? result : null;
  const points = scored ? Math.round(scored.score * 100) : 0;
  const passed = scored ? scored.score >= SPEECH_PASS_SCORE : false;

  return (
    <div className="rounded-[2rem] border border-border bg-background p-5 sm:p-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="문장 고르기">
        {SENTENCES.map((s, i) => (
          <button
            key={s.text}
            onClick={() => pick(i)}
            aria-pressed={i === index}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
              i === index ? "bg-foreground text-background" : "bg-surface text-text-2 hover:text-foreground"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl bg-surface p-6 text-center">
        <p className="text-2xl sm:text-3xl font-bold">{sentence.text}</p>
        <p className="mt-2 text-text-2">{sentence.meaning}</p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <button onClick={listen} className="rounded-2xl border border-border py-4 font-semibold hover:border-primary">
          듣기
        </button>
        <button
          onClick={record}
          className={`rounded-2xl py-4 font-semibold text-white ${listening ? "bg-highlight animate-pulse" : "bg-primary hover:bg-primary-pressed"}`}
        >
          {listening ? "듣는 중… 눌러서 멈추기" : "따라 말하기"}
        </button>
      </div>

      <div aria-live="polite" className="mt-5 min-h-16">
        {result && "error" in result ? <p className="text-text-2">{result.error}</p> : null}
        {scored ? (
          <div className="flex items-center gap-4">
            <p className={`text-4xl font-bold ${passed ? "text-[#15803d]" : "text-highlight"}`}>{points}점</p>
            <div>
              <p className="font-semibold">{passed ? "성공! 앱에서는 이렇게 문장 단계가 올라가요." : "80점부터 성공이에요. 한 번 더 들어 보고 말해 봐요."}</p>
              <p className="text-sm text-text-2">들은 말: {scored.heard || "(없음)"}</p>
            </div>
          </div>
        ) : null}
      </div>
      <p className="mt-3 text-xs text-text-3">
        점수는 앱과 같은 방식으로 원문과 얼마나 비슷한지 매겨요. 음성은 브라우저의 음성 인식이 처리하고 패로킷 서버로 보내지 않아요.
      </p>
    </div>
  );
}
