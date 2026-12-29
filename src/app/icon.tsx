import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050505",
          border: "2px solid #F97316",
          borderRadius: 8,
          color: "#F5EAD6",
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "-0.05em",
          fontFamily: "monospace",
        }}
      >
        MU
      </div>
    ),
    { ...size }
  );
}
