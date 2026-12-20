import { ImageResponse } from "next/og";
import { getJobById } from "@/lib/data";
import { loadOgFonts, OG_COLORS as C } from "@/lib/og";
import { companyNameOf, formatSalary, type Job } from "@/lib/types";

export const alt = "Job notice on HireForge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function titleSize(title: string) {
  if (title.length > 56) return 62;
  if (title.length > 40) return 76;
  if (title.length > 24) return 92;
  return 108;
}

export default async function JobOpengraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let job: Job | null = null;
  try {
    job = await getJobById(id);
  } catch {
    job = null;
  }

  const title = (job?.title ?? "Early-career tech jobs in India").toUpperCase();
  const company = job ? companyNameOf(job) : "HireForge";
  const isExternal = Boolean(job && (job.is_external || job.posted_by === "admin"));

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
                  width: 44,
                  height: 44,
                  backgroundColor: C.board,
                  color: C.paper,
                  fontFamily: "Anton",
                  fontSize: 30,
                }}
              >
                H
              </div>
              <div
                style={{
                  display: "flex",
                  fontFamily: "Anton",
                  fontSize: 34,
                  letterSpacing: 1,
                }}
              >
                HireForge
              </div>
            </div>
            {job && (
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    display: "flex",
                    border: `3px solid ${C.stamp}`,
                    color: C.stamp,
                    padding: "7px 12px",
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: 2,
                    transform: "rotate(-2deg)",
                  }}
                >
                  {job.type.toUpperCase()}
                </div>
                {isExternal && (
                  <div
                    style={{
                      display: "flex",
                      border: `3px solid ${C.ink}`,
                      color: C.ink,
                      padding: "7px 12px",
                      fontSize: 18,
                      fontWeight: 700,
                      letterSpacing: 2,
                      transform: "rotate(1.5deg)",
                    }}
                  >
                    EXTERNAL
                  </div>
                )}
              </div>
            )}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 52,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 3,
              color: "rgba(23,21,15,0.68)",
            }}
          >
            {company.toUpperCase()}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 14,
              fontFamily: "Anton",
              fontSize: titleSize(title),
              lineHeight: 0.96,
              letterSpacing: 1,
              maxWidth: 980,
            }}
          >
            {title}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "auto",
              borderTop: "3px dashed rgba(23,21,15,0.28)",
              paddingTop: 22,
            }}
          >
            {job ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  fontSize: 25,
                  fontWeight: 600,
                  color: "rgba(23,21,15,0.78)",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    fontSize: 30,
                    fontWeight: 700,
                    color: C.ink,
                  }}
                >
                  {formatSalary(job.salary, job.type)}
                </span>
                <span style={{ display: "flex" }}>{job.location}</span>
              </div>
            ) : (
              <span
                style={{
                  display: "flex",
                  fontSize: 25,
                  fontWeight: 600,
                  color: "rgba(23,21,15,0.78)",
                }}
              >
                Internships &amp; 0–3 year roles at Indian startups
              </span>
            )}
            <span
              style={{
                display: "flex",
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 2,
                color: C.stamp,
              }}
            >
              EARLY-CAREER · INDIA
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: loadOgFonts() }
  );
}
