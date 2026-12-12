import React from "react";
import { Loop, OffthreadVideo } from "remotion";
import type { AnimalMemeAsset } from "../assets/dogMemes";

interface MemeActorProps {
  asset: AnimalMemeAsset;
  x: number;
  y: number;
  height: number;
  flipX?: boolean;
  rotation?: number;
  scaleX?: number;
  scaleY?: number;
  opacity?: number;
  playbackRate?: number;
  trimBefore?: number;
  /** Subtle warm cinematic name label beneath actor */
  captionLabel?: string;
  zIndex?: number;
  showShadow?: boolean;
  filter?: string;
}

export const MemeActor: React.FC<MemeActorProps> = ({
  asset,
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
  captionLabel,
  zIndex = 20,
  showShadow = true,
  filter,
}) => {
  const aspect = asset.width / asset.height;
  const width = Math.round(height * aspect);
  const loopFrames = Math.max(
    15,
    Math.floor((asset.durationInSeconds * 30) / playbackRate) - 4,
  );

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        transform: `translate(-50%, -100%) rotate(${rotation}deg) scale(${scaleX}, ${scaleY})`,
        transformOrigin: "50% 96%",
        opacity,
        zIndex,
        pointerEvents: "none",
      }}
    >
      {showShadow ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: -10,
            width: Math.min(width * 0.82, 340),
            height: 36,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 72%)",
          }}
        />
      ) : null}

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

      {captionLabel ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: -48,
            transform: "translateX(-50%)",
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: 32,
            color: "rgba(250, 243, 230, 0.88)",
            letterSpacing: "0.03em",
            whiteSpace: "nowrap",
            textShadow: "0 2px 12px rgba(0, 0, 0, 0.85)",
          }}
        >
          {captionLabel}
        </div>
      ) : null}
    </div>
  );
};
