import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface QuestionMarksProps {
  x: number;
  y: number;
}

export const FloatingQuestionMarks: React.FC<QuestionMarksProps> = ({
  x,
  y,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const marks = [
    { delay: 6, dx: -105, dy: -20, rot: -16, size: 80, color: "#ff3b30" },
    { delay: 22, dx: 95, dy: -58, rot: 14, size: 90, color: "#ffcc00" },
    { delay: 42, dx: -30, dy: -100, rot: -8, size: 74, color: "#ff3b30" },
  ];

  // Panic cartoon sweat drops flicking outward
  const sweats = [
    { delay: 14, dir: -1, yOff: 30 },
    { delay: 36, dir: 1, yOff: 15 },
    { delay: 56, dir: -1, yOff: 45 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 40,
        pointerEvents: "none",
      }}
    >
      {marks.map((m, idx) => {
        const local = frame - m.delay;
        if (local < 0) return null;
        const pop = spring({
          frame: local,
          fps,
          config: { damping: 9, stiffness: 220 },
        });
        const floatY = Math.sin(local * 0.22) * 12 - local * 0.65;
        const fade = interpolate(local, [0, 6, 36, 48], [0, 1, 1, 0], {
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: m.dx,
              top: m.dy + floatY,
              fontFamily: '"Inter", "Segoe UI", sans-serif',
              fontWeight: 900,
              fontSize: m.size,
              color: m.color,
              WebkitTextStroke: "4px #111111",
              paintOrder: "stroke fill",
              transform: `translate(-50%, -50%) scale(${pop}) rotate(${m.rot}deg)`,
              opacity: fade,
              textShadow: "0 6px 14px rgba(0,0,0,0.35)",
            }}
          >
            ?
          </div>
        );
      })}

      {sweats.map((s, idx) => {
        const local = frame - s.delay;
        if (local < 0 || local > 18) return null;
        const t = local / 18;
        const sx = s.dir * (110 + t * 95);
        const sy = s.yOff - Math.sin(t * Math.PI) * 55 + t * 45;
        const op = interpolate(local, [0, 3, 13, 18], [0, 1, 1, 0], {
          extrapolateRight: "clamp",
        });
        return (
          <svg
            key={`sweat-${idx}`}
            viewBox="0 0 30 42"
            width={28}
            height={38}
            style={{
              position: "absolute",
              left: sx,
              top: sy,
              transform: `translate(-50%, -50%) rotate(${s.dir * (25 + t * 35)}deg)`,
              opacity: op,
            }}
          >
            <path
              d="M15 2 C15 2 27 18 27 27 C27 34 21.6 40 15 40 C8.4 40 3 34 3 27 C3 18 15 2 15 2 Z"
              fill="#6ecbff"
              stroke="#111111"
              strokeWidth="3"
            />
            <ellipse cx="11" cy="24" rx="2.5" ry="5" fill="#ffffff" />
          </svg>
        );
      })}
    </div>
  );
};

interface PacingDustProps {
  x: number;
  y: number;
}

export const PacingDustPuffs: React.FC<PacingDustProps> = ({ x, y }) => {
  const frame = useCurrentFrame();
  // Trigger small cartoon dust puffs periodically on pace turns
  const puffs = [10, 28, 46, 62];
  return (
    <>
      {puffs.map((start, idx) => {
        const local = frame - start;
        if (local < 0 || local > 16) return null;
        const dir = idx % 2 === 0 ? -1 : 1;
        const px = x + dir * (65 + local * 5.5);
        const py = y - 16 - local * 2.2;
        const sc = interpolate(local, [0, 6, 16], [0.4, 1.15, 1.5], {
          extrapolateRight: "clamp",
        });
        const op = interpolate(local, [0, 4, 16], [0, 0.72, 0], {
          extrapolateRight: "clamp",
        });
        return (
          <svg
            key={start}
            viewBox="0 0 100 60"
            width={95}
            height={58}
            style={{
              position: "absolute",
              left: px,
              top: py,
              transform: `translate(-50%, -50%) scale(${sc})`,
              opacity: op,
              zIndex: 19,
              pointerEvents: "none",
            }}
          >
            <circle cx="32" cy="36" r="18" fill="#f5efe4" />
            <circle cx="52" cy="28" r="22" fill="#fbf7f0" />
            <circle cx="72" cy="38" r="15" fill="#efe6d8" />
          </svg>
        );
      })}
    </>
  );
};

interface TearPuddleProps {
  x: number;
  y: number;
}

export const TearPuddle: React.FC<TearPuddleProps> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [0, 45], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const ripple1 = (frame % 24) / 24;
  const ripple2 = ((frame + 12) % 24) / 24;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 340,
        height: 82,
        transform: `translate(-50%, -50%) scale(${grow})`,
        zIndex: 18,
        pointerEvents: "none",
      }}
    >
      <svg viewBox="0 0 340 82" width="340" height="82">
        <ellipse
          cx="170"
          cy="44"
          rx="156"
          ry="31"
          fill="rgba(85, 195, 255, 0.48)"
          stroke="rgba(220, 246, 255, 0.72)"
          strokeWidth="3"
        />
        <ellipse
          cx="118"
          cy="44"
          rx={18 + ripple1 * 48}
          ry={5 + ripple1 * 12}
          fill="none"
          stroke={`rgba(255, 255, 255, ${(1 - ripple1) * 0.85})`}
          strokeWidth="3"
        />
        <ellipse
          cx="222"
          cy="44"
          rx={18 + ripple2 * 48}
          ry={5 + ripple2 * 12}
          fill="none"
          stroke={`rgba(255, 255, 255, ${(1 - ripple2) * 0.85})`}
          strokeWidth="3"
        />
      </svg>
    </div>
  );
};

interface DramaticVignetteProps {
  intensity: number;
}

export const DramaticVignette: React.FC<DramaticVignetteProps> = ({
  intensity,
}) => {
  if (intensity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse at 55% 58%, rgba(0,0,0,0) 36%, rgba(10,6,18,${intensity * 0.68}) 100%)`,
        zIndex: 35,
        pointerEvents: "none",
      }}
    />
  );
};

interface MomVisionReticleProps {
  targetX: number;
  targetY: number;
  eyeX: number;
  eyeY: number;
}

export const MomVisionReticle: React.FC<MomVisionReticleProps> = ({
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
    config: { damping: 11, stiffness: 240 },
  });
  const reticleScale = interpolate(lockSpring, [0, 1], [2.4, 1]);
  const alertPop = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 280 },
  });
  const lineProgress = interpolate(frame, [0, 9], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const spin = frame * 3.5;
  const blink = Math.floor(frame / 5) % 2 === 0 ? 1 : 0.45;

  const curLineX = interpolate(lineProgress, [0, 1], [eyeX, targetX]);
  const curLineY = interpolate(lineProgress, [0, 1], [eyeY, targetY]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 42,
        pointerEvents: "none",
      }}
    >
      {/* Red tactical sightline from Mom's wide eyes straight to the charger */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <line
          x1={eyeX}
          y1={eyeY}
          x2={curLineX}
          y2={curLineY}
          stroke="#ff2d20"
          strokeWidth="6"
          strokeDasharray="16 12"
          strokeLinecap="round"
          opacity={0.9}
        />
        <circle cx={eyeX} cy={eyeY} r="9" fill="#ff2d20" />
      </svg>

      {/* Spinning target-lock reticle snapping around the desk charger */}
      <div
        style={{
          position: "absolute",
          left: targetX,
          top: targetY,
          width: 210,
          height: 210,
          transform: `translate(-50%, -50%) scale(${reticleScale})`,
        }}
      >
        <svg
          viewBox="0 0 200 200"
          width="210"
          height="210"
          style={{ transform: `rotate(${spin}deg)` }}
        >
          <circle
            cx="100"
            cy="100"
            r="84"
            fill="rgba(255, 45, 32, 0.12)"
            stroke="#ff2d20"
            strokeWidth="6"
            strokeDasharray="34 18"
          />
          <circle
            cx="100"
            cy="100"
            r="60"
            fill="none"
            stroke="#ff2d20"
            strokeWidth="3"
            opacity="0.7"
          />
        </svg>
        {/* Crosshair ticks */}
        <svg
          viewBox="0 0 200 200"
          width="210"
          height="210"
          style={{ position: "absolute", inset: 0 }}
        >
          <line
            x1="100"
            y1="4"
            x2="100"
            y2="34"
            stroke="#ff2d20"
            strokeWidth="6"
          />
          <line
            x1="100"
            y1="166"
            x2="100"
            y2="196"
            stroke="#ff2d20"
            strokeWidth="6"
          />
          <line
            x1="4"
            y1="100"
            x2="34"
            y2="100"
            stroke="#ff2d20"
            strokeWidth="6"
          />
          <line
            x1="166"
            y1="100"
            x2="196"
            y2="100"
            stroke="#ff2d20"
            strokeWidth="6"
          />
        </svg>

        {/* Crisp tactical badge */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: -36,
            transform: "translateX(-50%)",
            backgroundColor: "#ff2d20",
            color: "#ffffff",
            fontFamily: '"Consolas", "Courier New", monospace',
            fontWeight: 900,
            fontSize: 22,
            letterSpacing: "0.08em",
            padding: "4px 12px",
            borderRadius: 6,
            whiteSpace: "nowrap",
            opacity: blink,
            boxShadow: "0 4px 12px rgba(255,45,32,0.5)",
          }}
        >
          MOM VISION: FOUND
        </div>
      </div>

      {/* Iconic red "!" Metal Gear alert pop above Mom's head */}
      <div
        style={{
          position: "absolute",
          left: eyeX + 35,
          top: eyeY - 220,
          fontFamily: '"Inter", "Segoe UI", sans-serif',
          fontWeight: 900,
          fontSize: 135,
          color: "#ff2d20",
          WebkitTextStroke: "7px #ffffff",
          paintOrder: "stroke fill",
          transform: `translate(-50%, -50%) scale(${alertPop})`,
          textShadow: "0 10px 24px rgba(0,0,0,0.45)",
        }}
      >
        !
      </div>
    </div>
  );
};

interface SlapBurstProps {
  x: number;
  y: number;
  heavy?: boolean;
  word?: string;
}

export const SlapImpactBurst: React.FC<SlapBurstProps> = ({
  x,
  y,
  heavy = false,
  word,
}) => {
  const frame = useCurrentFrame();
  const dur = heavy ? 11 : 7;
  const scale = interpolate(frame, [0, 2, dur], [0.4, heavy ? 1.65 : 1.3, 1.85], {
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [0, 2, dur], [1, 1, 0], {
    extrapolateRight: "clamp",
  });

  // Expanding shockwave ring
  const ringScale = interpolate(frame, [0, dur], [0.3, heavy ? 3.2 : 2.1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const ringOp = interpolate(frame, [0, 2, dur], [0.95, 0.85, 0], {
    extrapolateRight: "clamp",
  });

  // Ballistic flying comic stars on heavy knockback
  const stars = [
    { angle: -155, speed: 34, size: 54, color: "#ffe600" },
    { angle: -120, speed: 28, size: 42, color: "#ffffff" },
    { angle: -185, speed: 38, size: 48, color: "#ff9f1c" },
    { angle: 145, speed: 30, size: 40, color: "#ffe600" },
    { angle: -85, speed: 24, size: 36, color: "#ff3b30" },
  ];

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
      {/* Expanding comic shockwave ring */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 220,
          height: 220,
          borderRadius: "50%",
          border: `${heavy ? 14 : 9}px solid ${heavy ? "#ffffff" : "#ffe600"}`,
          boxShadow: heavy ? "0 0 24px #ff2d20" : undefined,
          transform: `translate(-50%, -50%) scale(${ringScale})`,
          opacity: ringOp,
        }}
      />

      {/* Starburst flash */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 260,
          height: 260,
          transform: `translate(-50%, -50%) scale(${scale}) rotate(${frame * 7}deg)`,
          opacity,
        }}
      >
        <svg viewBox="0 0 200 200" width="260" height="260">
          <polygon
            points="100,8 122,60 178,34 146,84 196,104 144,124 174,174 120,146 100,194 78,144 26,174 56,122 6,100 58,80 28,28 80,58"
            fill="#ffe600"
            stroke="#ff2d20"
            strokeWidth="10"
            strokeLinejoin="round"
          />
          <polygon
            points="100,38 114,74 152,58 130,90 164,102 128,114 148,148 112,130 100,162 86,128 52,148 70,114 38,100 72,88 54,54 88,72"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Punchy comic word pop */}
      {word ? (
        <div
          style={{
            position: "absolute",
            left: -20,
            top: -120 - frame * 5,
            fontFamily: '"Impact", "Inter", sans-serif',
            fontWeight: 900,
            fontSize: heavy ? 92 : 68,
            fontStyle: "italic",
            color: heavy ? "#ff2d20" : "#ffe600",
            WebkitTextStroke: "5px #111111",
            paintOrder: "stroke fill",
            transform: `translate(-50%, -50%) scale(${interpolate(frame, [0, 2, dur], [0.5, 1.25, 1.05], { extrapolateRight: "clamp" })}) rotate(-12deg)`,
            opacity: interpolate(frame, [0, 1, dur - 2, dur], [0, 1, 1, 0], {
              extrapolateRight: "clamp",
            }),
            textShadow: "0 8px 18px rgba(0,0,0,0.45)",
          }}
        >
          {word}
        </div>
      ) : null}

      {/* Flying ballistic comic stars on knockout slap */}
      {heavy
        ? stars.map((st, idx) => {
            const rad = (st.angle * Math.PI) / 180;
            const sx = Math.cos(rad) * st.speed * frame;
            const sy = Math.sin(rad) * st.speed * frame + frame * frame * 1.4;
            const op = interpolate(frame, [0, 2, dur], [0, 1, 0], {
              extrapolateRight: "clamp",
            });
            return (
              <svg
                key={idx}
                viewBox="0 0 40 40"
                width={st.size}
                height={st.size}
                style={{
                  position: "absolute",
                  left: sx,
                  top: sy,
                  transform: `translate(-50%, -50%) rotate(${frame * 26}deg)`,
                  opacity: op,
                }}
              >
                <polygon
                  points="20,2 25,14 38,15 28,23 31,36 20,29 9,36 12,23 2,15 15,14"
                  fill={st.color}
                  stroke="#111111"
                  strokeWidth="2.5"
                />
              </svg>
            );
          })
        : null}
    </div>
  );
};

export const AnimeImpactOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  // 2-frame crisp anime impact flash right on contact (f0–f1)
  const flashOpacity = interpolate(frame, [0, 1, 3], [0.82, 0.55, 0], {
    extrapolateRight: "clamp",
  });
  // Manga radial speed lines around frame edges (f0–f9)
  const linesOpacity = interpolate(frame, [0, 2, 7, 10], [0.95, 0.85, 0.65, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 48,
        pointerEvents: "none",
      }}
    >
      {/* Radial manga speed lines */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, opacity: linesOpacity }}
      >
        {Array.from({ length: 28 }).map((_, i) => {
          const deg = (i * 360) / 28 + (frame % 2) * 4;
          const rad = (deg * Math.PI) / 180;
          const cx = 360;
          const cy = 1280;
          const rInner = 340 + (i % 3) * 60;
          const rOuter = 1600;
          const spread = 0.022 + (i % 2) * 0.014;
          const x1 = cx + Math.cos(rad) * rInner;
          const y1 = cy + Math.sin(rad) * rInner;
          const x2 = cx + Math.cos(rad - spread) * rOuter;
          const y2 = cy + Math.sin(rad - spread) * rOuter;
          const x3 = cx + Math.cos(rad + spread) * rOuter;
          const y3 = cy + Math.sin(rad + spread) * rOuter;
          return (
            <polygon
              key={i}
              points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`}
              fill={i % 3 === 0 ? "#ffffff" : "#111111"}
              opacity={i % 3 === 0 ? 0.85 : 0.72}
            />
          );
        })}
      </svg>

      {/* Brief punchy white/warm impact flash */}
      {flashOpacity > 0 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#fff8e7",
            opacity: flashOpacity,
            mixBlendMode: "screen",
          }}
        />
      ) : null}
    </div>
  );
};

interface GoldenAuraProps {
  x: number;
  y: number;
  size?: number;
}

export const GoldenRevealAura: React.FC<GoldenAuraProps> = ({
  x,
  y,
  size = 440,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 140 },
  });
  const spin = frame * 1.4;

  // Expanding golden shockwave ring on reveal (f0–f18)
  const ringScale = interpolate(frame, [0, 18], [0.25, 2.3], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ringOpacity = interpolate(frame, [0, 4, 18], [0, 0.9, 0], {
    extrapolateRight: "clamp",
  });

  // Top-down heavenly spotlight cone illuminating Mom & charger
  const beamOpacity = interpolate(frame, [0, 12], [0, 0.42], {
    extrapolateRight: "clamp",
  });

  const sparkles = [
    { angle: 15, dist: 0.44, size: 42, phase: 0 },
    { angle: 110, dist: 0.48, size: 34, phase: 1.4 },
    { angle: 205, dist: 0.45, size: 46, phase: 2.7 },
    { angle: 300, dist: 0.43, size: 32, phase: 4.1 },
  ];

  // Rising golden bokeh motes
  const motes = [
    { dx: -130, speed: 2.2, phase: 0, r: 9 },
    { dx: -65, speed: 1.7, phase: 22, r: 6 },
    { dx: 40, speed: 2.5, phase: 10, r: 10 },
    { dx: 120, speed: 1.9, phase: 34, r: 7 },
    { dx: -15, speed: 2.1, phase: 45, r: 8 },
  ];

  return (
    <>
      {/* Heavenly volumetric spotlight cone from ceiling */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 16,
          opacity: beamOpacity,
          pointerEvents: "none",
        }}
      >
        <defs>
          <linearGradient id="angelBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff7bd" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#ffe169" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffe169" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          points={`${x - 130},0 ${x + 130},0 ${x + 360},1660 ${x - 360},1660`}
          fill="url(#angelBeam)"
        />
      </svg>

      {/* Radiant halo & shockwave centered on charger */}
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: size,
          height: size,
          transform: `translate(-50%, -50%) scale(${pop})`,
          zIndex: 24,
          pointerEvents: "none",
        }}
      >
        {/* Expanding golden shockwave ring */}
        {ringOpacity > 0 ? (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 220,
              height: 220,
              borderRadius: "50%",
              border: "10px solid #fff3a1",
              boxShadow: "0 0 28px #ffb703",
              transform: `translate(-50%, -50%) scale(${ringScale})`,
              opacity: ringOpacity,
            }}
          />
        ) : null}

        {/* Soft warm radial glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,235,120,0.9) 0%, rgba(255,200,50,0.42) 42%, rgba(255,200,50,0) 72%)",
          }}
        />

        {/* Rotating conic light rays */}
        <svg
          viewBox="0 0 200 200"
          width={size}
          height={size}
          style={{
            position: "absolute",
            inset: 0,
            transform: `rotate(${spin}deg)`,
            opacity: 0.7,
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <polygon
              key={i}
              points="100,100 92,4 108,4"
              fill="#fff4a3"
              transform={`rotate(${i * 30} 100 100)`}
            />
          ))}
        </svg>

        {/* Twinkling 4-point stars */}
        {sparkles.map((s, idx) => {
          const rad = ((s.angle + spin * 0.5) * Math.PI) / 180;
          const sx = size / 2 + Math.cos(rad) * (size * s.dist);
          const sy = size / 2 + Math.sin(rad) * (size * s.dist);
          const twinkle = 0.65 + 0.35 * Math.sin(frame * 0.3 + s.phase);
          return (
            <svg
              key={idx}
              viewBox="0 0 40 40"
              width={s.size}
              height={s.size}
              style={{
                position: "absolute",
                left: sx,
                top: sy,
                transform: `translate(-50%, -50%) scale(${twinkle})`,
              }}
            >
              <path
                d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z"
                fill="#fffdf0"
                stroke="#ffb703"
                strokeWidth="1.5"
              />
            </svg>
          );
        })}

        {/* Floating golden bokeh particles */}
        {motes.map((m, idx) => {
          const cycle = (frame + m.phase) % 70;
          const my = size * 0.85 - cycle * m.speed * 2.1;
          const mx = size / 2 + m.dx + Math.sin(cycle * 0.14) * 16;
          const op = interpolate(cycle, [0, 12, 54, 70], [0, 0.85, 0.7, 0], {
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={`mote-${idx}`}
              style={{
                position: "absolute",
                left: mx,
                top: my,
                width: m.r * 2,
                height: m.r * 2,
                borderRadius: "50%",
                backgroundColor: "#fff8c4",
                boxShadow: "0 0 12px #ffb703",
                opacity: op,
              }}
            />
          );
        })}
      </div>
    </>
  );
};

interface FlexConfettiProps {
  x: number;
  y: number;
}

export const FlexConfettiBurst: React.FC<FlexConfettiProps> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const pieces = [
    { vx: -12, vy: -22, color: "#ffd166", rot: 14, w: 18, h: 10 },
    { vx: -7, vy: -27, color: "#ff5c8a", rot: -18, w: 14, h: 14 },
    { vx: -2, vy: -30, color: "#72efdd", rot: 22, w: 20, h: 9 },
    { vx: 5, vy: -28, color: "#ffffff", rot: -15, w: 15, h: 11 },
    { vx: 11, vy: -24, color: "#ffd166", rot: 19, w: 18, h: 10 },
    { vx: 15, vy: -18, color: "#c77dff", rot: -24, w: 14, h: 14 },
    { vx: -15, vy: -17, color: "#72efdd", rot: 16, w: 16, h: 9 },
    { vx: 9, vy: -21, color: "#ff5c8a", rot: -12, w: 16, h: 10 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 44,
        pointerEvents: "none",
      }}
    >
      {pieces.map((p, idx) => {
        const px = p.vx * frame * 0.95;
        const py = p.vy * frame + 0.65 * frame * frame;
        const op = interpolate(frame, [0, 3, 28, 42], [0, 1, 0.9, 0], {
          extrapolateRight: "clamp",
        });
        if (op <= 0) return null;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: p.w,
              height: p.h,
              borderRadius: 3,
              backgroundColor: p.color,
              border: "1.5px solid rgba(0,0,0,0.22)",
              transform: `translate(-50%, -50%) rotate(${frame * p.rot}deg)`,
              opacity: op,
            }}
          />
        );
      })}
    </div>
  );
};
