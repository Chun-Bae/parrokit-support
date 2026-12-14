import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <Image src="/pa_logo.png" alt="" width={72} height={72} className="rounded-[18px]" />
      <p className="mt-6 text-sm font-bold text-primary">404</p>
      <h1 className="mt-2 text-3xl font-bold">페이지를 찾을 수 없어요</h1>
      <p className="mt-3 text-text-2">주소가 바뀌었거나 없는 페이지예요.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-primary px-5 py-2.5 font-semibold text-white hover:bg-primary-pressed">
          홈으로
        </Link>
        <Link href="/help" className="rounded-full border border-border px-5 py-2.5 font-semibold hover:border-primary">
          도움말
        </Link>
        <Link href="/support" className="rounded-full border border-border px-5 py-2.5 font-semibold hover:border-primary">
          자주 묻는 질문
        </Link>
      </div>
    </div>
  );
}
