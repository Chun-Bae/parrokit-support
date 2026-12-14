import QRCode from "qrcode";
import { SITE_URL } from "./site";

// 빌드할 때 SVG로 만든다. 폰 카메라로 찍으면 /download가 기기에 맞는 스토어로 보낸다.
export default async function DownloadQR({ size = 132 }: { size?: number }) {
  const svg = await QRCode.toString(`${SITE_URL}/download`, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#111418", light: "#ffffff" },
  });
  return (
    <div className="inline-flex rounded-2xl border border-border bg-white p-3">
      <div
        role="img"
        aria-label="패로킷 내려받기 QR 코드"
        style={{ width: size, height: size }}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </div>
  );
}
