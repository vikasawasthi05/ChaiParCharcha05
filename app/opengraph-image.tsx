import { ImageResponse } from "next/og";

export const alt = "Chai Par Charcha — Where Ideas Find a Voice.";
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
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          background: "#fbf5e8",
          color: "#3a2418",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#c2571b",
              fontWeight: 700,
            }}
          >
            Converse · Connect · Co-create
          </div>
          <div style={{ fontSize: 108, fontWeight: 800, lineHeight: 1.02, marginTop: 24 }}>
            Chai Par
          </div>
          <div style={{ fontSize: 108, fontWeight: 800, lineHeight: 1.02, color: "#1f3d2b" }}>
            Charcha
          </div>
          <div style={{ fontSize: 40, marginTop: 28, color: "#7a4420" }}>
            Where Ideas Find a Voice.
          </div>
        </div>

        {/* chai glass */}
        <svg width="300" height="425" viewBox="0 0 120 170">
          <path d="M44 36c-7-7 6-12-1-20M60 34c-7-8 7-14 0-24M76 36c-7-7 6-12-1-20" stroke="#a8632a" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M27 62h66l-5.2 78.5c-.5 7-5.4 11.5-12.4 11.5H44.6c-7 0-11.9-4.5-12.4-11.5Z" fill="#c2701f" />
          <path d="M27 62h66l-.9 13.5c-9 4-19 4-33 0s-23 .5-31.2-.5Z" fill="#e8b878" />
          <path d="M22 50h76l-6.2 91c-.6 8.6-6.6 14-15 14H43.2c-8.4 0-14.4-5.4-15-14Z" stroke="#3a2418" strokeWidth="3.5" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
    ),
    size,
  );
}
