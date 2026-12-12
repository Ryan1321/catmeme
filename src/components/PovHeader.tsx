import React from "react";

interface PovHeaderProps {
  topLine?: string;
  title: string;
  watermark?: string;
}

export const PovHeader: React.FC<PovHeaderProps> = ({
  topLine = "POV:",
  title,
  watermark = "@CatMemesStudio",
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 175,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          color: "#111111",
          fontFamily:
            '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
          fontWeight: 800,
          fontSize: 48,
          lineHeight: 1.15,
          padding: "10px 28px",
          borderRadius: 18,
          boxShadow: "0 6px 20px rgba(0,0,0,0.16)",
          marginBottom: -4,
          zIndex: 2,
        }}
      >
        {topLine}
      </div>
      <div
        style={{
          backgroundColor: "#ffffff",
          color: "#111111",
          fontFamily:
            '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
          fontWeight: 800,
          fontSize: 48,
          lineHeight: 1.2,
          padding: "14px 34px",
          borderRadius: 20,
          boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
          textAlign: "center",
          maxWidth: 960,
          zIndex: 1,
        }}
      >
        {title}
      </div>
      {watermark ? (
        <div
          style={{
            marginTop: 18,
            fontFamily:
              '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
            fontWeight: 700,
            fontSize: 34,
            color: "rgba(30, 30, 30, 0.34)",
            letterSpacing: "0.01em",
          }}
        >
          {watermark}
        </div>
      ) : null}
    </div>
  );
};
