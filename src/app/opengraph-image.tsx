import { ImageResponse } from "next/og";

export const alt = "Proincite Consulting — Standards, assurance & certification readiness";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Site-wide default social card (uses the built-in font to stay self-contained). */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0f1b2a",
          color: "#f5f2ea",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <rect x="1" y="1" width="30" height="30" rx="2" fill="none" stroke="#f5f2ea" strokeWidth="2" />
            <path d="M9 24V8h7.5a5.5 5.5 0 0 1 0 11H9" fill="none" stroke="#f5f2ea" strokeWidth="2.4" />
            <circle cx="23.5" cy="23.5" r="2.5" fill="#f08a63" />
          </svg>
          <div style={{ fontSize: 34, letterSpacing: -0.5 }}>Proincite Consulting</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -2, maxWidth: 940 }}>
            Assurance that holds up under scrutiny.
          </div>
          <div style={{ marginTop: 28, fontSize: 26, color: "#c6ced8" }}>
            Advisory · Training · Audits · Certification readiness — India & United States
          </div>
        </div>
        <div style={{ display: "flex", height: 6, width: 160, background: "#b23a1f" }} />
      </div>
    ),
    size,
  );
}
