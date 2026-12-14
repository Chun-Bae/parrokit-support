import type { Metadata } from "next";
import WordGameDemo from "./WordGameDemo";
import ShadowingDemo from "./ShadowingDemo";
import StoreButtons from "@/components/StoreButtons";

export const metadata: Metadata = {
  title: "체험해 보기",
  description: "패로킷의 단어 게임과 따라 말하기를 브라우저에서 바로 해 보세요.",
  alternates: { canonical: "/try" },
};

export default function TryPage() {
  return (
    <div className="page-container py-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-bold text-primary">체험</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">앱 받기 전에 맛보기</h1>
        <p className="mt-3 text-text-2">앱의 단어 게임과 따라 말하기를 여기서 해 볼 수 있어요. 앱에서는 내 영상에서 모은 문장과 단어로 해요.</p>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">단어 게임</h2>
          <div className="mt-5">
            <WordGameDemo />
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">따라 말하기</h2>
          <p className="mt-2 text-text-2">듣고, 마이크를 눌러 따라 말하면 점수가 나와요.</p>
          <div className="mt-5">
            <ShadowingDemo />
          </div>
        </section>

        <section className="mt-16 rounded-3xl bg-surface p-8 text-center">
          <h2 className="text-xl font-bold">내 영상으로 해 보고 싶다면</h2>
          <StoreButtons className="mt-5 justify-center" />
        </section>
      </div>
    </div>
  );
}
