import React from "react";
import {
  Loop,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CAT_MEMES, type CatMemeId } from "../assets/catMemes";

interface CatActorProps {
  memeId: CatMemeId;
  /** Horizontal center position in canvas pixels */
  x: number;
  /** Bottom anchor position (feet on floor) in canvas pixels */
  y: number;
  /** Desired rendered height in canvas pixels (width scales proportionally) */
  height: number;
  /** Horizontal mirror */
  flipX?: boolean;
  /** Rotation in degrees around bottom-center */
  rotation?: number;
  /** Additional scale multiplier */
  scaleX?: number;
  scaleY?: number;
  opacity?: number;
  playbackRate?: number;
  trimBefore?: number;
  label?: string;
  labelOffsetY?: number;
  zIndex?: number;
  showShadow?: boolean;
  /** Elastic squash-and-stretch entrance pop on cut-in */
  popIn?: boolean;
  /** Optional CSS filter (e.g. hit flash or RGB chromatic drop-shadow) */
  filter?: string;
}

export const CatActor: React.FC<CatActorProps> = ({
  memeId,
  x,
  y,
  height,
  flipX = false,
  rotation = 0,
  scaleX = 1,
  scaleY = 1,
  opacity = 1,
  playbackRate = 1,
  trimBefore = 0,
  label,
  labelOffsetY = 8,
  zIndex = 20,
  showShadow = true,
  popIn = true,
  filter,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const asset = CAT_MEMES[memeId];
  const aspect = asset.width / asset.height;
  const width = Math.round(height * aspect);
  // Leave a 2-frame safety margin before EOF for seamless looping
  const loopFrames = Math.max(
    15,
    Math.floor((asset.durationInSeconds * 30) / playbackRate) - 3,
  );

  // Expressive squash-and-stretch pop on entrance (0..10 frames)
  let popScaleX = 1;
  let popScaleY = 1;
  if (popIn && localFrame < 14) {
    const s = spring({
      frame: localFrame,
      fps,
      config: { damping: 11, stiffness: 280, mass: 0.7 },
    });
    popScaleX = interpolate(s, [0, 0.55, 1], [1.14, 0.96, 1]);
    popScaleY = interpolate(s, [0, 0.55, 1], [0.86, 1.05, 1]);
  }

  const finalScaleX = scaleX * popScaleX;
  const finalScaleY = scaleY * popScaleY;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        transform: `translate(-50%, -100%) rotate(${rotation}deg) scale(${finalScaleX}, ${finalScaleY})`,
        transformOrigin: "50% 96%",
        opacity,
        zIndex,
        pointerEvents: "none",
      }}
    >
      {/* Subtle grounded floor contact shadow */}
      {showShadow ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: -10,
            width: Math.min(width * 0.78, 360),
            height: 36,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0) 72%)",
          }}
        />
      ) : null}

      {/* Transparent VP9 cat meme video */}
      <div
        style={{
          position: "relative",
          width,
          height,
          transform: flipX ? "scaleX(-1)" : undefined,
          filter,
        }}
      >
        <Loop durationInFrames={loopFrames} layout="none">
          <OffthreadVideo
            src={asset.src}
            transparent
            muted
            playbackRate={playbackRate}
            trimBefore={trimBefore}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </Loop>
      </div>

      {/* Classic outlined role label anchored below feet */}
      {label ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: -44 - labelOffsetY,
            transform: "translateX(-50%)",
            fontFamily:
              '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 44,
            color: "#ffffff",
            whiteSpace: "nowrap",
            WebkitTextStroke: "3px #111111",
            paintOrder: "stroke fill",
            textShadow: "0 4px 10px rgba(0,0,0,0.45)",
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};
