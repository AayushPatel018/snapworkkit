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
          backgroundColor: "#2563eb",
          borderRadius: 16,
          color: "#ffffff",
          fontSize: 30,
          fontWeight: 900,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        SW
      </div>
    ),
    {
      ...size,
    }
  );
}