import { ImageResponse } from "next/og";
import { PERSON } from "./seo";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

type Options = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

export const renderOgImage = ({ eyebrow, title, subtitle }: Options) =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#F5F5F7",
              color: "#1D1D1F",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            RK
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#FFFFFF", fontSize: 28, fontWeight: 700 }}>{PERSON.name}</div>
            <div style={{ color: "#8A8A8A", fontSize: 20 }}>{PERSON.jobTitle}</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              color: "#A1A1A6",
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              color: "#FFFFFF",
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.1,
              maxWidth: 960,
            }}
          >
            {title}
          </div>
          <div style={{ color: "#B4B4B4", fontSize: 28, lineHeight: 1.4, maxWidth: 900 }}>
            {subtitle}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "#6E6E6E", fontSize: 24 }}>
            React · Next.js · TypeScript · Node · WordPress
          </div>
          <div style={{ color: "#A1A1A6", fontSize: 24, fontWeight: 700 }}>ruslan-dev.com</div>
        </div>
      </div>
    ),
    ogSize,
  );
