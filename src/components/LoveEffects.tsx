import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface ChatBubbleProps {
  text: string;
  x: number;
  y: number;
  tailSide?: "left" | "right";
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
  fontSize?: number;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  text,
  x,
  y,
  tailSide = "left",
  bgColor = "#ffffff",
  textColor = "#111111",
  borderColor = "#111111",
  fontSize = 36,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 260 },
  });
  const floatY = Math.sin(frame * 0.14) * 5;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + floatY,
        transform: `translate(-50%, -100%) scale(${pop})`,
        transformOrigin: tailSide === "left" ? "25% 100%" : "75% 100%",
        zIndex: 43,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          backgroundColor: bgColor,
          color: textColor,
          border: `4px solid ${borderColor}`,
          borderRadius: 28,
          padding: "14px 26px",
          fontFamily:
            '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
          fontWeight: 900,
          fontSize,
          lineHeight: 1.18,
          whiteSpace: "nowrap",
          boxShadow: "0 10px 26px rgba(0,0,0,0.28)",
        }}
      >
        {text}
        {/* Speech tail */}
        <div
          style={{
            position: "absolute",
            bottom: -16,
            left: tailSide === "left" ? 42 : undefined,
            right: tailSide === "right" ? 42 : undefined,
            width: 24,
            height: 24,
            backgroundColor: bgColor,
            borderRight: `4px solid ${borderColor}`,
            borderBottom: `4px solid ${borderColor}`,
            transform: "rotate(45deg)",
          }}
        />
      </div>
    </div>
  );
};

interface FloatingHeartsProps {
  x: number;
  y: number;
  intense?: boolean;
}

export const FloatingHearts: React.FC<FloatingHeartsProps> = ({
  x,
  y,
  intense = false,
}) => {
  const frame = useCurrentFrame();
  const hearts = intense
    ? [
        { dx: -160, phase: 0, speed: 5.5, size: 52, color: "#ff4d8d" },
        { dx: -95, phase: 8, speed: 6.2, size: 64, color: "#ff1e6b" },
        { dx: -25, phase: 16, speed: 5.0, size: 46, color: "#ff85b3" },
        { dx: 45, phase: 4, speed: 6.5, size: 60, color: "#ff4d8d" },
        { dx: 115, phase: 12, speed: 5.8, size: 54, color: "#ff1e6b" },
        { dx: 175, phase: 20, speed: 5.2, size: 44, color: "#ffb3cc" },
        { dx: -130, phase: 26, speed: 6.0, size: 48, color: "#ff6699" },
        { dx: 80, phase: 30, speed: 5.6, size: 56, color: "#ff3377" },
      ]
    : [
        { dx: -95, phase: 0, speed: 2.6, size: 42, color: "#ff5c93" },
        { dx: 15, phase: 18, speed: 2.9, size: 48, color: "#ff2e74" },
        { dx: 100, phase: 34, speed: 2.4, size: 38, color: "#ff85b3" },
        { dx: -40, phase: 48, speed: 2.8, size: 44, color: "#ff5c93" },
      ];

  const cycleLen = intense ? 48 : 72;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 34,
        pointerEvents: "none",
      }}
    >
      {hearts.map((h, idx) => {
        const t = (frame + h.phase) % cycleLen;
        const hx = h.dx + Math.sin(t * 0.16 + idx) * (intense ? 26 : 16);
        const hy = -t * h.speed;
        const op = interpolate(t, [0, 6, cycleLen - 12, cycleLen], [0, 1, 0.9, 0], {
          extrapolateRight: "clamp",
        });
        const sc = interpolate(t, [0, 8, cycleLen], [0.4, 1.1, 0.85], {
          extrapolateRight: "clamp",
        });
        return (
          <svg
            key={idx}
            viewBox="0 0 36 34"
            width={h.size}
            height={h.size}
            style={{
              position: "absolute",
              left: hx,
              top: hy,
              transform: `translate(-50%, -50%) scale(${sc}) rotate(${Math.sin(t * 0.2) * 14}deg)`,
              opacity: op,
              filter: "drop-shadow(0 4px 8px rgba(255,30,107,0.35))",
            }}
          >
            <path
              d="M18 31 C18 31 3 21.5 3 11.2 C3 6.2 6.8 2.5 11.5 2.5 C14.5 2.5 16.9 4.1 18 6.4 C19.1 4.1 21.5 2.5 24.5 2.5 C29.2 2.5 33 6.2 33 11.2 C33 21.5 18 31 18 31 Z"
              fill={h.color}
              stroke="#ffffff"
              strokeWidth="2.2"
            />
          </svg>
        );
      })}
    </div>
  );
};

interface HeartbeatHudProps {
  x: number;
  y: number;
  bpm: number;
  accent?: string;
}

export const HeartbeatHud: React.FC<HeartbeatHudProps> = ({
  x,
  y,
  bpm,
  accent = "#ff2d55",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220 },
  });
  const beatSpeed = bpm > 500 ? 0.65 : 0.38;
  const pulse = 1 + Math.max(0, Math.sin(frame * beatSpeed)) * 0.16;
  const waveShift = (frame * (bpm > 500 ? 12 : 7)) % 120;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${pop})`,
        backgroundColor: "rgba(16, 12, 24, 0.86)",
        border: `3px solid ${accent}`,
        borderRadius: 16,
        padding: "10px 18px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        boxShadow: `0 0 22px ${accent}66`,
        zIndex: 43,
        pointerEvents: "none",
      }}
    >
      <svg
        viewBox="0 0 36 34"
        width={34}
        height={32}
        style={{ transform: `scale(${pulse})` }}
      >
        <path
          d="M18 31 C18 31 3 21.5 3 11.2 C3 6.2 6.8 2.5 11.5 2.5 C14.5 2.5 16.9 4.1 18 6.4 C19.1 4.1 21.5 2.5 24.5 2.5 C29.2 2.5 33 6.2 33 11.2 C33 21.5 18 31 18 31 Z"
          fill={accent}
        />
      </svg>
      <svg viewBox="0 0 120 36" width={110} height={34}>
        <polyline
          points="0,18 22,18 30,6 38,30 46,12 54,18 82,18 90,4 98,32 106,12 114,18 142,18 150,6 158,30 166,18 240,18"
          fill="none"
          stroke={accent}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={`translate(${-waveShift * 0.5}, 0)`}
        />
      </svg>
      <div
        style={{
          fontFamily: '"Consolas", "Courier New", monospace',
          fontWeight: 900,
          fontSize: 28,
          color: "#ffffff",
          letterSpacing: "0.04em",
        }}
      >
        {bpm} <span style={{ color: accent, fontSize: 20 }}>BPM</span>
      </div>
    </div>
  );
};

interface ShatteringHeartProps {
  x: number;
  y: number;
}

export const ShatteringHeartImpact: React.FC<ShatteringHeartProps> = ({
  x,
  y,
}) => {
  const frame = useCurrentFrame();

  // Expanding crimson shockwave ring
  const ringScale = interpolate(frame, [0, 14], [0.25, 3.6], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const ringOp = interpolate(frame, [0, 3, 14], [0.95, 0.85, 0], {
    extrapolateRight: "clamp",
  });

  // Left & right halves of the broken heart splitting apart violently
  const split = interpolate(frame, [0, 3, 24], [0, 26, 210], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const dropY = interpolate(frame, [0, 24], [0, 140], {
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });
  const heartOp = interpolate(frame, [0, 18, 28], [1, 0.9, 0], {
    extrapolateRight: "clamp",
  });

  // 6 flying glass/heart shards
  const shards = [
    { vx: -22, vy: -20, rot: -24, size: 32 },
    { vx: 24, vy: -22, rot: 28, size: 30 },
    { vx: -30, vy: -4, rot: -32, size: 26 },
    { vx: 28, vy: -6, rot: 22, size: 28 },
    { vx: -14, vy: -28, rot: -18, size: 24 },
    { vx: 16, vy: -26, rot: 20, size: 24 },
  ];

  // RPG -9999 HP critical pop
  const dmgY = interpolate(frame, [0, 26], [0, -145], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const dmgOp = interpolate(frame, [0, 2, 22, 32], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });
  const dmgScale = interpolate(frame, [0, 3, 8], [0.4, 1.32, 1.0], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 46,
        pointerEvents: "none",
      }}
    >
      {/* Expanding shockwave ring */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 240,
          height: 240,
          borderRadius: "50%",
          border: "14px solid #ff2d55",
          boxShadow: "0 0 32px #ff2d55",
          transform: `translate(-50%, -50%) scale(${ringScale})`,
          opacity: ringOp,
        }}
      />

      {/* Broken Heart Left Half */}
      <svg
        viewBox="0 0 120 120"
        width={190}
        height={190}
        style={{
          position: "absolute",
          left: -split,
          top: dropY,
          transform: `translate(-50%, -50%) rotate(${-split * 0.25}deg)`,
          opacity: heartOp,
          filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.4))",
        }}
      >
        <path
          d="M60 105 C60 105 10 74 10 40 C10 22 23 10 39 10 C49 10 56 15 60 22 L52 44 L64 60 L50 80 L60 105 Z"
          fill="#ff2d55"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </svg>

      {/* Broken Heart Right Half */}
      <svg
        viewBox="0 0 120 120"
        width={190}
        height={190}
        style={{
          position: "absolute",
          left: split,
          top: dropY,
          transform: `translate(-50%, -50%) rotate(${split * 0.25}deg)`,
          opacity: heartOp,
          filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.4))",
        }}
      >
        <path
          d="M60 105 L50 80 L64 60 L52 44 L60 22 C64 15 71 10 81 10 C97 10 110 22 110 40 C110 74 60 105 60 105 Z"
          fill="#ff2d55"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </svg>

      {/* Flying crystal shards */}
      {shards.map((s, idx) => {
        const sx = s.vx * frame;
        const sy = s.vy * frame + 1.3 * frame * frame;
        const op = interpolate(frame, [0, 3, 22], [0, 1, 0], {
          extrapolateRight: "clamp",
        });
        return (
          <svg
            key={idx}
            viewBox="0 0 30 30"
            width={s.size}
            height={s.size}
            style={{
              position: "absolute",
              left: sx,
              top: sy,
              transform: `translate(-50%, -50%) rotate(${frame * s.rot}deg)`,
              opacity: op,
            }}
          >
            <polygon
              points="15,2 28,16 12,28 3,14"
              fill={idx % 2 === 0 ? "#ff4d8d" : "#ffd6e7"}
              stroke="#ffffff"
              strokeWidth="2.5"
            />
          </svg>
        );
      })}

      {/* RPG -9999 HP & FRIENDZONED critical pop */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: -95 + dmgY,
          transform: `translate(-50%, -50%) scale(${dmgScale}) rotate(-6deg)`,
          opacity: dmgOp,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            fontFamily: '"Impact", "Inter", sans-serif',
            fontWeight: 900,
            fontSize: 96,
            fontStyle: "italic",
            color: "#ff2d20",
            WebkitTextStroke: "6px #ffffff",
            paintOrder: "stroke fill",
            textShadow: "0 10px 24px rgba(0,0,0,0.55)",
            lineHeight: 0.95,
          }}
        >
          -9999 HP
        </div>
        <div
          style={{
            marginTop: 4,
            fontFamily: '"Impact", "Inter", sans-serif',
            fontWeight: 900,
            fontSize: 48,
            color: "#ffe600",
            WebkitTextStroke: "4px #111111",
            paintOrder: "stroke fill",
            letterSpacing: "0.05em",
          }}
        >
          EMOTIONAL DAMAGE!
        </div>
      </div>
    </div>
  );
};

interface SoulProps {
  x: number;
  y: number;
}

export const SoulLeavingBody: React.FC<SoulProps> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const rise = frame * 8.5;
  const sway = Math.sin(frame * 0.25) * 18;
  const op = interpolate(frame, [0, 5, 18, 24], [0, 0.82, 0.72, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x + sway,
        top: y - rise,
        transform: "translate(-50%, -50%)",
        opacity: op,
        zIndex: 47,
        pointerEvents: "none",
        filter: "drop-shadow(0 0 18px rgba(190, 235, 255, 0.95))",
      }}
    >
      <svg viewBox="0 0 140 175" width={145} height={180}>
        {/* Angel Halo */}
        <ellipse
          cx="70"
          cy="18"
          rx="32"
          ry="8"
          fill="none"
          stroke="#fff3a1"
          strokeWidth="5"
        />
        {/* Cute Cat Ghost Silhouette */}
        <path
          d="M36 66 L32 34 L54 50 C60 48 80 48 86 50 L108 34 L104 66 C112 78 112 96 108 118 C104 140 94 156 86 146 C78 136 74 162 66 152 C58 142 52 160 44 148 C34 132 28 92 36 66 Z"
          fill="rgba(225, 246, 255, 0.85)"
          stroke="#ffffff"
          strokeWidth="4"
        />
        {/* Derpy X_X Ghost Eyes */}
        <path
          d="M48 76 L58 86 M58 76 L48 86 M82 76 L92 86 M92 76 L82 86"
          stroke="#4a6fa5"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <ellipse cx="70" cy="98" rx="6" ry="8" fill="#4a6fa5" />
      </svg>
    </div>
  );
};

export const SadRainOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const drops = Array.from({ length: 34 }).map((_, i) => {
    const seedX = (i * 97) % 1160;
    const speed = 34 + (i % 5) * 9;
    const y = ((frame * speed + i * 190) % 2100) - 120;
    const len = 55 + (i % 4) * 18;
    return { x: seedX, y, len, op: 0.24 + (i % 3) * 0.14 };
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 36,
        pointerEvents: "none",
      }}
    >
      {/* Cool moody blue-rain wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(25, 55, 115, 0.28)",
          mixBlendMode: "multiply",
        }}
      />
      {/* Diagonal rain streaks */}
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        {drops.map((d, idx) => (
          <line
            key={idx}
            x1={d.x}
            y1={d.y}
            x2={d.x - 14}
            y2={d.y + d.len}
            stroke="rgba(205, 232, 255, 0.85)"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity={d.op}
          />
        ))}
      </svg>
    </div>
  );
};

interface LovestruckReticleProps {
  targetX: number;
  targetY: number;
  eyeX: number;
  eyeY: number;
}

export const LovestruckReticle: React.FC<LovestruckReticleProps> = ({
  targetX,
  targetY,
  eyeX,
  eyeY,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lockSpring = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 260 },
  });
  const scale = interpolate(lockSpring, [0, 1], [2.4, 1]);
  const alertPop = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 280 },
  });
  const lineProg = interpolate(frame, [0, 7], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const curX = interpolate(lineProg, [0, 1], [eyeX, targetX]);
  const curY = interpolate(lineProg, [0, 1], [eyeY, targetY]);
  const spin = frame * 4;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 44,
        pointerEvents: "none",
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <line
          x1={eyeX}
          y1={eyeY}
          x2={curX}
          y2={curY}
          stroke="#ff2e88"
          strokeWidth="6"
          strokeDasharray="14 10"
          strokeLinecap="round"
        />
        <circle cx={eyeX} cy={eyeY} r="9" fill="#ff2e88" />
      </svg>

      {/* Spinning Pink Lovestruck Crosshair */}
      <div
        style={{
          position: "absolute",
          left: targetX,
          top: targetY,
          width: 240,
          height: 240,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        <svg
          viewBox="0 0 200 200"
          width="240"
          height="240"
          style={{ transform: `rotate(${spin}deg)` }}
        >
          <circle
            cx="100"
            cy="100"
            r="84"
            fill="rgba(255, 46, 136, 0.14)"
            stroke="#ff2e88"
            strokeWidth="6"
            strokeDasharray="34 16"
          />
        </svg>
      </div>

      {/* Giant Pink "!" Alert above Me */}
      <div
        style={{
          position: "absolute",
          left: eyeX,
          top: eyeY - 230,
          fontFamily: '"Inter", "Segoe UI", sans-serif',
          fontWeight: 900,
          fontSize: 138,
          color: "#ff2e88",
          WebkitTextStroke: "7px #ffffff",
          paintOrder: "stroke fill",
          transform: `translate(-50%, -50%) scale(${alertPop})`,
          textShadow: "0 10px 24px rgba(255,46,136,0.45)",
        }}
      >
        !
      </div>
    </div>
  );
};
