import { staticFile } from "remotion";

export interface AnimalMemeAsset {
  id: string;
  src: string;
  width: number;
  height: number;
  fps: number;
  durationInSeconds: number;
  tags: readonly string[];
}

export const DOG_MEMES = {
  dog_angry: {
    id: "dog_angry",
    src: staticFile("assets/dogs/dog_angry.webm"),
    width: 342,
    height: 532,
    fps: 30,
    durationInSeconds: 5.23,
    tags: ["angry", "rough", "hernando"],
  },
  dog_crying: {
    id: "dog_crying",
    src: staticFile("assets/dogs/dog_crying.webm"),
    width: 434,
    height: 574,
    fps: 30,
    durationInSeconds: 3.5,
    tags: ["crying", "golden", "emotional", "hernando"],
  },
  dog_little_sad: {
    id: "dog_little_sad",
    src: staticFile("assets/dogs/dog_little_sad.webm"),
    width: 512,
    height: 676,
    fps: 30,
    durationInSeconds: 10.83,
    tags: ["puppy", "sad", "abandoned", "rhyz"],
  },
  dog_tired: {
    id: "dog_tired",
    src: staticFile("assets/dogs/dog_tired.webm"),
    width: 618,
    height: 720,
    fps: 30,
    durationInSeconds: 6.33,
    tags: ["tired", "working", "struggle", "hernando"],
  },
  dog_sad_still: {
    id: "dog_sad_still",
    src: staticFile("assets/dogs/dog_sad_still.webm"),
    width: 1280,
    height: 720,
    fps: 30,
    durationInSeconds: 6.1,
    tags: ["sad", "reflective", "teary"],
  },
  dog_smiling: {
    id: "dog_smiling",
    src: staticFile("assets/dogs/dog_smiling.webm"),
    width: 420,
    height: 480,
    fps: 30,
    durationInSeconds: 4.6,
    tags: ["smiling", "peaceful", "reformed", "hernando"],
  },
  dog_laughing_happy: {
    id: "dog_laughing_happy",
    src: staticFile("assets/dogs/dog_laughing_happy.webm"),
    width: 430,
    height: 694,
    fps: 30,
    durationInSeconds: 9.77,
    tags: ["happy", "joyful", "puppy", "rhyz"],
  },
  dog_dancing: {
    id: "dog_dancing",
    src: staticFile("assets/dogs/dog_dancing.webm"),
    width: 420,
    height: 504,
    fps: 30,
    durationInSeconds: 11.6,
    tags: ["dancing", "joyful"],
  },
} as const;

export type DogMemeId = keyof typeof DOG_MEMES;
