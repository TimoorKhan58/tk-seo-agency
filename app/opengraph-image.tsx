import { ImageResponse } from "next/og";

export const alt = "TK Digital — SEO and web development studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#243bde", color: "#fff" }}>
      <div style={{ fontSize: 35, fontWeight: 700 }}>TK Digital</div>
      <div style={{ fontSize: 89, fontWeight: 800, lineHeight: 1.05, maxWidth: 970 }}>
        SEO & websites for service businesses.
      </div>
      <div style={{ fontSize: 25, color: "#e4e8ff" }}>Islamabad, Pakistan</div>
    </div>,
    size,
  );
}
