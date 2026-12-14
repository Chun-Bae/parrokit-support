import { APP_STORE_URL, PLAY_STORE_URL } from "@/components/site";

// QR 코드가 가리키는 주소. 기기를 보고 맞는 스토어로 보낸다.
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  let target = "/";
  if (/iPhone|iPad|iPod|Macintosh.*Mobile/i.test(ua)) target = APP_STORE_URL;
  else if (/Android/i.test(ua)) target = PLAY_STORE_URL;
  return Response.redirect(new URL(target, request.url), 302);
}
