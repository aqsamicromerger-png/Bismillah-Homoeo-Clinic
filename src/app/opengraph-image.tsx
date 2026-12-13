import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Bismillah Homeopathic: online homeopathic consultation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { practitioner } = siteConfig;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "72px 88px",
        background: "linear-gradient(135deg, #0f2e22 0%, #1f4d3a 60%, #2a634b 100%)",
        color: "#fbfaf6",
        fontFamily: "serif",
      }}
    >
      <svg width="96" height="96" viewBox="0 0 64 64">
        <path d="M10 60V30a22 22 0 0 1 44 0v30H10Z" fill="#fbfaf6" />
        <path
          d="M32 15c10.5 8 12.5 22.5 0 37C19.5 37.5 21.5 23 32 15Z"
          fill="#1f4d3a"
          transform="rotate(-14 32 36)"
        />
      </svg>
      <div style={{ display: "flex", marginTop: 36, fontSize: 76, fontWeight: 700 }}>
        {siteConfig.name}
      </div>
      <div style={{ display: "flex", marginTop: 12, fontSize: 36, color: "#d9c08a" }}>
        Online Homeopathic Consultation
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 40,
          fontSize: 30,
          color: "#d5e3d8",
          fontFamily: "sans-serif",
        }}
      >
        {`${practitioner.name} · ${practitioner.qualification} · ${practitioner.experienceYears}+ Years of Experience`}
      </div>
    </div>,
    size,
  );
}
