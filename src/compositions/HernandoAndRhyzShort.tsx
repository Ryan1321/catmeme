import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CAT_MEMES } from "../assets/catMemes";
import { DOG_MEMES } from "../assets/dogMemes";
import { AUDIO_ASSETS, CLIP_ASSETS, STAGE_ASSETS } from "../assets/media";
import { SadRainOverlay } from "../components/LoveEffects";
import { MemeActor } from "../components/MemeActor";
import { PovHeader } from "../components/PovHeader";
import { FilmFrameOverlay, GoldenDustMotes } from "../components/SoulfulEffects";

/** Crisp outlined dialogue line right above a character (Wh3xr_egmw4 viral style) */
const DialogueLine: React.FC<{
  text: string;
  x: number;
  y: number;
  maxWidth?: number;
}> = ({ text, x, y, maxWidth = 520 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 260 } });
  const op = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        maxWidth,
        transform: `translate(-50%, -100%) scale(${0.92 + 0.08 * pop})`,
        opacity: op,
        textAlign: "center",
        fontFamily: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
        fontWeight: 900,
        fontSize: 40,
        lineHeight: 1.2,
        color: "#ffffff",
        WebkitTextStroke: "3px #111111",
        paintOrder: "stroke fill",
        textShadow: "0 4px 14px rgba(0,0,0,0.65)",
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      {text}
    </div>
  );
};

/** Warm golden-yellow outlined narrator caption (Wh3xr_egmw4 storytelling style) */
const StoryNarration: React.FC<{
  text: string;
  top?: number;
  durationInFrames: number;
}> = ({ text, top = 560, durationInFrames }) => {
  const frame = useCurrentFrame();
  const op = interpolate(
    frame,
    [0, 10, Math.max(12, durationInFrames - 10), durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const dy = interpolate(frame, [0, 12], [12, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 64,
        right: 64,
        textAlign: "center",
        opacity: op,
        transform: `translateY(${dy}px)`,
        fontFamily: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
        fontWeight: 900,
        fontSize: 42,
        lineHeight: 1.26,
        color: "#ffe47a",
        WebkitTextStroke: "3px #111111",
        paintOrder: "stroke fill",
        textShadow: "0 6px 18px rgba(0,0,0,0.7)",
        zIndex: 46,
        pointerEvents: "none",
      }}
    >
      {text}
    </div>
  );
};

/** Classic crisp outlined role label underneath actor feet */
const RoleTag: React.FC<{ text: string; x: number; y: number }> = ({
  text,
  x,
  y,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "translateX(-50%)",
      fontFamily: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
      fontWeight: 900,
      fontSize: 38,
      color: "#ffffff",
      whiteSpace: "nowrap",
      WebkitTextStroke: "3px #111111",
      paintOrder: "stroke fill",
      textShadow: "0 4px 12px rgba(0,0,0,0.65)",
      zIndex: 44,
      pointerEvents: "none",
    }}
  >
    {text}
  </div>
);

/**
 * Episode #4 (v2 — Wh3xr_egmw4 Style): "How baby Rhyz saved Hernando's life"
 * Music: Chasing Cars x Let Down (40.0s exact cut — peak wall-of-guitars drop locked to f789 / 26.30s!)
 * 1080x1920 @ 30fps, 1200 frames (40.0s)
 *
 * Structure:
 * - Part 1 (f000–f789, 0.00s–26.30s): Dog & cat meme reenactment of Hernando & Baby Rhyz's true story
 *     with persistent two-pill POV banner, dialogue quotes, role labels, and emotional buildup
 *     synced right into the hushed Let Down guitar break (f654–f788) & whispered "If I lay...".
 * - EXACT BEAT DROP AT f789 (26.30s — "HEEEERE!!"):
 * - Part 2 (f789–f1200, 26.30s–40.00s): Warm flash cut directly into the REAL-LIFE reference
 *     footage montage of Hernando & Baby Rhyz (baby's hand, Hernando's Sales Rep ID, kissing Rhyz
 *     before work, walking into sunrise, and real Hernando & Rhyz laughing on the swing 8 years later)
 *     paired with their real quote: "Binuhay ko siya. Pero ang totoo, binuhay niya ako."
 */
export const HernandoAndRhyzShort: React.FC = () => {
  const frame = useCurrentFrame();

  // Exact musical drop frame ("If I lay HEEERE!!" — measured peak at f789 / 26.30s)
  const DROP_FRAME = 789;

  // ==================== PART 1 CAMERA & TRANSITIONS ====================
  const isAlley = frame < 375;
  const isHome = frame >= 375 && frame < DROP_FRAME;
  const isRealReveal = frame >= DROP_FRAME;

  // Slow emotional push-in during the hushed guitar buildup right before the drop (f654–f789)
  const buildupZoom =
    frame >= 654 && frame < DROP_FRAME
      ? interpolate(frame, [654, DROP_FRAME], [1.0, 1.11], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.quad),
        })
      : isAlley
        ? interpolate(frame, [0, 375], [1.0, 1.05], {
            extrapolateRight: "clamp",
          })
        : isHome
          ? interpolate(frame, [375, 654], [1.0, 1.04], {
              extrapolateRight: "clamp",
            })
          : 1.0;

  // Warm white flash right on the f789 ("HEEEERE!!") beat drop!
  const dropFlashOp =
    frame >= DROP_FRAME && frame < DROP_FRAME + 12
      ? interpolate(frame, [DROP_FRAME, DROP_FRAME + 2, DROP_FRAME + 12], [0.95, 0.8, 0], {
          extrapolateRight: "clamp",
        })
      : 0;

  // Subtle impact punch-zoom on the real-life reveal frame at f789
  const revealPunchScale =
    frame >= DROP_FRAME
      ? interpolate(frame, [DROP_FRAME, DROP_FRAME + 12, 1200], [1.08, 1.0, 1.05], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 1;

  // Hernando approaches Baby Rhyz in Scene 2 (f175–f255)
  const s2HernandoX = interpolate(frame, [175, 255], [230, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Social Worker slides out right at f575
  const swExitX = interpolate(frame, [560, 588], [820, 1340], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  // Final warm fade to black (f1152–f1200)
  const endFadeBlack = interpolate(frame, [1152, 1198], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stage-matched color grades
  const alleyGrade =
    "brightness(0.84) contrast(1.06) saturate(0.88) sepia(0.12)";
  const phHomeGrade =
    "sepia(0.12) brightness(0.97) contrast(1.03) saturate(1.04)";

  return (
    <AbsoluteFill style={{ backgroundColor: "#070609", overflow: "hidden" }}>
      {/* ==================== PART 1: MEME STORY REENACTMENT (f000–f788) ==================== */}
      {!isRealReveal ? (
        <AbsoluteFill
          style={{
            transform: `scale(${buildupZoom})`,
            transformOrigin: "50% 56%",
          }}
        >
          {/* SCENE 1 & 2: Rainy Manila Alley (f000–f375) */}
          {isAlley ? (
            <AbsoluteFill>
              <Img
                src={STAGE_ASSETS.manilaAlley}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <SadRainOverlay />

              {/* Scene 1a (f000–f090): Angry hot-tempered Hernando */}
              <Sequence durationInFrames={90} layout="none">
                <MemeActor
                  asset={DOG_MEMES.dog_angry}
                  x={520}
                  y={1650}
                  height={445}
                  filter={alleyGrade}
                  zIndex={22}
                />
                <RoleTag text="Hernando:" x={520} y={1662} />
              </Sequence>

              {/* Scene 1b (f090–f165): Tired hardened Hernando */}
              <Sequence from={90} durationInFrames={75} layout="none">
                <MemeActor
                  asset={DOG_MEMES.dog_tired}
                  x={520}
                  y={1650}
                  height={440}
                  filter={alleyGrade}
                  zIndex={22}
                />
                <RoleTag text="Hernando:" x={520} y={1662} />
              </Sequence>

              <Sequence from={10} durationInFrames={150} layout="none">
                <StoryNarration
                  text="In Manila, everyone feared Hernando — hot-tempered, angry, with nothing left to lose."
                  top={520}
                  durationInFrames={150}
                />
              </Sequence>

              {/* Scene 2 (f165–f375): Finding abandoned Baby Rhyz in the rain */}
              <Sequence from={165} durationInFrames={210} layout="none">
                {/* Warm streetlamp pool blooming around them */}
                <div
                  style={{
                    position: "absolute",
                    left: "55%",
                    top: "74%",
                    width: 760,
                    height: 500,
                    transform: "translate(-50%, -50%)",
                    borderRadius: "50%",
                    background:
                      "radial-gradient(ellipse at center, rgba(255,204,112,0.28) 0%, rgba(255,204,112,0) 70%)",
                    zIndex: 18,
                  }}
                />
                <MemeActor
                  asset={DOG_MEMES.dog_crying}
                  x={s2HernandoX}
                  y={1655}
                  height={455}
                  flipX
                  filter={alleyGrade}
                  zIndex={23}
                />
                <RoleTag text="Hernando:" x={s2HernandoX} y={1665} />

                <MemeActor
                  asset={DOG_MEMES.dog_little_sad}
                  x={785}
                  y={1655}
                  height={325}
                  filter={alleyGrade}
                  zIndex={24}
                />
                <RoleTag text="Baby Rhyz:" x={785} y={1665} />
              </Sequence>

              <Sequence from={175} durationInFrames={105} layout="none">
                <DialogueLine
                  text="“Who left you all alone out here...?”"
                  x={430}
                  y={1175}
                />
              </Sequence>
              <Sequence from={282} durationInFrames={90} layout="none">
                <StoryNarration
                  text="Everyone told him to walk away. Instead, Hernando took the baby home."
                  top={530}
                  durationInFrames={90}
                />
              </Sequence>
            </AbsoluteFill>
          ) : null}

          {/* SCENE 3 & 4: Humble Sunlit Filipino Home (f375–f788) */}
          {isHome ? (
            <AbsoluteFill>
              <Img
                src={STAGE_ASSETS.phHome}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <GoldenDustMotes warmth="gold" />

              {/* Scene 3 (f375–f585): Social Worker confronts Hernando */}
              <Sequence from={375} durationInFrames={210} layout="none">
                <MemeActor
                  asset={DOG_MEMES.dog_tired}
                  x={275}
                  y={1650}
                  height={430}
                  filter={phHomeGrade}
                  zIndex={22}
                />
                <RoleTag text="Hernando:" x={275} y={1662} />

                <MemeActor
                  asset={DOG_MEMES.dog_little_sad}
                  x={525}
                  y={1650}
                  height={285}
                  filter={phHomeGrade}
                  zIndex={23}
                />
                <RoleTag text="Rhyz:" x={525} y={1662} />

                <MemeActor
                  asset={CAT_MEMES.cat_sitting_bored}
                  x={swExitX}
                  y={1650}
                  height={465}
                  filter={phHomeGrade}
                  zIndex={24}
                />
                {frame < 562 ? (
                  <RoleTag text="Social Worker:" x={820} y={1662} />
                ) : null}
              </Sequence>

              <Sequence from={388} durationInFrames={92} layout="none">
                <DialogueLine
                  text="“You have a rough past. We can't let you keep him.”"
                  x={725}
                  y={1145}
                  maxWidth={540}
                />
              </Sequence>
              <Sequence from={482} durationInFrames={96} layout="none">
                <DialogueLine
                  text="“Please... give me a chance. I'll change my whole life.”"
                  x={345}
                  y={1155}
                  maxWidth={540}
                />
              </Sequence>

              {/* Scene 4 (f585–f788): Transformation & Emotional Guitar Buildup right up to f789 DROP! */}
              <Sequence from={585} durationInFrames={69} layout="none">
                <MemeActor
                  asset={DOG_MEMES.dog_crying}
                  x={350}
                  y={1650}
                  height={445}
                  flipX
                  filter={phHomeGrade}
                  zIndex={22}
                />
                <RoleTag text="Hernando:" x={350} y={1662} />

                <MemeActor
                  asset={DOG_MEMES.dog_little_sad}
                  x={755}
                  y={1650}
                  height={330}
                  filter={phHomeGrade}
                  zIndex={23}
                />
                <RoleTag text="Baby Rhyz:" x={755} y={1662} />

                <StoryNarration
                  text="He left his old ways behind, got an honest job, and fought for custody..."
                  top={520}
                  durationInFrames={69}
                />
              </Sequence>

              {/* Hushed shimmering Let Down guitar break (f654–f788 -> whispered "If I lay...") */}
              <Sequence from={654} durationInFrames={135} layout="none">
                <MemeActor
                  asset={DOG_MEMES.dog_smiling}
                  x={365}
                  y={1650}
                  height={460}
                  filter={phHomeGrade}
                  zIndex={22}
                />
                <RoleTag text="Hernando:" x={365} y={1662} />

                <MemeActor
                  asset={DOG_MEMES.dog_laughing_happy}
                  x={745}
                  y={1650}
                  height={405}
                  filter={phHomeGrade}
                  zIndex={23}
                />
                <RoleTag text="Rhyz:" x={745} y={1662} />

                <StoryNarration
                  text="Until Baby Rhyz was finally, legally his son."
                  top={545}
                  durationInFrames={132}
                />
              </Sequence>
            </AbsoluteFill>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {/* ==================== PART 2: REAL-LIFE REFERENCE REVEAL AT EXACT DROP (f789–f1200) ==================== */}
      {isRealReveal ? (
        <Sequence from={DROP_FRAME} durationInFrames={411} layout="none">
          <AbsoluteFill style={{ backgroundColor: "#0a090d" }}>
            {/* Full-bleed deeply blurred atmospheric background of the same real footage */}
            <AbsoluteFill
              style={{
                filter: "blur(28px) brightness(0.42) saturate(1.25)",
                transform: "scale(1.25)",
              }}
            >
              <OffthreadVideo
                src={CLIP_ASSETS.hernandoRealReveal}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </AbsoluteFill>

            {/* Subtle warm dust motes drifting across the reveal */}
            <GoldenDustMotes warmth="amber" />

            {/* Subtle Real Story badge directly above the crisp real footage frame */}
            <div
              style={{
                position: "absolute",
                top: 525,
                left: 0,
                right: 0,
                textAlign: "center",
                fontFamily:
                  '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
                fontWeight: 700,
                fontSize: 24,
                letterSpacing: "0.22em",
                color: "#ffe49e",
                textShadow: "0 2px 14px rgba(0,0,0,0.85)",
                zIndex: 35,
              }}
            >
              REAL STORY · PHILIPPINES
            </div>

            {/* Crisp uncropped 16:9 framed centerpiece so BOTH Hernando & Rhyz faces + ID badge are 100% clear */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 935,
                width: 1016,
                height: 620,
                transform: `translate(-50%, -50%) scale(${revealPunchScale})`,
                borderRadius: 26,
                overflow: "hidden",
                border: "3px solid rgba(255, 244, 218, 0.55)",
                boxShadow:
                  "0 24px 65px rgba(0,0,0,0.75), 0 0 42px rgba(255, 210, 130, 0.25)",
                zIndex: 30,
              }}
            >
              <OffthreadVideo
                src={CLIP_ASSETS.hernandoRealReveal}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            {/* Hernando's real famous quote glowing softly beneath the real footage */}
            <div
              style={{
                position: "absolute",
                top: 1320,
                left: 64,
                right: 64,
                textAlign: "center",
                opacity: interpolate(
                  frame,
                  [DROP_FRAME + 18, DROP_FRAME + 42, 1140, 1168],
                  [0, 1, 1, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
                zIndex: 38,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  fontFamily:
                    'Georgia, "Times New Roman", "Palatino Linotype", serif',
                  fontSize: 44,
                  fontStyle: "italic",
                  lineHeight: 1.35,
                  color: "#fff8eb",
                  textShadow: "0 4px 20px rgba(0,0,0,0.9)",
                }}
              >
                &ldquo;Binuhay ko siya.
                <br />
                Pero ang totoo, binuhay niya ako.&rdquo;
              </div>
              <div
                style={{
                  marginTop: 16,
                  fontFamily:
                    '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
                  fontSize: 27,
                  fontWeight: 500,
                  color: "rgba(255, 236, 195, 0.92)",
                  textShadow: "0 2px 14px rgba(0,0,0,0.85)",
                }}
              >
                &ldquo;I gave him life. But the truth is, he gave me life.&rdquo;
              </div>
            </div>
          </AbsoluteFill>
        </Sequence>
      ) : null}

      {/* Cinematic subtle vignette */}
      <FilmFrameOverlay warmTint={isRealReveal ? 0.1 : 0.06} />

      {/* Warm white flash right on the exact f789 ("HEEEERE!!") beat drop */}
      {dropFlashOp > 0 ? (
        <AbsoluteFill
          style={{
            backgroundColor: "#fff8eb",
            opacity: dropFlashOp,
            zIndex: 62,
            pointerEvents: "none",
          }}
        />
      ) : null}

      {/* Persistent Viral POV Two-Pill Header throughout (Wh3xr_egmw4 signature style!) */}
      <PovHeader
        topLine="POV:"
        title="How baby Rhyz saved Hernando's life"
        watermark="@CatMemesStudio"
      />

      {/* Final gentle fade to black */}
      {endFadeBlack > 0 ? (
        <AbsoluteFill
          style={{
            backgroundColor: "#070609",
            opacity: endFadeBlack,
            zIndex: 70,
            pointerEvents: "none",
          }}
        />
      ) : null}

      {/* ==================== MUSIC: CHASING CARS x LET DOWN (EXACT DROP AT f789) ==================== */}
      <Audio src={AUDIO_ASSETS.bgmChasingHernando} volume={0.94} />
    </AbsoluteFill>
  );
};
