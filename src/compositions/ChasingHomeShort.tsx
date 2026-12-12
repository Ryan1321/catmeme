import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { AUDIO_ASSETS, STAGE_ASSETS } from "../assets/media";
import { CatActor } from "../components/CatActor";
import {
  CinematicSubtitle,
  FilmFrameOverlay,
  GoldenDustMotes,
  PhoneNotificationCard,
  RisingSoupSteam,
  WindowRainStreaks,
} from "../components/SoulfulEffects";

/**
 * Episode #3: "Before We Get Too Old" — Emotional True-to-Life Story
 * Music: Chasing Cars x Let Down (28.0s climax cut, drop locked at f210 / 7.00s)
 * 1080x1920 @ 30fps, 840 frames (28.0s)
 *
 * 4 sustained shots across 2 coherent lived-in worlds:
 * - Shot 1 (f000–f210, 7.0s): Warm golden afternoon at home (two steaming bowls, quiet guitar arpeggio).
 * - Shot 2 (f210–f450, 8.0s): Exact musical drop ("If I lay HEEERE...") -> Cold rainy 2:14 AM city room,
 *     glowing 3 missed calls from Mom ("Did you eat today?"), chasing cars outside the rain glass.
 * - Shot 3 (f450–f660, 7.0s): Returning home at dusk — single amber lamp, one steaming bowl still waiting.
 * - Shot 4 (f660–f840, 6.0s): 100% TEXT-FREE ("before we get too old...") — slow tender push-in as Me
 *     sits quietly closer beside Mom in the warm pool of lamplight, fading gently into darkness.
 */
export const ChasingHomeShort: React.FC = () => {
  const frame = useCurrentFrame();

  // ==================== SHOT OPACITIES (SOFT CINEMATIC DISSOLVES) ====================
  // Shot 1 (f000–f216) dissolves right across the exact f210 music drop into Shot 2
  const shot1Op = interpolate(frame, [0, 14, 204, 216], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Shot 2 (f204–f458) dissolves warmly into Shot 3 at f450
  const shot2Op = interpolate(frame, [204, 216, 442, 458], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Shots 3 & 4 share the continuous evening home world (f442–f840)
  const shot34Op = interpolate(frame, [442, 458], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle opening/closing black fade (final 52 frames -> pure #070609)
  const endFadeBlack = interpolate(frame, [784, 836], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // ==================== UNHURRIED CAMERA BREATHING ====================
  const shot1Scale = interpolate(frame, [0, 216], [1.0, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shot2Scale = interpolate(frame, [204, 458], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Continuous slow intimate push-in across Shot 3 & Shot 4
  const shot34Scale = interpolate(frame, [442, 840], [1.0, 1.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const shot34PanY = interpolate(frame, [660, 840], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // ==================== PHYSICAL ACTING KINEMATICS ====================
  // Subtle organic chest-breathing micro-scale (3.6s cycle)
  const breath = 1 + Math.sin(frame * 0.058) * 0.012;

  // Shot 2: Me transitions softly from staring out rainy window (f210–f330) to sitting quietly alone (f318–f458)
  const s2WindowOp = interpolate(frame, [210, 224, 316, 336], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s2SitOp = interpolate(frame, [316, 336, 458], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Shot 3: Me walks slowly, unhurriedly in from left threshold (f458–f540), pauses seeing the waiting bowl,
  // then sits gently down beside Mom (f552–f840), leaning softly closer during Shot 4!
  const meWalkX = interpolate(frame, [458, 536], [115, 345], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const meWalkBob =
    frame >= 458 && frame < 536
      ? Math.abs(Math.sin((frame - 458) * 0.19)) * -8
      : 0;
  const s3WalkOp = interpolate(frame, [456, 472, 548, 566], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s34SitOp = interpolate(frame, [548, 566], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // In Shot 4 (text-free emotional climax), Me gently eases closer beside Mom
  const meSitCloserX = interpolate(frame, [660, 745], [395, 485], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const meLeanRot = interpolate(frame, [675, 755], [0, 4.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Warmth wash transitions smoothly with the world
  const warmWash =
    frame < 210 ? 0.14 : frame < 450 ? 0 : 0.16;

  // Color-grade filters so transparent cats sit naturally inside each room's light!
  const warmAfternoonGrade =
    "sepia(0.18) saturate(1.06) brightness(0.96) contrast(1.03)";
  const coldNightGrade =
    "brightness(0.72) contrast(1.1) saturate(0.76) hue-rotate(8deg)";
  const eveningLampGrade =
    "sepia(0.26) brightness(0.84) contrast(1.06) saturate(1.04)";

  return (
    <AbsoluteFill style={{ backgroundColor: "#070609", overflow: "hidden" }}>
      {/* ==================== SHOT 1: WARM GOLDEN AFTERNOON HOME (f000–f216) ==================== */}
      {shot1Op > 0.005 ? (
        <AbsoluteFill
          style={{
            opacity: shot1Op,
            transform: `scale(${shot1Scale})`,
            transformOrigin: "50% 52%",
          }}
        >
          <Img
            src={STAGE_ASSETS.homeWarm}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Subtle rising steam above both home soup bowls */}
          <RisingSoupSteam x={365} y={845} />
          <RisingSoupSteam x={720} y={845} />
          <GoldenDustMotes warmth="gold" />

          {/* Young Me sitting happily in the warm afternoon sun */}
          <Sequence durationInFrames={216} layout="none">
            <CatActor
              memeId="cat_sitting"
              x={345}
              y={1645}
              height={395}
              scaleY={breath}
              popIn={false}
              filter={warmAfternoonGrade}
              zIndex={22}
            />
            {/* Calm Mom sitting warmly nearby */}
            <CatActor
              memeId="cat_sitting_bored"
              x={885}
              y={1645}
              height={460}
              scaleY={breath}
              popIn={false}
              filter={warmAfternoonGrade}
              zIndex={21}
            />
          </Sequence>
        </AbsoluteFill>
      ) : null}

      {/* ==================== SHOT 2: COLD 2:14 AM RAINY CITY APARTMENT (f204–f458) ==================== */}
      {shot2Op > 0.005 ? (
        <AbsoluteFill
          style={{
            opacity: shot2Op,
            transform: `scale(${shot2Scale})`,
            transformOrigin: "48% 46%",
          }}
        >
          <Img
            src={STAGE_ASSETS.cityNight}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <WindowRainStreaks />

          {/* Me looking out at blurred rainy city car headlights */}
          {s2WindowOp > 0.01 ? (
            <Sequence from={204} durationInFrames={140} layout="none">
              <CatActor
                memeId="cat_standing_curious"
                x={330}
                y={1640}
                height={470}
                opacity={s2WindowOp}
                scaleY={breath}
                popIn={false}
                filter={coldNightGrade}
                zIndex={22}
              />
            </Sequence>
          ) : null}

          {/* Me slumping into quiet stillness alone on the cold floor */}
          {s2SitOp > 0.01 ? (
            <Sequence from={312} durationInFrames={150} layout="none">
              <CatActor
                memeId="cat_sitting"
                x={335}
                y={1650}
                height={400}
                opacity={s2SitOp}
                scaleY={breath}
                popIn={false}
                filter={coldNightGrade}
                zIndex={22}
              />
            </Sequence>
          ) : null}

          {/* Glowing 2:14 AM lock-screen notification: 3 missed calls from Mom */}
          <Sequence from={255} durationInFrames={195} layout="none">
            <PhoneNotificationCard x={650} y={1150} />
          </Sequence>
        </AbsoluteFill>
      ) : null}

      {/* ==================== SHOTS 3 & 4: COMING HOME AT DUSK (f442–f840) ==================== */}
      {shot34Op > 0.005 ? (
        <AbsoluteFill
          style={{
            opacity: shot34Op,
            transform: `translateY(${shot34PanY}px) scale(${shot34Scale})`,
            transformOrigin: "54% 58%",
          }}
        >
          <Img
            src={STAGE_ASSETS.homeEvening}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Warm steam curling off the single waiting bowl of soup */}
          <RisingSoupSteam x={538} y={765} />
          <GoldenDustMotes warmth="amber" />

          {/* Warm amber floor pool light glow */}
          <div
            style={{
              position: "absolute",
              left: "52%",
              top: "78%",
              width: 780,
              height: 460,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              background:
                "radial-gradient(ellipse at center, rgba(255,188,92,0.22) 0%, rgba(255,188,92,0) 70%)",
              pointerEvents: "none",
              zIndex: 19,
            }}
          />

          {/* Mom still quietly waiting under the warm amber lamp */}
          <Sequence from={442} durationInFrames={398} layout="none">
            <CatActor
              memeId="cat_sitting_bored"
              x={875}
              y={1650}
              height={460}
              scaleY={breath}
              popIn={false}
              filter={eveningLampGrade}
              zIndex={21}
            />
          </Sequence>

          {/* Shot 3a: Me walks slowly in from the doorway and pauses seeing the waiting bowl */}
          {s3WalkOp > 0.01 ? (
            <Sequence from={454} durationInFrames={118} layout="none">
              <CatActor
                memeId="cat_standing_up"
                x={meWalkX}
                y={1645 + meWalkBob}
                height={475}
                opacity={s3WalkOp}
                playbackRate={0.75}
                popIn={false}
                filter={eveningLampGrade}
                zIndex={22}
              />
            </Sequence>
          ) : null}

          {/* Shot 3b & 4: Me sits quietly beside Mom and leans softly closer in the golden lamplight */}
          {s34SitOp > 0.01 ? (
            <Sequence from={546} durationInFrames={294} layout="none">
              <CatActor
                memeId="cat_sitting"
                x={meSitCloserX}
                y={1650}
                height={405}
                rotation={meLeanRot}
                opacity={s34SitOp}
                scaleY={breath}
                popIn={false}
                filter={eveningLampGrade}
                zIndex={23}
              />
            </Sequence>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {/* ==================== FILM ATMOSPHERE & RESTRAINED SERIF CAPTIONS ==================== */}
      <FilmFrameOverlay warmTint={warmWash} />

      {/* Shot 1 captions */}
      <Sequence from={18} durationInFrames={104} layout="none">
        <CinematicSubtitle
          line1="I used to think home"
          line2="would always stay the same."
          durationInFrames={104}
        />
      </Sequence>
      <Sequence from={126} durationInFrames={78} layout="none">
        <CinematicSubtitle
          line1="I didn't know how fast"
          line2="the years were moving."
          durationInFrames={78}
        />
      </Sequence>

      {/* Shot 2 captions */}
      <Sequence from={224} durationInFrames={104} layout="none">
        <CinematicSubtitle
          line1="I got busy chasing everything"
          line2="I thought I needed."
          durationInFrames={104}
          top={150}
        />
      </Sequence>
      <Sequence from={334} durationInFrames={106} layout="none">
        <CinematicSubtitle
          line1="Always telling myself,"
          line2="“I'll go home next month.”"
          durationInFrames={106}
          top={150}
        />
      </Sequence>

      {/* Shot 3 captions — ends cleanly at f648 so final 6.4s is 100% TEXT-FREE */}
      <Sequence from={468} durationInFrames={84} layout="none">
        <CinematicSubtitle
          line1="Until I finally came home one night—"
          durationInFrames={84}
          top={195}
        />
      </Sequence>
      <Sequence from={556} durationInFrames={92} layout="none">
        <CinematicSubtitle
          line1="and she still had a warm bowl"
          line2="waiting for me."
          durationInFrames={92}
          top={195}
        />
      </Sequence>

      {/* Shot 4 (f648–f840, 6.4s): 100% TEXT-FREE — music + lamplight + quiet presence alone */}

      {/* Gentle final fade into stillness */}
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

      {/* ==================== MUSIC: CHASING CARS x LET DOWN ==================== */}
      <Audio src={AUDIO_ASSETS.bgmChasingLetDown} volume={0.92} />
    </AbsoluteFill>
  );
};
