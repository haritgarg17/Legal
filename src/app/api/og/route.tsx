import { ImageResponse } from "next/og";
import { brandConfig } from "@/config/brand";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 50% 18%, rgba(16,185,129,0.22), transparent 52%), radial-gradient(circle at 20% 80%, rgba(11,33,25,0.65), transparent 55%), linear-gradient(155deg, #020A06 0%, #061510 55%, #0B2119 100%)",
          color: "#F0FDF4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "20px",
            color: "#6EE7B7",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>{brandConfig.name}</span>
          <span style={{ color: "#37574B" }}>•</span>
          <span style={{ color: "#A3BDB3" }}>Pre-Launch Concept Validation</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            Legal Complexity Ends Here.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#A3BDB3",
              maxWidth: "900px",
              lineHeight: 1.35,
            }}
          >
            Unified legal documentation, POSH compliance, agreement management,
            and statutory tracking being shaped with Indian SMEs and startups.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(110,231,183,0.18)",
            paddingTop: "24px",
            fontSize: "19px",
            color: "#A3BDB3",
          }}
        >
          <span>Readiness Assessment · Market Validation · Early Access</span>
          <span style={{ color: "#34D399" }}>Illustrative Pre-Launch Concept</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
