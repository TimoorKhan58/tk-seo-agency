import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/constants";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
          background: "#243bde",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1,
          }}
        >
          tk.
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 15,
            fontWeight: 700,
            color: "#F7F9FC",
            textAlign: "center",
            lineHeight: 1.2,
          }}
        >
          {SITE_NAME}
        </div>
      </div>
    ),
    { ...size },
  );
}
