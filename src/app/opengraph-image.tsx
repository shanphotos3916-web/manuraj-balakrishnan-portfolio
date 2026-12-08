import { ImageResponse } from "next/og";

export const alt = "Manuraj Balakrishnan | Ecommerce Engineering";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080808",
          color: "#FFFFFF",
          padding: "64px 72px",
          border: "1px solid rgba(255,255,255,0.12)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            backgroundColor: "#E50914",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 48,
                height: 48,
                border: "2px solid #E50914",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              MB
            </div>
            <div style={{ fontSize: 18, letterSpacing: "0.24em", color: "#A1A1A1" }}>
              MANURAJ BALAKRISHNAN
            </div>
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: "0.18em",
              color: "#E50914",
              fontWeight: 600,
            }}
          >
            INDIA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 20,
              letterSpacing: "0.22em",
              color: "#E50914",
              fontWeight: 600,
            }}
          >
            ECOMMERCE ENGINEERING
          </div>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              maxWidth: 960,
            }}
          >
            Building commerce experiences that move business forward.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 28,
            fontSize: 18,
            color: "#A1A1A1",
            letterSpacing: "0.08em",
          }}
        >
          <span>4.5+ YEARS EXPERIENCE</span>
          <span>25+ DEVELOPERS LED</span>
          <span>15+ D2C BRANDS</span>
          <span style={{ color: "#FFFFFF" }}>SHOPIFY • CRO • UCP</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
