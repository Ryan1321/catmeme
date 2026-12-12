import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

interface CinematicSubtitleProps {
  line1: string;
  line2?: string;
  durationInFrames: number;
  top?: number;
}

export const CinematicSubtitle: React.FC<CinematicSubtitleProps> = ({
  line1,
  line2,
  durationInFrames,
  top = 240,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 18, Math.max(20, durationInFrames - 18), durationInFrames],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    },
  );
  const translateY = interpolate(frame, [0, 22], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 72,
        right: 72,
        textAlign: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
        zIndex: 55,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: 'Georgia, "Times New Roman", "Palatino Linotype", serif',
          fontSize: 48,
          fontWeight: 400,
          fontStyle: "italic",
          lineHeight: 1.35,
          color: "#faf3e6",
          letterSpacing: "0.015em",
          textShadow:
            "0 3px 18px rgba(0, 0, 0, 0.72), 0 1px 4px rgba(0, 0, 0, 0.85)",
        }}
      >
        <div>{line1}</div>
        {line2 ? <div style={{ marginTop: 6 }}>{line2}</div> : null}
      </div>
    </div>
  );
};

interface GoldenDustMotesProps {
  warmth?: "gold" | "amber";
}

export const GoldenDustMotes: React.FC<GoldenDustMotesProps> = ({
  warmth = "gold",
}) => {
  const frame = useCurrentFrame();
  const color = warmth === "gold" ? "#fff6cc" : "#ffdca0";
  const motes = Array.from({ length: 18 }).map((_, i) => {
    const baseX = 110 + ((i * 173) % 860);
    const baseY = 260 + ((i * 251) % 1280);
    const r = 2.5 + (i % 4) * 1.6;
    const speedX = 0.25 + (i % 3) * 0.14;
    const speedY = -0.35 - (i % 4) * 0.12;
    const phase = i * 1.3;
    return { baseX, baseY, r, speedX, speedY, phase };
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 32,
        pointerEvents: "none",
      }}
    >
      {motes.map((m, idx) => {
        const x = m.baseX + Math.sin(frame * 0.025 + m.phase) * 28 + frame * m.speedX * 0.4;
        const y = m.baseY + frame * m.speedY * 0.8;
        const op = 0.22 + 0.36 * (0.5 + 0.5 * Math.sin(frame * 0.05 + m.phase));
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: m.r * 2,
              height: m.r * 2,
              borderRadius: "50%",
              backgroundColor: color,
              boxShadow: `0 0 ${m.r * 4}px ${color}`,
              opacity: op,
            }}
          />
        );
      })}
    </div>
  );
};

interface RisingSoupSteamProps {
  x: number;
  y: number;
}

export const RisingSoupSteam: React.FC<RisingSoupSteamProps> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const wisps = [
    { dx: -16, phase: 0, h: 120 },
    { dx: 4, phase: 28, h: 145 },
    { dx: 20, phase: 54, h: 110 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 18,
        pointerEvents: "none",
      }}
    >
      {wisps.map((w, idx) => {
        const cycle = (frame + w.phase) % 90;
        const t = cycle / 90;
        const curY = -t * w.h;
        const curX = w.dx + Math.sin(t * Math.PI * 2 + idx) * 14;
        const op = interpolate(t, [0, 0.2, 0.75, 1], [0, 0.34, 0.16, 0], {
          extrapolateRight: "clamp",
        });
        const scale = interpolate(t, [0, 1], [0.6, 1.5]);
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: curX,
              top: curY,
              width: 34,
              height: 54,
              borderRadius: "50%",
              background:
                "radial-gradient(ellipse at center, rgba(255,248,236,0.55) 0%, rgba(255,248,236,0) 72%)",
              transform: `translate(-50%, -50%) scale(${scale})`,
              opacity: op,
              filter: "blur(6px)",
            }}
          />
        );
      })}
    </div>
  );
};

export const WindowRainStreaks: React.FC = () => {
  const frame = useCurrentFrame();
  const drops = Array.from({ length: 26 }).map((_, i) => {
    const x = 135 + ((i * 89) % 810);
    const speed = 10 + (i % 5) * 4;
    const y = 310 + ((frame * speed + i * 73) % 620);
    const len = 28 + (i % 4) * 16;
    const op = 0.18 + (i % 3) * 0.11;
    return { x, y, len, op };
  });

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 20,
        pointerEvents: "none",
      }}
    >
      {drops.map((d, idx) => (
        <line
          key={idx}
          x1={d.x}
          y1={d.y}
          x2={d.x - 3}
          y2={d.y + d.len}
          stroke="rgba(210, 232, 255, 0.85)"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity={d.op}
        />
      ))}
    </svg>
  );
};

interface PhoneNotificationProps {
  x: number;
  y: number;
}

export const PhoneNotificationCard: React.FC<PhoneNotificationProps> = ({
  x,
  y,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 22, 165, 190], [0, 0.96, 0.96, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slideY = interpolate(frame, [0, 24], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const glowPulse = 0.35 + 0.15 * Math.sin(frame * 0.09);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 560,
        transform: `translate(-50%, -50%) translateY(${slideY}px)`,
        opacity,
        zIndex: 42,
        pointerEvents: "none",
      }}
    >
      {/* Frosted dark-glass iOS lock-screen notification stack */}
      <div
        style={{
          backgroundColor: "rgba(18, 24, 38, 0.78)",
          border: "1.5px solid rgba(190, 215, 255, 0.24)",
          borderRadius: 24,
          padding: "20px 24px",
          boxShadow: `0 16px 40px rgba(0, 0, 0, 0.55), 0 0 36px rgba(130, 175, 255, ${glowPulse})`,
          fontFamily:
            '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#ff5a5f",
                boxShadow: "0 0 10px #ff5a5f",
              }}
            />
            <span
              style={{
                color: "#ff8c90",
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "0.02em",
              }}
            >
              3 Missed Calls · Mom
            </span>
          </div>
          <span style={{ color: "rgba(215, 228, 248, 0.55)", fontSize: 20 }}>
            2:14 AM
          </span>
        </div>

        <div
          style={{
            color: "#f4f7fc",
            fontWeight: 600,
            fontSize: 28,
            lineHeight: 1.32,
          }}
        >
          &ldquo;Did you eat today? Call me when you&apos;re free.&rdquo;
        </div>
      </div>
    </div>
  );
};

interface FilmFrameOverlayProps {
  warmTint?: number;
}

export const FilmFrameOverlay: React.FC<FilmFrameOverlayProps> = ({
  warmTint = 0,
}) => {
  const frame = useCurrentFrame();
  // Subtle organic flicker mimicking real 35mm film projection
  const grainOp = 0.045 + 0.015 * Math.sin(frame * 1.7);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      {/* Soft cinematic vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 44%, rgba(6,5,10,0.58) 100%)",
        }}
      />
      {/* Gentle warm nostalgic wash when at home */}
      {warmTint > 0 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(255, 198, 120, ${warmTint})`,
            mixBlendMode: "soft-light",
          }}
        />
      ) : null}
      {/* Delicate top/bottom gradient for comfortable subtitle legibility */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 360,
          background:
            "linear-gradient(to bottom, rgba(6,5,10,0.48) 0%, rgba(6,5,10,0) 100%)",
        }}
      />
      {/* Micro film-grain texture dots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: grainOp,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 0)",
          backgroundSize: "18px 18px",
          backgroundPosition: `${(frame * 7) % 18}px ${(frame * 11) % 18}px`,
        }}
      />
    </div>
  );
};
