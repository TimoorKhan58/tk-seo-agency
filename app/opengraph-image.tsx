import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          background: "linear-gradient(135deg, #0A1628 0%, #0f2440 100%)",
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: "#F7F9FC",
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          {SITE_NAME}
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 28,
            fontWeight: 600,
            color: "#C9A84C",
          }}
        >
          {SITE_TAGLINE}
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 22,
            color: "rgba(247, 249, 252, 0.85)",
            maxWidth: 800,
            lineHeight: 1.4,
          }}
        >
          Global SEO & web development — Islamabad · USA · UK · UAE
        </div>
      </div>
    ),
    { ...size }
  );
}
