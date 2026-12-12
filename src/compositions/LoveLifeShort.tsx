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
  GoldenRevealAura,
  TearPuddle,
} from "../components/ComicEffects";
import {
  ChatBubble,
  FloatingHearts,
  HeartbeatHud,
  LovestruckReticle,
  SadRainOverlay,
  ShatteringHeartImpact,
  SoulLeavingBody,
} from "../components/LoveEffects";
import { PovHeader } from "../components/PovHeader";

/**
 * Episode #2: "POV: My love life in 18 seconds"
 * 1080x1920 @ 30fps, 540 frames (18.0s)
 *
 * Beat Map:
 * - Act 1 (f000–f126): Confession — Me offers a red rose bouquet with hearts & romantic piano ("I really like you 💐"); Crush sits calmly.
 * - Act 2 (f126–f204): Awkward Silence — Music stops dead! Vine Boom punch-in on Crush (Mr. Fresh side-eye -> Huh?); Me sweats at 220 BPM.
 * - Act 3 (f204–f306): Friendzone Critical Hit — Crush files nails ("Aww, thanks BESTIE!! 😊").
 *       f222: Shattering heart + "-9999 HP EMOTIONAL DAMAGE!" + anime impact flash + manga speed lines + roses drop!
 *       f258–f280: 0.73s dead-silent grayscale freeze while a ghost cat soul floats up out of Me!
 * - Act 4 (f306–f402): Heartbreak Arc — Moody rain pours; Banana Cat sobs in tear puddle ("I'm DONE with love 😭") over Sad Violin.
 * - Act 5 (f402–f450): The 1-Second Fold — Rain vanishes! Cute bow kitten slides in waving ("hi 💕"); Me snaps to shocked eyes + 999 BPM Lovestruck Lock!
 * - Act 6 (f450–f540): Instant Fold Punchline — Me snatches roses right back up as Happy Happy Happy Cat ("NEVERMIND 😍") + mega heart/confetti explosion!
 */
export const LoveLifeShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ==================== DYNAMIC CAMERA RIG ====================
  // 1. Vine Boom punch-in on Crush side-eye (f126–f204)
  const vineZoom =
    frame >= 126 && frame < 204
      ? spring({
          frame: frame - 126,
          fps,
          config: { damping: 12, stiffness: 260 },
        })
      : 0;
  // 2. Pull back slightly for Friendzone reveal, then MASSIVE punch on f222 critical hit!
  const critPunch =
    frame >= 222 && frame < 240
      ? interpolate(frame, [222, 224, 239], [0, 0.11, 0.03], {
          extrapolateRight: "clamp",
        })
      : 0;
  // 3. Grayscale soul-leaving slow zoom (f258–f280)
  const soulZoom =
    frame >= 258 && frame < 280
      ? interpolate(frame, [258, 279], [0.02, 0.09], {
          extrapolateRight: "clamp",
        })
      : 0;
  // 4. Lovestruck snap zoom on "hi 💕" (f418–f450)
  const loveZoom =
    frame >= 418 && frame < 450
      ? spring({
          frame: frame - 418,
          fps,
          config: { damping: 11, stiffness: 250 },
        }) * 0.11
      : 0;
  // 5. Joyful bounce settle on Happy Fold (f450–f540)
  const happyZoom =
    frame >= 450
      ? spring({
          frame: frame - 450,
          fps,
          config: { damping: 14, stiffness: 140 },
        }) * 0.04
      : 0;

  const shakePad = frame >= 222 && frame < 238 ? 0.04 : 0;
  const cameraScale =
    1 + vineZoom * 0.1 + critPunch + soulZoom + loveZoom + happyZoom + shakePad;

  const cameraPanX =
    vineZoom * -35 + (frame >= 258 && frame < 280 ? 35 : 0) + loveZoom * 80;
  const cameraPanY =
    vineZoom * -20 + (frame >= 258 && frame < 280 ? -25 : 0);

  // Impact shakes
  const vineJitter =
    frame >= 126 && frame < 133
      ? Math.sin((frame - 126) * 3.8) * (1 - (frame - 126) / 7) * 9
      : 0;
  const critShake =
    frame >= 222 && frame < 236
      ? Math.sin((frame - 222) * 3.5) * (1 - (frame - 222) / 14) * 30
      : 0;
  const cameraRot =
    frame >= 222 && frame < 234
      ? Math.sin((frame - 222) * 2.1) * (1 - (frame - 222) / 12) * -3.0
      : 0;

  const stageShakeX = vineJitter + critShake;
  const stageShakeY = (vineJitter + critShake) * 0.45;

  // Grayscale freeze during dead-silent soul-leaving beat (f258–f280)
  const isGrayscaleFreeze = frame >= 258 && frame < 280;

  // Dramatic vignette during awkward silence & critical hit
  const vignetteIntensity =
    frame >= 126 && frame < 204
      ? interpolate(frame, [126, 134, 198, 204], [0, 0.58, 0.58, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : isGrayscaleFreeze
        ? 0.72
        : 0;

  // ==================== RED ROSE BOUQUET CHOREOGRAPHY ====================
  // Held proudly by Me (f000–f221), drops & tumbles onto cobblestones on f222 critical hit,
  // lies sadly on ground during rain (f238–f449), then SNATCHES RIGHT BACK UP at f450!
  const roseOfferBob = Math.sin(frame * 0.16) * 8;
  const roseDropProg = interpolate(frame, [222, 238], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bounce,
  });
  const rosePickupSpring =
    frame >= 450
      ? spring({
          frame: frame - 450,
          fps,
          config: { damping: 9, stiffness: 220 },
        })
      : 0;

  let roseX = 435;
  let roseY = 1365 + roseOfferBob;
  let roseRot = 14 + Math.sin(frame * 0.16) * 5;
  let roseScale = 1;

  if (frame >= 222 && frame < 450) {
    roseX = interpolate(roseDropProg, [0, 1], [435, 485]);
    roseY = interpolate(roseDropProg, [0, 1], [1365, 1600]);
    roseRot = interpolate(roseDropProg, [0, 1], [14, 78]);
    roseScale = 0.88;
  } else if (frame >= 450) {
    const jumpBob = Math.abs(Math.sin((frame - 450) * 0.42)) * -32;
    roseX = interpolate(rosePickupSpring, [0, 1], [485, 455]);
    roseY = interpolate(rosePickupSpring, [0, 1], [1600, 1340]) + jumpBob;
    roseRot =
      interpolate(rosePickupSpring, [0, 1], [78, 18]) +
      Math.sin((frame - 450) * 0.4) * 10;
    roseScale = interpolate(rosePickupSpring, [0, 1], [0.88, 1.1]);
  }

  // ==================== ACTOR KINEMATICS ====================
  // Me recoils backward on f222 critical hit
  const meCritRecoilX =
    frame >= 222 && frame < 306
      ? interpolate(frame, [222, 228], [285, 225], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 285;
  const meCritFilter =
    frame >= 222 && frame <= 226
      ? "brightness(1.75) contrast(1.25) drop-shadow(-10px 0 0 rgba(255,30,80,0.88)) drop-shadow(10px 0 0 rgba(0,245,255,0.88))"
      : undefined;

  // Crush casually slides off-screen right after friendzoning (f280–f305)
  const crushExitX = interpolate(frame, [280, 305], [815, 1320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  // Cute new crush slides cheerfully in from right edge (f402–f420)
  const cuteEnterX = interpolate(frame, [402, 420], [1320, 795], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.15)),
  });

  // ==================== BGM DYNAMIC VOLUME ====================
  const romanticVol = (f: number) =>
    interpolate(f, [0, 10, 118, 126], [0, 0.34, 0.34, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const happyVol = (f: number) =>
    interpolate(f, [0, 5, 75, 90], [0.88, 0.88, 0.85, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#111111", overflow: "hidden" }}>
      {/* Dynamic Camera Rig Wrapper */}
      <AbsoluteFill
        style={{
          transform: `translate(${cameraPanX + stageShakeX}px, ${cameraPanY + stageShakeY}px) scale(${cameraScale}) rotate(${cameraRot}deg)`,
          transformOrigin: "50% 56%",
          filter: isGrayscaleFreeze
            ? "grayscale(1) contrast(1.16) brightness(0.92)"
            : undefined,
        }}
      >
        {/* 1. Golden-hour European cafe patio stage */}
        <Img
          src={STAGE_ASSETS.cafe}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* Warm golden sunbeam aura behind Me on the joyful Act 6 fold (f450–f540) */}
        <Sequence from={450} durationInFrames={90} layout="none">
          <GoldenRevealAura x={315} y={1310} size={500} />
        </Sequence>

        {/* ==================== ACTORS ==================== */}

        {/* ACT 1a: Me confessing nervously (f000–f068) */}
        <Sequence durationInFrames={68} layout="none">
          <CatActor
            memeId="cat_talking"
            x={132}
            y={1635}
            height={475}
            label="Me:"
            zIndex={22}
          />
          <FloatingHearts x={230} y={1200} />
        </Sequence>

        {/* ACT 1b: Me excited holding roses (f068–f126) */}
        <Sequence from={68} durationInFrames={58} layout="none">
          <CatActor
            memeId="cat_happy"
            x={285}
            y={1635}
            height={475}
            label="Me:"
            zIndex={22}
          />
          <FloatingHearts x={300} y={1180} />
        </Sequence>

        {/* Me's confession speech bubble (f016–f124) */}
        <Sequence from={16} durationInFrames={108} layout="none">
          <ChatBubble
            text="I really like you 💐"
            x={335}
            y={1095}
            tailSide="left"
            bgColor="#fff0f5"
            borderColor="#ff2e88"
          />
        </Sequence>

        {/* ACT 1: Crush sitting calmly listening (f000–f126) */}
        <Sequence durationInFrames={126} layout="none">
          <CatActor
            memeId="cat_sitting"
            x={805}
            y={1635}
            height={440}
            label="Crush:"
            zIndex={20}
            popIn={false}
          />
        </Sequence>

        {/* ACT 2a: Crush hard-cuts to Mr. Fresh side-eye (f126–f164) */}
        <Sequence from={126} durationInFrames={38} layout="none">
          <CatActor
            memeId="cat_side_eye"
            x={805}
            y={1635}
            height={455}
            label="Crush:"
            zIndex={21}
          />
        </Sequence>

        {/* ACT 2b: Crush hard-cuts to confused "Huh?" (f164–f204) */}
        <Sequence from={164} durationInFrames={40} layout="none">
          <CatActor
            memeId="cat_huh"
            x={800}
            y={1635}
            height={430}
            flipX
            trimBefore={3}
            label="Crush:"
            zIndex={21}
          />
        </Sequence>

        {/* ACT 2: Me sweating bullets standing curious + live 220 BPM EKG HUD (f126–f222) */}
        <Sequence from={126} durationInFrames={96} layout="none">
          <CatActor
            memeId="cat_standing_curious"
            x={285}
            y={1635}
            height={510}
            flipX
            label="Me:"
            zIndex={22}
          />
          <HeartbeatHud x={290} y={1045} bpm={220} accent="#ff2d55" />
        </Sequence>

        {/* ACT 3: Crush completely unbothered filing nails + "BESTIE" bomb (f204–f306) */}
        <Sequence from={204} durationInFrames={102} layout="none">
          <CatActor
            memeId="cat_filing_nails"
            x={crushExitX}
            y={1640}
            height={535}
            label={frame < 282 ? "Crush:" : undefined}
            zIndex={24}
          />
        </Sequence>
        <Sequence from={210} durationInFrames={72} layout="none">
          <ChatBubble
            text="Aww, thanks BESTIE!! 😊"
            x={735}
            y={1060}
            tailSide="right"
            bgColor="#ffffff"
            borderColor="#111111"
          />
        </Sequence>

        {/* ACT 3: Me takes Emotional Damage critical hit (f222–f306) */}
        <Sequence from={222} durationInFrames={84} layout="none">
          <CatActor
            memeId="cat_screaming"
            x={meCritRecoilX}
            y={1635}
            height={465}
            filter={meCritFilter}
            label="Me:"
            zIndex={23}
          />
        </Sequence>

        {/* Giant Shattering Heart + "-9999 HP EMOTIONAL DAMAGE!" (f222–f256) */}
        <Sequence from={222} durationInFrames={34} layout="none">
          <ShatteringHeartImpact x={340} y={1285} />
        </Sequence>

        {/* Dead-silent Grayscale Soul Leaving Body (f258–f280) */}
        <Sequence from={258} durationInFrames={22} layout="none">
          <SoulLeavingBody x={240} y={1280} />
        </Sequence>

        {/* ACT 4: Rainy Heartbreak Arc — Banana Cat + Tear Puddle (f306–f418) */}
        <Sequence from={306} durationInFrames={112} layout="none">
          <TearPuddle x={285} y={1638} />
          <CatActor
            memeId="cat_banana_crying"
            x={285}
            y={1635}
            height={475}
            label="Me:"
            zIndex={22}
          />
        </Sequence>
        <Sequence from={314} durationInFrames={86} layout="none">
          <ChatBubble
            text="I'm DONE with love 😭"
            x={340}
            y={1105}
            tailSide="left"
            bgColor="#e6f2ff"
            borderColor="#2563eb"
          />
        </Sequence>

        {/* Moody Blue Rain Overlay during Heartbreak (f306–f402) */}
        <Sequence from={306} durationInFrames={96} layout="none">
          <SadRainOverlay />
        </Sequence>

        {/* ACT 5–6: Cute Bow Kitten slides in waving ("hi 💕") (f402–f540) */}
        <Sequence from={402} durationInFrames={138} layout="none">
          <CatActor
            memeId="cat_wiping"
            x={cuteEnterX}
            y={1625}
            height={435}
            label="Someone Cute:"
            zIndex={23}
            popIn={false}
          />
        </Sequence>
        <Sequence from={412} durationInFrames={128} layout="none">
          <ChatBubble
            text="hi 💕"
            x={795}
            y={1145}
            tailSide="right"
            bgColor="#fff0f6"
            borderColor="#ff2e88"
            fontSize={44}
          />
        </Sequence>

        {/* ACT 5b: Me snaps to Shocked Wide Eyes + 999 BPM Lovestruck Lock (f418–f450) */}
        <Sequence from={418} durationInFrames={32} layout="none">
          <CatActor
            memeId="cat_shocked_eyes"
            x={290}
            y={1635}
            height={480}
            label="Me:"
            zIndex={24}
          />
          <HeartbeatHud x={295} y={1040} bpm={999} accent="#ff2e88" />
          <LovestruckReticle
            targetX={795}
            targetY={1395}
            eyeX={310}
            eyeY={1405}
          />
        </Sequence>

        {/* ACT 6: INSTANT FOLD! Happy Happy Happy Cat jumping + mega hearts + confetti (f450–f540) */}
        <Sequence from={450} durationInFrames={90} layout="none">
          <CatActor
            memeId="cat_happy"
            x={295}
            y={1635}
            height={490}
            playbackRate={1.35}
            label="Me:"
            zIndex={26}
          />
          <FloatingHearts x={320} y={1200} intense />
          <FlexConfettiBurst x={340} y={1140} />
          <FlexConfettiBurst x={740} y={1160} />
          <ChatBubble
            text="NEVERMIND 😍"
            x={330}
            y={1085}
            tailSide="left"
            bgColor="#ffe600"
            borderColor="#111111"
            fontSize={42}
          />
        </Sequence>

        {/* RED ROSE BOUQUET PROP — held -> dropped on critical hit -> snatched right back up! */}
        <div
          style={{
            position: "absolute",
            left: roseX,
            top: roseY,
            width: 210,
            height: 278,
            transform: `translate(-50%, -50%) scale(${roseScale}) rotate(${roseRot}deg)`,
            zIndex: frame >= 222 && frame < 450 ? 20 : 28,
            filter:
              frame >= 450
                ? "drop-shadow(0 0 18px rgba(255, 80, 140, 0.8)) drop-shadow(0 10px 14px rgba(0,0,0,0.35))"
                : "drop-shadow(0 10px 14px rgba(0,0,0,0.35))",
            pointerEvents: "none",
          }}
        >
          <Img
            src={PROP_ASSETS.roseBouquet}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      </AbsoluteFill>

      {/* Screen-space overlays */}
      <DramaticVignette intensity={vignetteIntensity} />

      {/* 2-frame Anime Impact Flash + Radial Manga Speed Lines on Friendzone Hit (f222–f232) */}
      <Sequence from={222} durationInFrames={10} layout="none">
        <AnimeImpactOverlay />
      </Sequence>

      {/* Persistent Two-Pill Viral POV Header */}
      <PovHeader
        topLine="POV:"
        title="My love life in 18 seconds"
        watermark="@CatMemesStudio"
      />

      {/* ==================== AUDIO MIX ==================== */}

      {/* Act 1: Dreamy romantic piano BGM + bubble pop */}
      <Sequence durationInFrames={126} layout="none">
        <Audio src={AUDIO_ASSETS.bgmRomantic} volume={romanticVol} />
      </Sequence>
      <Sequence from={16} durationInFrames={20} layout="none">
        <Audio src={AUDIO_ASSETS.sfxPop} volume={0.85} />
      </Sequence>

      {/* Act 2: Vine Boom on side-eye + fast heartbeat + "Huh?" */}
      <Sequence from={126} durationInFrames={42} layout="none">
        <Audio src={AUDIO_ASSETS.sfxVineBoom} volume={0.95} />
      </Sequence>
      <Sequence from={132} durationInFrames={72} layout="none">
        <Audio src={AUDIO_ASSETS.sfxHeartbeat} volume={0.75} />
      </Sequence>
      <Sequence from={164} durationInFrames={40} layout="none">
        <Audio src={AUDIO_ASSETS.sfxHuh} volume={0.88} />
      </Sequence>

      {/* Act 3: "BESTIE" pop -> Glass Shatter + Vine Boom Critical Hit! */}
      <Sequence from={210} durationInFrames={18} layout="none">
        <Audio src={AUDIO_ASSETS.sfxPop} volume={0.85} />
      </Sequence>
      <Sequence from={222} durationInFrames={36} layout="none">
        <Audio src={AUDIO_ASSETS.sfxShatter} volume={1.0} />
      </Sequence>
      <Sequence from={222} durationInFrames={34} layout="none">
        <Audio src={AUDIO_ASSETS.sfxVineBoom} volume={0.85} />
      </Sequence>

      {/* f258–f280: INTENTIONAL 0.73s DEAD SILENCE GRAYSCALE SOUL-LEAVING FREEZE! */}

      {/* Crush casual exit whoosh */}
      <Sequence from={282} durationInFrames={24} layout="none">
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.48} />
      </Sequence>

      {/* Act 4: Iconic Sad Violin + Banana Cat Crying in the rain */}
      <Sequence from={306} durationInFrames={96} layout="none">
        <Audio src={AUDIO_ASSETS.sfxSadViolin} volume={0.62} />
      </Sequence>
      <Sequence from={312} durationInFrames={90} layout="none">
        <Audio src={AUDIO_ASSETS.sfxBananaCry} volume={0.68} />
      </Sequence>

      {/* Act 5: Cute kitten enter whoosh + "hi 💕" pop + Metal Gear "!" alert */}
      <Sequence from={402} durationInFrames={22} layout="none">
        <Audio src={AUDIO_ASSETS.sfxWhoosh} volume={0.55} />
      </Sequence>
      <Sequence from={412} durationInFrames={20} layout="none">
        <Audio src={AUDIO_ASSETS.sfxPop} volume={0.95} />
      </Sequence>
      <Sequence from={418} durationInFrames={34} layout="none">
        <Audio src={AUDIO_ASSETS.sfxAlert} volume={0.95} />
      </Sequence>

      {/* Act 6: Instant Fold — Happy Happy Happy Cat song + Sparkle burst! */}
      <Sequence from={450} durationInFrames={90} layout="none">
        <Audio src={AUDIO_ASSETS.sfxHappyCat} volume={happyVol} />
      </Sequence>
      <Sequence from={450} durationInFrames={65} layout="none">
        <Audio src={AUDIO_ASSETS.sfxSparkle} volume={0.55} />
      </Sequence>
    </AbsoluteFill>
  );
};
