import { ImageResponse } from "next/og";

// Icon used when someone saves the site to their phone's home screen
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#1F5F5B",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 76,
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        TS
      </div>
    ),
    size
  );
}
