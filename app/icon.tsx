import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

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
          borderRadius: 16,
          background: "linear-gradient(135deg, #0b162c 0%, #0f766e 60%, #14b8a6 100%)",
          border: "2px solid #2dd4bf",
          color: "#ffffff",
          fontSize: 30,
          fontWeight: 900,
          letterSpacing: "-0.05em",
          fontFamily: "sans-serif",
        }}
      >
        sw
      </div>
    ),
    {
      ...size,
    }
  );
}