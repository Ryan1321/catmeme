import { staticFile } from "remotion";

export interface CatMemeAsset {
  id: CatMemeId;
  src: string;
  width: number;
  height: number;
  fps: number;
  durationInSeconds: number;
  tags: readonly string[];
}

export const CAT_MEMES = {
  cat_filing_nails: {
    id: "cat_filing_nails",
    src: staticFile("assets/cats/cat_filing_nails.webm"),
    width: 482,
    height: 688,
    fps: 30,
    durationInSeconds: 14.658,
    tags: ["flex", "sassy", "mom", "unbothered"],
  },
  cat_shocked_eyes: {
    id: "cat_shocked_eyes",
    src: staticFile("assets/cats/cat_shocked_eyes.webm"),
    width: 592,
    height: 652,
    fps: 30,
    durationInSeconds: 8.436,
    tags: ["shocked", "wide-eyes", "suspicious", "mom"],
  },
  cat_slapping: {
    id: "cat_slapping",
    src: staticFile("assets/cats/cat_slapping.webm"),
    width: 392,
    height: 668,
    fps: 30,
    durationInSeconds: 7.088,
    tags: ["slap", "angry", "hit", "mom"],
  },
  cat_wiping: {
    id: "cat_wiping",
    src: staticFile("assets/cats/cat_wiping.webm"),
    width: 740,
    height: 634,
    fps: 30,
    durationInSeconds: 7.368,
    tags: ["washing", "cleaning", "wiping", "chores"],
  },
  cat_standing_up: {
    id: "cat_standing_up",
    src: staticFile("assets/cats/cat_standing_up.webm"),
    width: 214,
    height: 486,
    fps: 30,
    durationInSeconds: 10.008,
    tags: ["standing", "watching", "curious"],
  },
  cat_standing_curious: {
    id: "cat_standing_curious",
    src: staticFile("assets/cats/cat_standing_curious.webm"),
    width: 242,
    height: 564,
    fps: 30,
    durationInSeconds: 9.156,
    tags: ["standing", "curious", "amazed", "me"],
  },
  cat_sitting: {
    id: "cat_sitting",
    src: staticFile("assets/cats/cat_sitting.webm"),
    width: 336,
    height: 398,
    fps: 30,
    durationInSeconds: 8.924,
    tags: ["sitting", "calm", "waiting", "watching"],
  },
  cat_sitting_bored: {
    id: "cat_sitting_bored",
    src: staticFile("assets/cats/cat_sitting_bored.webm"),
    width: 530,
    height: 718,
    fps: 30,
    durationInSeconds: 12.987,
    tags: ["bored", "judging", "sitting", "mom"],
  },
  cat_staring: {
    id: "cat_staring",
    src: staticFile("assets/cats/cat_staring.webm"),
    width: 780,
    height: 720,
    fps: 30,
    durationInSeconds: 6.578,
    tags: ["staring", "judging", "arguing", "unbothered"],
  },
  cat_side_eye: {
    id: "cat_side_eye",
    src: staticFile("assets/cats/cat_side_eye.webm"),
    width: 630,
    height: 624,
    fps: 30,
    durationInSeconds: 7.898,
    tags: ["side-eye", "suspicious", "mr-fresh", "judging"],
  },
  cat_huh: {
    id: "cat_huh",
    src: staticFile("assets/cats/cat_huh.webm"),
    width: 820,
    height: 556,
    fps: 30,
    durationInSeconds: 7.228,
    tags: ["huh", "confused", "question"],
  },
  cat_happy: {
    id: "cat_happy",
    src: staticFile("assets/cats/cat_happy.webm"),
    width: 514,
    height: 644,
    fps: 29.97,
    durationInSeconds: 7.113,
    tags: ["happy", "jumping", "excited"],
  },
  cat_banana_crying: {
    id: "cat_banana_crying",
    src: staticFile("assets/cats/cat_banana_crying.webm"),
    width: 650,
    height: 628,
    fps: 6,
    durationInSeconds: 12.078,
    tags: ["crying", "banana", "sad"],
  },
  cat_talking: {
    id: "cat_talking",
    src: staticFile("assets/cats/cat_talking.webm"),
    width: 394,
    height: 714,
    fps: 30,
    durationInSeconds: 13.008,
    tags: ["talking", "peeking", "asking"],
  },
  cat_laughing: {
    id: "cat_laughing",
    src: staticFile("assets/cats/cat_laughing.webm"),
    width: 816,
    height: 720,
    fps: 30,
    durationInSeconds: 3.133,
    tags: ["laughing", "mocking", "funny"],
  },
  cat_screaming: {
    id: "cat_screaming",
    src: staticFile("assets/cats/cat_screaming.webm"),
    width: 652,
    height: 586,
    fps: 30,
    durationInSeconds: 5.186,
    tags: ["screaming", "panic", "dramatic"],
  },
  cat_spinning_oiia: {
    id: "cat_spinning_oiia",
    src: staticFile("assets/cats/cat_spinning_oiia.webm"),
    width: 350,
    height: 358,
    fps: 30,
    durationInSeconds: 6.158,
    tags: ["spinning", "oiia", "chaotic"],
  },
} as const;

export type CatMemeId = keyof typeof CAT_MEMES;

export const CAT_MEME_LIST: readonly CatMemeAsset[] = Object.values(CAT_MEMES);
