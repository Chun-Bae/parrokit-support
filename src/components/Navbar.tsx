import Link from "next/link";
import Image from "next/image";
import { APP_STORE_URL, NAV_LINKS } from "./site";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="page-container h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="패로킷 홈">
          <Image src="/pa_logo.png" alt="" width={32} height={32} className="rounded-[9px]" priority />
          <span className="text-lg font-bold tracking-tight">패로킷</span>
        </Link>

        <nav aria-label="주 메뉴" className="hidden md:flex items-center gap-8 text-[15px] font-medium text-text-2">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-foreground transition-colors">
              {l.label}
            </Link>
          ))}
          <a
            href={APP_STORE_URL}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-pressed transition-colors"
          >
            앱 받기
          </a>
        </nav>

        <details className="md:hidden relative">
          <summary
            aria-label="메뉴 열기"
            className="list-none cursor-pointer rounded-lg p-2 -mr-2 text-foreground hover:bg-surface"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <nav
            aria-label="주 메뉴"
            className="absolute right-0 top-12 w-56 rounded-2xl border border-border bg-background p-2 shadow-xl"
          >
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-xl px-4 py-3 text-[15px] font-medium hover:bg-surface">
                {l.label}
              </Link>
            ))}
            <a
              href={APP_STORE_URL}
              className="mt-1 block rounded-xl bg-primary px-4 py-3 text-center text-[15px] font-semibold text-white"
            >
              앱 받기
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
