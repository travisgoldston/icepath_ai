import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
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
          background: "#0B1220",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 600,
            color: "#F5F8FC",
            letterSpacing: -2,
          }}
        >
          icepath<span style={{ color: "#75BFFF" }}>.</span>
        </div>
        <div style={{ marginTop: 28, fontSize: 36, color: "#94A3B8", maxWidth: 820 }}>
          Build better. Get found. Grow smarter.
        </div>
      </div>
    ),
    size,
  );
}
