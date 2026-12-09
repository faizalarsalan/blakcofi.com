import { ImageResponse } from "next/og";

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
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#F5F2EC",
          color: "#0E0D0C",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "16px",
                backgroundColor: "#0E0D0C",
                color: "#F5F2EC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "34px",
                fontWeight: 800,
              }}
            >
              b.
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                fontSize: "40px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
              }}
            >
              <span>blakcofi</span>
              <span style={{ color: "#C85A32" }}>.</span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: "#E1F1E7",
              border: "2px solid #0E0D0C",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            India &amp; Global D2C CRO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            A Sharp Perspective on Your D2C Customer Journey
          </div>
          <div style={{ fontSize: "28px", color: "#5B544C", lineHeight: 1.4 }}>
            Brand-first CRO teardowns, landing page design, and Shopify / Next.js builds.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #DED7CC",
            paddingTop: "24px",
            fontSize: "22px",
            fontWeight: 700,
          }}
        >
          <span>blakcofi.com</span>
          <span style={{ color: "#C85A32" }}>Get a Free Section Redesign →</span>
        </div>
      </div>
    ),
    size
  );
}
