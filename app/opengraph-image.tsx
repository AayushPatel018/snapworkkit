import React from "react";
import { ImageResponse } from "next/og";
import { BRAND_NAME } from "@/app/lib/site";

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
          padding: "64px",
          background: "linear-gradient(135deg, #eff6ff 0%, #ffffff 55%, #ecfdf5 100%)",
          color: "#0f172a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: "12px",
            padding: "10px 20px",
            borderRadius: "999px",
            backgroundColor: "#dcfce7",
            color: "#166534",
            fontSize: "22px",
            fontWeight: 700,
          }}
        >
          <span>100% Local Browser Processing • No File Uploads</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#0f172a",
            }}
          >
            {BRAND_NAME}
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 500,
              color: "#334155",
              maxWidth: "960px",
              lineHeight: 1.35,
            }}
          >
            Fast, privacy-first PDF, image, calculator, and developer tools right in your browser.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "22px",
            fontWeight: 600,
            color: "#2563eb",
          }}
        >
          <span>PDF Studio • Image Compressor • Calculators • Dev Tools</span>
          <span style={{ color: "#64748b" }}>Free • No Sign-Up</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}