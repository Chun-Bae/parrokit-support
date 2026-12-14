import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HELP_DOCS, findDoc } from "../docs";

export const dynamicParams = false;

export function generateStaticParams() {
  return HELP_DOCS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = findDoc(slug);
  if (!doc) return {};
  return { title: `${doc.title} · 도움말`, description: doc.summary, alternates: { canonical: `/help/${doc.slug}` } };
}

export default async function HelpDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = findDoc(slug);
  if (!doc) notFound();

  const others = HELP_DOCS.filter((d) => d.slug !== doc.slug);

  return (
    <div className="page-container py-12 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Link href="/help" className="text-sm font-semibold text-text-2 hover:text-foreground">
          ← 도움말
        </Link>
        <p className="mt-6 text-sm font-bold text-primary">{doc.group}</p>
        <h1 className="mt-1 text-4xl font-bold tracking-tight">{doc.title}</h1>
        <p className="mt-3 text-lg text-text-2">{doc.summary}</p>

        <ol className="mt-12 space-y-16">
          {doc.steps.map((s, i) => (
            <li key={s.image + i} className="grid items-center gap-8 md:grid-cols-[260px_1fr]">
              <div className="mx-auto w-[240px] md:w-[260px] rounded-[2.2rem] bg-[#0b0c0e] p-2 shadow-xl">
                <div className="relative overflow-hidden rounded-[1.8rem]" style={{ aspectRatio: "600 / 1304" }}>
                  <Image src={s.image} alt={`${i + 1}단계: ${s.title}`} fill sizes="260px" className="object-cover" />
                </div>
              </div>
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h2 className="mt-4 text-2xl font-bold">{s.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-text-2">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        {doc.tips?.length ? (
          <section className="mt-16 rounded-3xl bg-surface p-8">
            <h2 className="text-lg font-bold">알아 두면 좋아요</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-text-2">
              {doc.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {others.length ? (
          <section className="mt-14">
            <h2 className="text-lg font-bold">다른 안내</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {others.map((d) => (
                <li key={d.slug}>
                  <Link href={`/help/${d.slug}`} className="inline-block rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-primary">
                    {d.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
