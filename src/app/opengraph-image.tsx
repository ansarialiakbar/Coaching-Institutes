import { ImageResponse } from "next/og";
import { instituteData } from "@/data/institute";

export const alt = `${instituteData.name} — Board, Government & Competitive Exam Coaching`;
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
          backgroundColor: "#10203a",
          color: "#faf9f6",
          padding: "72px 84px",
          fontFamily: "Georgia, serif",
          borderTop: "10px solid #c89b3c",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "8px",
              border: "2px solid #c89b3c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#c89b3c",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            S
          </div>
          <span
            style={{
              fontSize: "30px",
              fontWeight: 600,
              letterSpacing: "0.01em",
            }}
          >
            {instituteData.name}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "920px",
          }}
        >
          <div
            style={{
              fontSize: "58px",
              lineHeight: 1.12,
              fontWeight: 600,
              color: "#faf9f6",
            }}
          >
            Focused coaching for Boards, Government, and Competitive Exams.
          </div>
          <div
            style={{
              fontSize: "26px",
              fontFamily: "sans-serif",
              color: "#d4dce8",
            }}
          >
            Classes 9–12  |  SSC, Banking, Railway, Police & State PSC  |  JEE, NEET, CUET & NDA
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(250, 249, 246, 0.2)",
            paddingTop: "24px",
            fontFamily: "sans-serif",
            fontSize: "22px",
            color: "#c89b3c",
          }}
        >
          <span>Book a Free Demo Class</span>
          <span style={{ color: "#d4dce8" }}>
            {instituteData.isDemoMode ? "Client Preview Demo" : instituteData.contact.city}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
