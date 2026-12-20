import { ImageResponse } from "next/og";
import { loadOgFonts, OG_COLORS as C } from "@/lib/og";

export const alt = "HireForge — early-career tech jobs in India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: C.board,
          padding: 44,
          fontFamily: "Barlow",
        }}
      >
        <div
          style={{
            position: "relative",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            backgroundColor: C.paper,
            color: C.ink,
            padding: "52px 64px 46px",
            boxShadow: "0 18px 36px rgba(0,0,0,0.35)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 18,
              left: 588,
              width: 24,
              height: 24,
              borderRadius: 999,
              backgroundColor: C.stamp,
              boxShadow: "0 3px 4px rgba(0,0,0,0.3)",
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 48,
                  height: 48,
                  backgroundColor: C.board,
                  color: C.paper,
                  fontFamily: "Anton",
                  fontSize: 32,
                }}
              >
                H
              </div>
              <div
                style={{
                  display: "flex",
                  fontFamily: "Anton",
                  fontSize: 38,
                  letterSpacing: 1,
                }}
              >
                HireForge
              </div>
            </div>
            <div
              style={{
                display: "flex",
                border: `3px solid ${C.stamp}`,
                color: C.stamp,
                padding: "8px 14px",
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 2,
                transform: "rotate(-2deg)",
              }}
            >
              EARLY-CAREER · INDIA
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 56,
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "Anton",
                fontSize: 110,
                lineHeight: 0.95,
                letterSpacing: 1,
              }}
            >
              FIRST JOBS,
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                marginTop: 8,
                fontFamily: "Anton",
                fontSize: 110,
                lineHeight: 0.95,
                letterSpacing: 1,
              }}
            >
              <span
                style={{
                  display: "flex",
                  backgroundColor: C.mark,
                  padding: "2px 16px 0",
                }}
              >
                PINNED
              </span>
              <span style={{ display: "flex" }}>FRESH DAILY.</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "auto",
              borderTop: "3px dashed rgba(23,21,15,0.28)",
              paddingTop: 22,
              fontSize: 24,
              fontWeight: 600,
              color: "rgba(23,21,15,0.8)",
            }}
          >
            <span style={{ display: "flex" }}>
              Internships &amp; 0–3 year roles at Indian startups
            </span>
            <span style={{ display: "flex", fontWeight: 700, color: C.ink }}>
              HireForge
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: loadOgFonts() }
  );
}
