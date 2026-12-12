import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DOG_MEMES } from "../assets/dogMemes";
import { AUDIO_ASSETS, STAGE_ASSETS } from "../assets/media";
import { MemeActor } from "../components/MemeActor";
import { PovHeader } from "../components/PovHeader";

const DialogueText: React.FC<{
  text: string;
  x: number;
  y: number;
  maxWidth?: number;
  durationInFrames: number;
}> = ({ text, x, y, maxWidth = 540, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 240 } });
  const op = interpolate(
    frame,
    [0, 8, Math.max(10, durationInFrames - 10), durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        maxWidth,
        transform: `translate(-50%, -100%) scale(${0.94 + 0.06 * pop})`,
        opacity: op,
        textAlign: "center",
        fontFamily: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
        fontWeight: 900,
        fontSize: 40,
        lineHeight: 1.22,
        color: "#ffffff",
        WebkitTextStroke: "3px #111111",
        paintOrder: "stroke fill",
        textShadow: "0 4px 16px rgba(0,0,0,0.7)",
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      {text}
    </div>
  );
};

const NarrationText: React.FC<{
  text: string;
  top?: number;
  durationInFrames: number;
}> = ({ text, top = 535, durationInFrames }) => {
  const frame = useCurrentFrame();
  const op = interpolate(
    frame,
    [0, 12, Math.max(14, durationInFrames - 12), durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const dy = interpolate(frame, [0, 14], [12, 0], {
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
        lineHeight: 1.28,
        color: "#ffe799",
        WebkitTextStroke: "3px #111111",
        paintOrder: "stroke fill",
        textShadow: "0 6px 18px rgba(0,0,0,0.72)",
        zIndex: 46,
        pointerEvents: "none",
      }}
    >
      {text}
    </div>
  );
};

const RoleLabel: React.FC<{
  text: string;
  x: number;
  y: number;
  opacity?: number;
}> = ({ text, x, y, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "translateX(-50%)",
      opacity,
      fontFamily: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
      fontWeight: 900,
      fontSize: 38,
      color: "#ffffff",
      whiteSpace: "nowrap",
      WebkitTextStroke: "3px #111111",
      paintOrder: "stroke fill",
      textShadow: "0 4px 12px rgba(0,0,0,0.7)",
      zIndex: 44,
      pointerEvents: "none",
    }}
  >
    {text}
  </div>
);

/**
 * Episode #5: "POV: Growing old and missing the mini you"
 * 100% Real Photographs (Wikimedia Commons — zero AI-generated backgrounds/props)
 * Music: Gibran Alcocer — Idea 10 (36.5s cut, exact crescendo swell locked at f610 / 20.33s!)
 * 1080x1920 @ 30fps, 1095 frames (36.5s)
 */
export const MiniMeShort: React.FC = () => {
  const frame = useCurrentFrame();

  // Exact Idea 10 emotional crescendo frame after the hushed breath pause (f610 / 20.33s)
  const SWELL_FRAME = 610;

  // ==================== SCENE DISSOLVES ====================
  // Scene 1: Real late-night adult home office (f000–f235)
  const nightOp = interpolate(frame, [0, 12, 218, 236], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Scenes 2–5: Real sunset park tree & field (f218–f1095)
  const sunsetOp = interpolate(frame, [218, 236], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle fade to black at end (f1035–f1092)
  const endFadeBlack = interpolate(frame, [1035, 1092], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ==================== UNHURRIED CAMERA MOTION ====================
  const nightScale = interpolate(frame, [0, 236], [1.0, 1.055], {
    extrapolateRight: "clamp",
  });
  const sunsetScale = interpolate(
    frame,
    [218, SWELL_FRAME, SWELL_FRAME + 20, 1095],
    [1.0, 1.06, 1.09, 1.13],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.sin),
    },
  );

  // ==================== CHARACTER KINEMATICS ====================
  const breath = 1 + Math.sin(frame * 0.056) * 0.012;

  // Older Me walks gently into the sunset park (f228–f300), then eases closer at the end (f860–f960)
  const olderX =
    frame < 860
      ? interpolate(frame, [228, 300], [215, 345], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : interpolate(frame, [860, 960], [345, 415], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.sin),
        });

  // Mini Me steps gently closer when reassuring Older Me on the f610 crescendo!
  const miniX =
    frame < SWELL_FRAME
      ? 770
      : interpolate(frame, [SWELL_FRAME, SWELL_FRAME + 85], [770, 650], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });

  // Tender dissolve from crying Older Me -> softly smiling Older Me at f765
  const olderCryOp = interpolate(frame, [225, 240, 755, 778], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const olderSmileOp = interpolate(frame, [755, 778], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Mini Me transitions: Happy greeting (f225–f448) -> Empathetic listening (f440–f748) -> Warm proud smile (f738–f1095)
  const miniHappy1Op = interpolate(frame, [225, 240, 438, 452], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const miniListenOp = interpolate(frame, [438, 452, 736, 752], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const miniHappy2Op = interpolate(frame, [736, 752], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle warm sunrise glow bloom on exact f610 Idea 10 crescendo
  const swellGlowOp = interpolate(
    frame,
    [SWELL_FRAME - 4, SWELL_FRAME + 14, SWELL_FRAME + 95],
    [0, 0.28, 0.14],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Keep final 4.5s clean & quiet by gently fading role tags at f955
  const finalLabelsOp = interpolate(frame, [950, 985], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Natural optical lighting balance so memes fit the real photos cleanly
  const nightGrade = "brightness(0.86) contrast(1.06) saturate(0.86)";
  const sunsetGrade = "brightness(0.95) contrast(1.03) sepia(0.12)";

  return (
    <AbsoluteFill style={{ backgroundColor: "#08070b", overflow: "hidden" }}>
      {/* ==================== SCENE 1: REAL LATE-NIGHT ADULT OFFICE (f000–f236) ==================== */}
      {nightOp > 0.005 ? (
        <AbsoluteFill
          style={{
            opacity: nightOp,
            transform: `scale(${nightScale})`,
            transformOrigin: "50% 54%",
          }}
        >
          <Img
            src={STAGE_ASSETS.realNightOffice}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <Sequence durationInFrames={236} layout="none">
            <MemeActor
              asset={DOG_MEMES.dog_tired}
              x={510}
              y={1660}
              height={445}
              scaleY={breath}
              filter={nightGrade}
              zIndex={22}
            />
            <RoleLabel text="Me (Now):" x={510} y={1672} />
          </Sequence>
        </AbsoluteFill>
      ) : null}

      {/* ==================== SCENES 2–5: REAL CHILDHOOD SUNSET PARK (f218–f1095) ==================== */}
      {sunsetOp > 0.005 ? (
        <AbsoluteFill
          style={{
            opacity: sunsetOp,
            transform: `scale(${sunsetScale})`,
            transformOrigin: "50% 56%",
          }}
        >
          <Img
            src={STAGE_ASSETS.realSunsetField}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />

          {/* Soft golden-pink atmospheric glow swelling on the f610 crescendo */}
          {swellGlowOp > 0 ? (
            <AbsoluteFill
              style={{
                background:
                  "radial-gradient(ellipse at 52% 62%, rgba(255,214,170,0.65) 0%, rgba(255,190,150,0) 72%)",
                opacity: swellGlowOp,
                pointerEvents: "none",
                zIndex: 18,
              }}
            />
          ) : null}

          {/* Older Me — crying soulful retriever (f225–f778) */}
          {olderCryOp > 0.01 ? (
            <Sequence from={218} durationInFrames={565} layout="none">
              <MemeActor
                asset={DOG_MEMES.dog_crying}
                x={olderX}
                y={1665}
                height={455}
                flipX
                opacity={olderCryOp}
                scaleY={breath}
                filter={sunsetGrade}
                zIndex={22}
              />
            </Sequence>
          ) : null}

          {/* Older Me — softly smiling again after Mini Me's words (f755–f1095) */}
          {olderSmileOp > 0.01 ? (
            <Sequence from={752} durationInFrames={343} layout="none">
              <MemeActor
                asset={DOG_MEMES.dog_smiling}
                x={olderX}
                y={1665}
                height={460}
                opacity={olderSmileOp}
                scaleY={breath}
                filter={sunsetGrade}
                zIndex={22}
              />
            </Sequence>
          ) : null}

          {/* Mini Me — excited greeting (f225–f452) */}
          {miniHappy1Op > 0.01 ? (
            <Sequence from={218} durationInFrames={238} layout="none">
              <MemeActor
                asset={DOG_MEMES.dog_laughing_happy}
                x={miniX}
                y={1670}
                height={335}
                opacity={miniHappy1Op}
                scaleY={breath}
                filter={sunsetGrade}
                zIndex={23}
              />
            </Sequence>
          ) : null}

          {/* Mini Me — tender empathetic listening (f438–f752) */}
          {miniListenOp > 0.01 ? (
            <Sequence from={436} durationInFrames={320} layout="none">
              <MemeActor
                asset={DOG_MEMES.dog_little_sad}
                x={miniX}
                y={1670}
                height={315}
                opacity={miniListenOp}
                scaleY={breath}
                filter={sunsetGrade}
                zIndex={23}
              />
            </Sequence>
          ) : null}

          {/* Mini Me — beaming proud smile (f736–f1095) */}
          {miniHappy2Op > 0.01 ? (
            <Sequence from={734} durationInFrames={361} layout="none">
              <MemeActor
                asset={DOG_MEMES.dog_laughing_happy}
                x={miniX}
                y={1670}
                height={335}
                opacity={miniHappy2Op}
                scaleY={breath}
                filter={sunsetGrade}
                zIndex={23}
              />
            </Sequence>
          ) : null}

          {/* Role Labels */}
          <RoleLabel
            text="Me (Now):"
            x={olderX}
            y={1676}
            opacity={finalLabelsOp}
          />
          <RoleLabel
            text="Mini Me:"
            x={miniX}
            y={1676}
            opacity={finalLabelsOp}
          />
        </AbsoluteFill>
      ) : null}

      {/* ==================== STORY NARRATION & DIALOGUE ==================== */}
      {/* Scene 1 */}
      <Sequence from={12} durationInFrames={104} layout="none">
        <NarrationText
          text="Nobody warns you that growing old happens quietly."
          durationInFrames={104}
        />
      </Sequence>
      <Sequence from={120} durationInFrames={100} layout="none">
        <NarrationText
          text="One night you sit alone— and realize you miss the kid you used to be."
          durationInFrames={100}
        />
      </Sequence>

      {/* Scene 2: Mini Me greets Older Me */}
      <Sequence from={248} durationInFrames={96} layout="none">
        <DialogueText
          text="“Whoa!! Are you me from the future?!”"
          x={720}
          y={1285}
          durationInFrames={96}
        />
      </Sequence>
      <Sequence from={348} durationInFrames={96} layout="none">
        <DialogueText
          text="“Did we keep all our dreams? Are we happy?!”"
          x={715}
          y={1285}
          durationInFrames={96}
        />
      </Sequence>

      {/* Scene 3: Older Me apologizes right up to the hushed piano pause (f576–f608) */}
      <Sequence from={454} durationInFrames={86} layout="none">
        <DialogueText
          text="“I'm sorry... life got heavier than I thought.”"
          x={375}
          y={1165}
          durationInFrames={86}
        />
      </Sequence>
      <Sequence from={542} durationInFrames={66} layout="none">
        <DialogueText
          text="“I miss you so much. I miss how easy it was to smile.”"
          x={385}
          y={1165}
          durationInFrames={66}
        />
      </Sequence>

      {/* Scene 4: EXACT f610 IDEA 10 CRESCENDO — Mini Me's healing answer */}
      <Sequence from={SWELL_FRAME + 4} durationInFrames={120} layout="none">
        <DialogueText
          text="“Don't cry... you carried us through every storm.”"
          x={680}
          y={1285}
          durationInFrames={120}
        />
      </Sequence>
      <Sequence from={SWELL_FRAME + 128} durationInFrames={138} layout="none">
        <DialogueText
          text="“You kept us alive. I'm still so proud of you.”"
          x={665}
          y={1285}
          durationInFrames={138}
        />
      </Sequence>

      {/* Scene 5 (f880–f1095, 7.1s): 100% TEXT-FREE emotional hold */}

      {/* Persistent Viral POV Two-Pill Header */}
      <PovHeader
        topLine="POV:"
        title="Growing old and missing the mini you"
        watermark="@CatMemesStudio"
      />

      {/* Final gentle fade to stillness */}
      {endFadeBlack > 0 ? (
        <AbsoluteFill
          style={{
            backgroundColor: "#08070b",
            opacity: endFadeBlack,
            zIndex: 70,
            pointerEvents: "none",
          }}
        />
      ) : null}

      {/* Music: Gibran Alcocer — Idea 10 (exact crescendo at f610) */}
      <Audio src={AUDIO_ASSETS.bgmIdea10} volume={0.94} />
    </AbsoluteFill>
  );
};
