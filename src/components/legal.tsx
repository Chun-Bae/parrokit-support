import Link from "next/link";

export type LegalVersion = { href: string; label: string; current?: boolean };

export function Article({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <section id={`a${num}`} className="scroll-mt-24 border-b border-border/50 pb-10 mb-10 last:border-0 last:mb-0 last:pb-0">
      <h2 className="text-xl sm:text-2xl font-bold mb-5 flex items-center gap-4 text-foreground">
        <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center text-base font-bold font-mono">
          {num}
        </span>
        {title}
      </h2>
      <div className="sm:pl-14 text-muted-foreground font-medium leading-relaxed space-y-4">{children}</div>
    </section>
  );
}

export function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border">
      <table className="w-full text-sm text-left">
        <thead className="bg-muted text-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-border align-top">
              {row.map((cell, j) => (
                <td key={j} className={`px-4 py-3 ${j === 0 ? "text-foreground font-semibold" : ""}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LegalPage({
  title,
  intro,
  effective,
  announced,
  versions,
  notice,
  children,
}: {
  title: string;
  intro: string;
  effective: string;
  announced?: string;
  versions: LegalVersion[];
  notice?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-foreground py-12 sm:py-16 px-6 sm:px-12">
      <div className="max-w-4xl mx-auto">
        <nav aria-label="문서 버전" className="mb-10 flex flex-wrap gap-4 justify-between items-center">
          <Link href="/" className="text-brand-primary hover:underline font-bold flex items-center gap-2">
            <span aria-hidden>←</span> 홈으로
          </Link>
          <ul className="flex flex-wrap gap-2 text-sm">
            {versions.map((v) => (
              <li key={v.href}>
                <Link
                  href={v.href}
                  aria-current={v.current ? "page" : undefined}
                  className={`inline-block rounded-full border px-3 py-1.5 font-semibold transition-colors ${
                    v.current
                      ? "border-brand-primary bg-brand-primary/10 text-brand-secondary dark:text-brand-accent"
                      : "border-border text-muted-foreground hover:border-brand-primary hover:text-brand-primary"
                  }`}
                >
                  {v.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <header className="mb-12 border-b border-border/50 pb-10">
          <h1 className="text-4xl lg:text-5xl font-black mb-5 tracking-tight text-foreground">{title}</h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">{intro}</p>
          <p className="mt-5 text-sm font-semibold text-foreground/70">
            시행일 {effective}
            {announced ? ` · 공고일 ${announced}` : ""}
          </p>
          {notice ? <div className="mt-6">{notice}</div> : null}
        </header>

        <article>{children}</article>
      </div>
    </div>
  );
}
