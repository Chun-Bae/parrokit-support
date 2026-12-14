"use client";

import { useRef, useState } from "react";
import { WORDS, shuffle, speak, type SampleWord } from "./data";

type GameId = "cloze" | "meaning" | "listen" | "ox" | "match";

// 이름과 설명은 앱의 단어 게임 고르기 화면(word_game_picker_sheet.dart)과 같다.
const GAMES: { id: GameId; title: string; description: string }[] = [
  { id: "cloze", title: "예문 빈칸 채우기", description: "예문에서 빠진 단어를 맞혀요." },
  { id: "meaning", title: "뜻 고르기", description: "단어를 보고 알맞은 뜻을 골라요." },
  { id: "listen", title: "듣고 고르기", description: "소리를 듣고 알맞은 뜻을 골라요." },
  { id: "ox", title: "OX 퀴즈", description: "단어와 뜻이 맞는 짝인지 골라요." },
  { id: "match", title: "카드 짝 맞추기", description: "단어 카드와 뜻 카드를 짝지어요." },
];

const ROUND = 5;

// 누를 때만 부르는 시계. 렌더 중에는 쓰지 않는다.
function nowMs() {
  return performance.now();
}

type Question = {
  word: SampleWord;
  prompt: string;
  sub?: string;
  options: string[];
  answer: string;
};

function blankOut(example: string, word: string) {
  return example.replace(new RegExp(`\\b${word}\\b`, "i"), "_____");
}

function makeQuestions(game: Exclude<GameId, "match">): Question[] {
  return shuffle(WORDS)
    .slice(0, ROUND)
    .map((w) => {
      const others = shuffle(WORDS.filter((o) => o.word !== w.word)).slice(0, 3);
      if (game === "cloze") {
        return {
          word: w,
          prompt: blankOut(w.example, w.word),
          sub: w.exampleMeaning,
          options: shuffle([w.word, ...others.map((o) => o.word)]),
          answer: w.word,
        };
      }
      if (game === "ox") {
        const right = Math.random() < 0.5;
        const shown = right ? w.meaning : others[0].meaning;
        return { word: w, prompt: w.word, sub: shown, options: ["O", "X"], answer: right ? "O" : "X" };
      }
      return {
        word: w,
        prompt: game === "listen" ? "" : w.word,
        options: shuffle([w.meaning, ...others.map((o) => o.meaning)]),
        answer: w.meaning,
      };
    });
}

export default function WordGameDemo() {
  const [game, setGame] = useState<GameId | null>(null);

  return (
    <div className="rounded-[2rem] border border-border bg-background p-5 sm:p-8">
      {game === null ? (
        <Picker onPick={setGame} />
      ) : game === "match" ? (
        <MatchGame onExit={() => setGame(null)} />
      ) : (
        <ChoiceGame key={game} game={game} onExit={() => setGame(null)} />
      )}
    </div>
  );
}

function Picker({ onPick }: { onPick: (g: GameId) => void }) {
  return (
    <div>
      <h3 className="text-lg font-bold">게임을 골라 보세요</h3>
      <p className="mt-1 text-sm text-text-2">샘플 단어 {WORDS.length}개로 해 봐요. 앱에서는 내가 모은 단어로 7가지 게임을 해요.</p>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {GAMES.map((g) => (
          <li key={g.id}>
            <button
              onClick={() => onPick(g.id)}
              className="w-full rounded-2xl border border-border p-4 text-left transition-colors hover:border-primary hover:bg-primary-soft"
            >
              <span className="block font-semibold">{g.title}</span>
              <span className="mt-0.5 block text-sm text-text-2">{g.description}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GameHeader({ title, progress, onExit }: { title: string; progress?: string; onExit: () => void }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-3">
      <button onClick={onExit} className="text-sm font-semibold text-text-2 hover:text-foreground">
        ← 게임 고르기
      </button>
      <p className="font-bold">{title}</p>
      <p className="min-w-12 text-right text-sm font-semibold text-text-2">{progress}</p>
    </div>
  );
}

function ChoiceGame({ game, onExit }: { game: Exclude<GameId, "match">; onExit: () => void }) {
  const title = GAMES.find((g) => g.id === game)!.title;
  const [questions, setQuestions] = useState(() => makeQuestions(game));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const done = index >= questions.length;

  if (done) {
    return (
      <div>
        <GameHeader title={title} onExit={onExit} />
        <div className="py-8 text-center">
          <p className="text-2xl font-bold">
            {questions.length}문제 중 {score}개 맞혔어요
          </p>
          <p className="mt-2 text-text-2">앱에서는 틀린 단어가 복습에 더 빨리 돌아와요.</p>
          <button
            onClick={() => {
              setQuestions(makeQuestions(game));
              setIndex(0);
              setScore(0);
              setPicked(null);
            }}
            className="mt-6 rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-pressed"
          >
            다시 하기
          </button>
        </div>
      </div>
    );
  }

  const q = questions[index];
  const choose = (option: string) => {
    if (picked) return;
    setPicked(option);
    if (option === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    setPicked(null);
    setIndex((i) => i + 1);
  };

  return (
    <div>
      <GameHeader title={title} progress={`${index + 1} / ${questions.length}`} onExit={onExit} />
      <div className="rounded-2xl bg-surface p-6 text-center">
        {game === "listen" ? (
          <button
            onClick={() => speak(q.word.word)}
            className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 font-semibold shadow-sm"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
            소리 듣기
          </button>
        ) : (
          <p className={`font-bold ${game === "cloze" ? "text-lg sm:text-xl" : "text-3xl"}`}>{q.prompt}</p>
        )}
        {q.sub ? <p className={`mt-3 ${game === "ox" ? "text-2xl font-bold text-primary" : "text-text-2"}`}>{q.sub}</p> : null}
      </div>

      <div className={`mt-4 grid gap-2 ${game === "ox" ? "grid-cols-2" : "sm:grid-cols-2"}`}>
        {q.options.map((o) => {
          const isAnswer = picked !== null && o === q.answer;
          const isWrongPick = picked === o && o !== q.answer;
          return (
            <button
              key={o}
              onClick={() => choose(o)}
              disabled={picked !== null}
              className={`rounded-2xl border px-4 py-4 font-semibold transition-colors ${
                isAnswer
                  ? "border-[#15803d] bg-[#ecfdf5] text-[#15803d]"
                  : isWrongPick
                    ? "border-highlight bg-[#fef2f2] text-highlight"
                    : "border-border hover:border-primary"
              } ${game === "ox" ? "text-3xl" : ""}`}
            >
              {o}
            </button>
          );
        })}
      </div>

      {picked ? (
        <div className="mt-5 flex items-center justify-between gap-4" aria-live="polite">
          <p className={`font-semibold ${picked === q.answer ? "text-[#15803d]" : "text-highlight"}`}>
            {picked === q.answer ? "맞았어요" : `정답은 ${q.answer}`}
            <span className="ml-2 font-normal text-text-2">
              {q.word.word} · {q.word.meaning}
            </span>
          </p>
          <button onClick={next} className="shrink-0 rounded-full bg-foreground px-5 py-2.5 font-semibold text-background">
            다음
          </button>
        </div>
      ) : null}
    </div>
  );
}

type Card = { id: string; text: string; pair: string };

function makeCards(): Card[] {
  const picked = shuffle(WORDS).slice(0, 4);
  return shuffle(
    picked.flatMap((w) => [
      { id: `w-${w.word}`, text: w.word, pair: w.word },
      { id: `m-${w.word}`, text: w.meaning, pair: w.word },
    ]),
  );
}

function MatchGame({ onExit }: { onExit: () => void }) {
  const [cards, setCards] = useState(makeCards);
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const started = useRef<number | null>(null);
  const [seconds, setSeconds] = useState<number | null>(null);
  const done = matched.length === cards.length / 2;

  const tap = (card: Card) => {
    if (matched.includes(card.pair) || wrong.length) return;
    if (started.current === null) started.current = nowMs();
    if (selected === null) {
      setSelected(card.id);
      return;
    }
    if (selected === card.id) {
      setSelected(null);
      return;
    }
    const first = cards.find((c) => c.id === selected)!;
    if (first.pair === card.pair) {
      const next = [...matched, card.pair];
      setMatched(next);
      setSelected(null);
      if (next.length === cards.length / 2 && started.current !== null) {
        setSeconds(Math.round((nowMs() - started.current) / 1000));
      }
    } else {
      setMistakes((m) => m + 1);
      setWrong([first.id, card.id]);
      setSelected(null);
      setTimeout(() => setWrong([]), 600);
    }
  };

  const reset = () => {
    setCards(makeCards());
    setSelected(null);
    setMatched([]);
    setMistakes(0);
    setSeconds(null);
    started.current = null;
  };

  return (
    <div>
      <GameHeader title="카드 짝 맞추기" progress={`${matched.length} / ${cards.length / 2}`} onExit={onExit} />
      {done ? (
        <div className="py-8 text-center">
          <p className="text-2xl font-bold">다 맞췄어요!</p>
          {/* 앱처럼 실수 한 번에 1초를 더한다 */}
          <p className="mt-2 text-text-2">
            실수 {mistakes}번(+{mistakes}초) · {(seconds ?? 0) + mistakes}초
          </p>
          <button onClick={reset} className="mt-6 rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-pressed">
            다시 하기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {cards.map((c) => {
            const isMatched = matched.includes(c.pair);
            const isSelected = selected === c.id;
            const isWrong = wrong.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => tap(c)}
                disabled={isMatched}
                className={`min-h-20 rounded-2xl border px-3 py-4 font-semibold transition-all ${
                  isMatched
                    ? "border-transparent bg-surface text-text-3 opacity-50"
                    : isWrong
                      ? "border-highlight bg-[#fef2f2] text-highlight"
                      : isSelected
                        ? "border-primary bg-primary-soft text-primary"
                        : "border-border hover:border-primary"
                }`}
              >
                {c.text}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
