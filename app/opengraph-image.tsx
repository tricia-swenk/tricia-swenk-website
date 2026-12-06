import { ImageResponse } from "next/og";

// The preview picture that shows up when the link is shared (LinkedIn, texts, Slack...)
export const alt = "Tricia Swenk | Customer Experience & AI-Assisted Builder";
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
          background: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ width: 24, height: "100%", background: "#1F5F5B" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 90px",
            flex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", marginBottom: 44 }}>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 48,
                background: "#1F5F5B",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 40,
                fontWeight: 700,
              }}
            >
              TS
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginLeft: 28 }}>
              <div style={{ fontSize: 44, fontWeight: 700, color: "#111827" }}>Tricia Swenk</div>
              <div style={{ fontSize: 28, color: "#1F5F5B", marginTop: 4 }}>
                Customer Experience & AI-Assisted Builder
              </div>
            </div>
          </div>
          <div style={{ fontSize: 54, fontWeight: 700, color: "#111827", lineHeight: 1.15, maxWidth: 960 }}>
            I solve customer problems, and now I build the tools to do it.
          </div>
          <div style={{ fontSize: 26, color: "#4B5563", marginTop: 36 }}>
            Huntsville, AL · Open to remote roles
          </div>
        </div>
      </div>
    ),
    size
  );
}
