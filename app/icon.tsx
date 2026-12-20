import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 15,
          background: "linear-gradient(135deg, #2dd4bf 0%, #0f766e 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#042f2e",
          fontWeight: 900,
          borderRadius: 8,
          letterSpacing: "-0.04em",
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
