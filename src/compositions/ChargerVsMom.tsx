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
import { AUDIO_ASSETS, PROP_ASSETS, STAGE_ASSETS } from "../assets/media";
import { CatActor } from "../components/CatActor";
import {
  AnimeImpactOverlay,
  DramaticVignette,
  FlexConfettiBurst,
  FloatingQuestionMarks,
  GoldenRevealAura,
  MomVisionReticle,
  PacingDustPuffs,
  SlapImpactBurst,
  TearPuddle,
} from "../components/ComicEffects";
import { PovHeader } from "../components/PovHeader";

/**
 * "POV: When I look for my charger vs. Mom" — Signature High-Impact Edition
 * 1080x1920 @ 30fps, 510 frames (17.0s)
 *
 * Signature upgrades over generic Cat Meme Shorts:
 * - Elastic squash-and-stretch entrance pops on every reaction cut
 * - Pacing dust puffs, panic sweat drops, and growing crying tear puddle
 * - Motivated dramatic camera punch-ins (Vine Boom snap, Mom Vision zoom, slap kick)
 * - "MOM VISION: FOUND" tactical target-lock reticle + sightline + Metal Gear "!" alert
 * - Anime knockout double-slap: shockwave rings, 2-frame impact flash, manga speed lines,
 *   comic SMACK/K.O. pops, RGB chromatic split, flying stars, and motion-trail ghost
 * - 0.7s dead-silent stillness contrast immediately after impact chaos
 * - Heavenly top-down spotlight cone, golden shockwave, bokeh motes, and flex confetti burst
 */
export const ChargerVsMom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ==================== MOTIVATED CAMERA CHOREOGRAPHY ====================
  // 1. Vine Boom snap punch-in (f130)
  const vineZoom =
    frame >= 130 && frame < 225
      ? spring({
          frame: frame - 130,
          fps,
          config: { damping: 12, stiffness: 260 },
        })
      : 0;
  // 2. Mom Vision tighter zoom (f175)
  const visionZoom =
    frame >= 175 && frame < 225
      ? spring({
          frame: frame - 175,
          fps,
          config: { damping: 14, stiffness: 220 },
        })
      : 0;
  // 3. Snap back out for slap wide shot (f225)
  const slapWideReset =
    frame >= 225 && frame < 235
      ? interpolate(frame, [225, 234], [1, 0], {
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  // 4. Slap impact micro punch-zooms (f262 & f268)
  const slap1Punch =
    frame >= 262 && frame < 268
      ? interpolate(frame, [262, 263, 267], [0, 0.055, 0], {
          extrapolateRight: "clamp",
        })
      : 0;
  const slap2Punch =
    frame >= 268 && frame < 276
      ? interpolate(frame, [268, 269, 275], [0, 0.095, 0], {
          extrapolateRight: "clamp",
        })
      : 0;
  // 5. Heroic subtle push-in on golden reveal (f312–f510)
  const revealPush =
    frame >= 312
      ? spring({
          frame: frame - 312,
          fps,
          config: { damping: 18, stiffness: 90 },
        }) * 0.05
      : 0;

  // Keep slight 1.03 safety pad during slap shake so edges never expose black
  const slapShakePad = frame >= 260 && frame < 276 ? 0.035 : 0;

  const cameraScale =
    1 +
    vineZoom * 0.1 +
    visionZoom * 0.08 +
    slapWideReset * 0.14 +
    slapShakePad +
    slap1Punch +
    slap2Punch +
    revealPush;

  const cameraPanX =
    vineZoom * -38 +
    visionZoom * 10 +
    slapWideReset * -22 +
    (frame >= 312 ? revealPush * 260 : 0);

  const cameraPanY =
    vineZoom * -22 +
    visionZoom * 55 +
    slapWideReset * 25 +
    (frame >= 312 ? revealPush * 420 : 0);

  // Camera shake & rotational recoil on impacts (Vine boom + double slap)
  const vineJitter =
    frame >= 130 && frame < 137
      ? Math.sin((frame - 130) * 3.8) * (1 - (frame - 130) / 7) * 9
      : 0;
  const shake1 =
    frame >= 262 && frame < 267
      ? Math.sin((frame - 262) * 3.1) * (1 - (frame - 262) / 5) * 16
      : 0;
  const shake2 =
    frame >= 268 && frame < 276
      ? Math.sin((frame - 268) * 3.4) * (1 - (frame - 268) / 8) * 28
      : 0;
  const cameraRot =
    frame >= 268 && frame < 276
      ? Math.sin((frame - 268) * 1.9) * (1 - (frame - 268) / 8) * -2.6
      : 0;

  const stageShakeX = vineJitter + shake1 + shake2;
  const stageShakeY = (vineJitter + shake1 + shake2) * 0.45;

  // Dramatic vignette intensity during suspicion beats (Act 2a–2b)
  const vignetteIntensity =
    frame >= 130 && frame < 225
      ? interpolate(frame, [130, 136, 175, 220, 225], [0, 0.55, 0.85, 0.85, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // ==================== CHARGER PROP CHOREOGRAPHY ====================
  const chargerDeskX = 368;
  const chargerDeskY = 874;
  const chargerSpotPulse =
    frame >= 178 && frame <= 212
      ? 1 + 0.3 * Math.sin(((frame - 178) / 17) * Math.PI)
      : 1;

  const findSpring =
    frame >= 312
      ? spring({
          frame: frame - 312,
          fps,
          config: { damping: 10, stiffness: 150 },
        })
      : 0;
  const floatBob = frame >= 335 ? Math.sin((frame - 335) * 0.14) * 10 : 0;
  const chargerX = interpolate(findSpring, [0, 1], [chargerDeskX, 310]);
  const chargerY =
    interpolate(findSpring, [0, 1], [chargerDeskY, 685]) + floatBob;
  const chargerScale =
    frame >= 312
      ? interpolate(findSpring, [0, 1], [1, 2.55])
      : chargerSpotPulse;
  const chargerRot =
    frame >= 312
      ? interpolate(findSpring, [0, 1], [0, -10]) +
        Math.sin((frame - 312) * 0.09) * 4
      : 0;

  // Subtle glint on desk charger in Act 2a (f144–f170)
  const glintOpacity = interpolate(frame, [144, 152, 162, 170], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glintRot = (frame - 144) * 8;

  // ==================== ACTOR KINEMATICS ====================
  const meSearchX = 285 + Math.sin(frame * 0.17) * 65;
  const meSearchFlip = Math.cos(frame * 0.17) < 0;

  // Slap #1 recoil (f262–f267), Slap #2 violent knockback off-screen left (f268–f275)
  const slap1RecoilX =
    frame >= 262 && frame < 268
      ? interpolate(frame, [262, 265, 267], [0, -52, -20], {
          extrapolateRight: "clamp",
        })
      : 0;
  const slap1RecoilRot =
    frame >= 262 && frame < 268
      ? interpolate(frame, [262, 265, 267], [0, -16, -6], {
          extrapolateRight: "clamp",
        })
      : 0;

  const getKnockback = (f: number) => {
    const p = interpolate(f, [268, 275], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    });
    return {
      x: 275 + slap1RecoilX + interpolate(p, [0, 1], [0, -720]),
      y: 1585 + interpolate(p, [0, 1], [0, -170]),
      rot: slap1RecoilRot + interpolate(p, [0, 1], [0, -54]),
    };
  };
  const meCryPos = getKnockback(frame);
  const meCryGhost = getKnockback(frame - 2);

  // Brief RGB chromatic split + bright hit flash on Banana Cat when slapped!
  const meSlapFilter =
    frame === 262 || frame === 268 || frame === 269
      ? "brightness(1.7) contrast(1.25) drop-shadow(-10px 0 0 rgba(255,30,60,0.85)) drop-shadow(10px 0 0 rgba(0,245,255,0.85))"
      : frame >= 270 && frame <= 274
        ? "drop-shadow(-8px 0 0 rgba(255,30,60,0.65)) drop-shadow(8px 0 0 rgba(0,245,255,0.65))"
        : undefined;

  // Mom approach & slide to desk
  const momApproachX = interpolate(frame, [228, 256], [800, 520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const momSlideToDeskX = interpolate(frame, [276, 296], [520, 305], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const momSlapX = frame < 276 ? momApproachX : momSlideToDeskX;

  const momSlapRot =
    frame >= 254 && frame < 262
      ? interpolate(frame, [254, 261], [0, 12], { extrapolateRight: "clamp" })
      : frame >= 262 && frame < 273
        ? interpolate(frame, [262, 264, 268, 272], [12, -14, -18, 0], {
            extrapolateRight: "clamp",
          })
        : 0;

  // Me peeks back in stunned from right edge (f316–f338)
  const meReturnX = interpolate(frame, [316, 338], [1260, 815], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.15)),
  });

  // ==================== BGM DYNAMIC VOLUME ====================
  const sneakyVolume = (f: number) => {
    if (f >= 256) return 0;
    if (f >= 130) return 0.09;
    if (f >= 75) return 0.14;
    return 0.24;
  };

  const elevatorVolume = (f: number) => {
    return interpolate(f, [0, 12, 85, 105], [0, 0.28, 0.28, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#111111", overflow: "hidden" }}>
      {/* Dynamic Camera Rig Wrapper */}
      <AbsoluteFill
        style={{
          transform: `translate(${cameraPanX + stageShakeX}px, ${cameraPanY + stageShakeY}px) scale(${cameraScale}) rotate(${cameraRot}deg)`,
          transformOrigin: "50% 54%",
        }}
      >
        {/* 1. Locked-off bedroom stage background */}
        <Img
          src={STAGE_ASSETS.bedroom}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* 2. Golden heavenly spotlight + reveal aura behind found charger (f312–f510) */}
        <Sequence from={312} durationInFrames={198} layout="none">
          <GoldenRevealAura x={chargerX} y={chargerY} size={440} />
        </Sequence>

        {/* 3. Phone Charger Prop — naturally planted on oak desk, then pops up gloriously */}
        <div
          style={{
            position: "absolute",
            left: chargerX,
            top: chargerY,
            width: 108,
            height: 96,
            transform: `translate(-50%, -50%) scale(${chargerScale}) rotate(${chargerRot}deg)`,
            zIndex: frame >= 312 ? 32 : 12,
            filter:
              frame >= 312
                ? "drop-shadow(0 0 24px rgba(255, 224, 90, 0.98)) drop-shadow(0 12px 18px rgba(0,0,0,0.35))"
                : "drop-shadow(0 8px 10px rgba(0,0,0,0.32))",
            pointerEvents: "none",
          }}
        >
          <Img
            src={PROP_ASSETS.phoneCharger}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>

        {/* Subtle sparkle glint on desk charger in Act 2a */}
        {glintOpacity > 0 ? (
          <svg
            viewBox="0 0 60 60"
            width={76}
            height={76}
            style={{
              position: "absolute",
              left: chargerDeskX + 34,
              top: chargerDeskY - 28,
              transform: `translate(-50%, -50%) rotate(${glintRot}deg)`,
              opacity: glintOpacity,
              zIndex: 18,
              pointerEvents: "none",
            }}
          >
            <path
              d="M30 0 L35 25 L60 30 L35 35 L30 60 L25 35 L0 30 L25 25 Z"
              fill="#fffbe0"
              stroke="#ffb703"
              strokeWidth="2"
            />
          </svg>
        ) : null}

        {/* ==================== ACTORS & SCENE EFFECTS ==================== */}

        {/* ACT 1a: Me searching confused + dust puffs + panic sweat drops (f000–f075) */}
        <Sequence durationInFrames={75} layout="none">
          <PacingDustPuffs x={meSearchX} y={1595} />
          <CatActor
            memeId="cat_huh"
            x={meSearchX}
            y={1595}
            height={420}
            flipX={meSearchFlip}
            label="Me:"
            zIndex={22}
          />
          <FloatingQuestionMarks x={meSearchX} y={1160} />
        </Sequence>

        {/* Growing blue tear puddle beneath Banana Cat (f085–f272) */}
        <Sequence from={85} durationInFrames={187} layout="none">
          <TearPuddle x={275} y={1598} />
        </Sequence>

        {/* Motion-trail ghost echo behind Banana Cat during violent knockback (f269–f275) */}
        {frame >= 269 && frame < 275 ? (
          <Sequence from={75} durationInFrames={200} layout="none">
            <CatActor
              memeId="cat_banana_crying"
              x={meCryGhost.x}
              y={meCryGhost.y}
              height={455}
              rotation={meCryGhost.rot}
              opacity={0.34}
              showShadow={false}
              popIn={false}
              filter="blur(2px) brightness(1.3)"
              zIndex={21}
            />
          </Sequence>
        ) : null}

        {/* ACT 1b–3: Me crying Banana Cat -> slapped flying off-screen (f075–f275) */}
        <Sequence from={75} durationInFrames={200} layout="none">
          <CatActor
            memeId="cat_banana_crying"
            x={meCryPos.x}
            y={meCryPos.y}
            height={455}
            rotation={meCryPos.rot}
            label={frame < 268 ? "Me:" : undefined}
            filter={meSlapFilter}
            zIndex={22}
          />
        </Sequence>

        {/* ACT 1a–1b: Mom sitting bored flush against right frame edge (f000–f130) */}
        <Sequence durationInFrames={130} layout="none">
          <CatActor
            memeId="cat_sitting_bored"
            x={905}
            y={1595}
            height={480}
            label="Mom:"
            zIndex={20}
            popIn={false}
          />
        </Sequence>

        {/* ACT 2a: Mom hard-cuts to Mr. Fresh side-eye with bounce pop (f130–f175) */}
        <Sequence from={130} durationInFrames={45} layout="none">
          <CatActor
            memeId="cat_side_eye"
            x={805}
            y={1595}
            height={445}
            label="Mom:"
            zIndex={21}
          />
        </Sequence>

        {/* ACT 2b: Mom hard-cuts to shocked wide-eyed cat + MOM VISION target lock! (f175–f225) */}
        <Sequence from={175} durationInFrames={50} layout="none">
          <CatActor
            memeId="cat_shocked_eyes"
            x={805}
            y={1595}
            height={465}
            label="Mom:"
            zIndex={21}
          />
          <MomVisionReticle
            targetX={chargerDeskX}
            targetY={chargerDeskY}
            eyeX={790}
            eyeY={1375}
          />
        </Sequence>

        {/* ACT 3–4: Mom swaps to orange slapping cat, double-slaps Me, slides to desk (f225–f297) */}
        <Sequence from={225} durationInFrames={72} layout="none">
          <CatActor
            memeId="cat_slapping"
            x={momSlapX}
            y={1605}
            height={545}
            rotation={momSlapRot}
            playbackRate={1.25}
            label="Mom:"
            zIndex={26}
          />
        </Sequence>

        {/* Comic impact starbursts + shockwave rings + flying stars on Slap #1 & Slap #2 */}
        <Sequence from={262} durationInFrames={7} layout="none">
          <SlapImpactBurst x={365} y={1310} word="SLAP!" />
        </Sequence>
        <Sequence from={268} durationInFrames={11} layout="none">
          <SlapImpactBurst x={320} y={1280} heavy word="K.O.!" />
        </Sequence>

        {/* ACT 5: Role swap! Mom grabs charger at 2x speed (f297–f396) */}
        <Sequence from={297} durationInFrames={99} layout="none">
          <CatActor
            memeId="cat_standing_up"
            x={300}
            y={1595}
            height={540}
            playbackRate={2.0}
            label="Mom:"
            zIndex={23}
          />
        </Sequence>

        {/* ACT 5–6a: Me peeks back in from right edge stunned (f316–f445) */}
        <Sequence from={316} durationInFrames={129} layout="none">
          <CatActor
            memeId="cat_standing_curious"
            x={meReturnX}
            y={1600}
            height={530}
            label="Me:"
            zIndex={22}
            popIn={false}
          />
        </Sequence>

        {/* ACT 6b: Me hard-cuts to speechless "Huh?" staring in awe (f445–f510) */}
        <Sequence from={445} durationInFrames={65} layout="none">
          <CatActor
            memeId="cat_huh"
            x={805}
            y={1595}
            height={415}
            flipX
            label="Me:"
            zIndex={22}
          />
        </Sequence>

        {/* ACT 6: Mom hard-cuts to sassy black cat filing nails + confetti burst! (f396–f510) */}
        <Sequence from={396} durationInFrames={114} layout="none">
          <CatActor
            memeId="cat_filing_nails"
            x={315}
            y={1605}
            height={555}
            label="Mom:"
            zIndex={26}
          />
          <FlexConfettiBurst x={315} y={1080} />
        </Sequence>
      </AbsoluteFill>

      {/* Screen-space overlays (stay crisp outside camera transform) */}
      <DramaticVignette intensity={vignetteIntensity} />

      {/* 2-frame Anime Impact Flash + Radial Manga Speed Lines on Slap #2 (f268–f278) */}
      <Sequence from={268} durationInFrames={10} layout="none">
        <AnimeImpactOverlay />
      </Sequence>

      {/* Persistent Viral POV Two-Pill Header (stays rock-steady) */}
      <PovHeader
        topLine="POV:"
        title="When I look for my charger vs. Mom"
        watermark="@CatMemesStudio"
      />

      {/* ==================== AUDIO MIX ==================== */}

      {/* Act 1–3 Goofy sneaky searching BGM (stops dead at slap!) */}
      <Sequence durationInFrames={260} layout="none">
        <Audio src={AUDIO_ASSETS.bgmSneaky} volume={sneakyVolume} />
      </Sequence>

      {/* Act 1a: "Huh?" SFX cues */}
      <Sequence from={10} durationInFrames={45} layout="none">
        <Audio src={AUDIO_ASSETS.sfxHuh} volume={0.85} />
      </Sequence>
      <Sequence from={46} durationInFrames={30} layout="none">
        <Audio src={AUDIO_ASSETS.sfxHuh} volume={0.85} />
      </Sequence>

      {/* Act 1b–2a: Banana Cat Crying SFX */}
      <Sequence from={75} durationInFrames={100} layout="none">
        <Audio
          src={AUDIO_ASSETS.sfxBananaCry}
          volume={(f) =>
            interpolate(f, [0, 5, 60, 95], [0.75, 0.75, 0.45, 0.25], {
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Act 2a: Vine Boom on Mr. Fresh side-eye punch-in */}
      <Sequence from={130} durationInFrames={45} layout="none">
        <Audio src={AUDIO_ASSETS.sfxVineBoom} volume={0.95} />
      </Sequence>

      {/* Act 2b: Metal Gear "!" alert right on Mom Vision target lock -> Suspense violin sting */}
      <Sequence from={175} durationInFrames={45} layout="none">
        <Audio src={AUDIO_ASSETS.sfxAlert} volume={0.92} />
      </Sequence>
      <Sequence from={186} durationInFrames={60} layout="none">
        <Audio src={AUDIO_ASSETS.sfxSuspense} volume={0.75} />
      </Sequence>

      {/* Act 3: Double Slap SFX + Knockout Whoosh launch! */}
      <Sequence from={262} durationInFrames={20} layout="none">
        <Audio src={AUDIO_ASSETS.sfxSlap} volume={1.0} />
      </Sequence>
      <Sequence from={268} durationInFrames={22} layout="none">
        <Audio src={AUDIO_ASSETS.sfxSlap} volume={1.0} />
      </Sequence>
      <Sequence from={269} durationInFrames={28} layout="none">
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.85} />
      </Sequence>

      {/* Act 4 (f275–f296): INTENTIONAL 0.7s DEAD SILENCE CONTRAST! */}

      {/* Act 5: Magical sparkle reveal + subtle peek-in whoosh */}
      <Sequence from={310} durationInFrames={95} layout="none">
        <Audio src={AUDIO_ASSETS.sfxSparkle} volume={0.88} />
      </Sequence>
      <Sequence from={316} durationInFrames={25} layout="none">
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.42} />
      </Sequence>

      {/* Act 6: Classic "Woooow!" on black cat nail-filing flex + lighthearted outro */}
      <Sequence from={396} durationInFrames={105} layout="none">
        <Audio src={AUDIO_ASSETS.sfxWow} volume={0.95} />
      </Sequence>
      <Sequence from={405} durationInFrames={105} layout="none">
        <Audio src={AUDIO_ASSETS.bgmElevator} volume={elevatorVolume} />
      </Sequence>
    </AbsoluteFill>
  );
};
