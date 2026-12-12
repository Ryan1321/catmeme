import { staticFile } from "remotion";

export const STAGE_ASSETS = {
  bedroom: staticFile("assets/stages/bedroom_stage.jpg"),
  cafe: staticFile("assets/stages/cafe_stage.jpg"),
  homeWarm: staticFile("assets/stages/home_warm.jpg"),
  cityNight: staticFile("assets/stages/city_night.jpg"),
  homeEvening: staticFile("assets/stages/home_evening.jpg"),
  manilaAlley: staticFile("assets/stages/manila_alley.jpg"),
  phHome: staticFile("assets/stages/ph_home.jpg"),
  manilaSunset: staticFile("assets/stages/manila_sunset.jpg"),
  realNightOffice: staticFile("assets/stages/real_night_office.jpg"),
  realSunsetField: staticFile("assets/stages/real_sunset_field.jpg"),
} as const;

export const PROP_ASSETS = {
  phoneCharger: staticFile("assets/props/phone_charger.png"),
  roseBouquet: staticFile("assets/props/rose_bouquet.png"),
} as const;

export const CLIP_ASSETS = {
  hernandoRealReveal: staticFile("assets/clips/hernando_real_reveal.mp4"),
} as const;

export const AUDIO_ASSETS = {
  bgmSneaky: staticFile("assets/audio/bgm_sneaky.mp3"),
  bgmElevator: staticFile("assets/audio/bgm_elevator.mp3"),
  bgmRomantic: staticFile("assets/audio/bgm_romantic.mp3"),
  bgmChasingLetDown: staticFile("assets/audio/bgm_chasing_letdown.mp3"),
  bgmChasingHernando: staticFile("assets/audio/bgm_chasing_hernando.mp3"),
  bgmTouchOfCare: staticFile("assets/audio/bgm_touch_of_care.mp3"),
  bgmIdea10: staticFile("assets/audio/bgm_idea10.mp3"),
  sfxHuh: staticFile("assets/audio/sfx_huh.mp3"),
  sfxBananaCry: staticFile("assets/audio/sfx_banana_cry.mp3"),
  sfxVineBoom: staticFile("assets/audio/sfx_vine_boom.mp3"),
  sfxSuspense: staticFile("assets/audio/sfx_suspense.mp3"),
  sfxAlert: staticFile("assets/audio/sfx_alert.mp3"),
  sfxSlap: staticFile("assets/audio/sfx_slap.mp3"),
  sfxWhoosh: staticFile("assets/audio/sfx_whoosh.mp3"),
  sfxSparkle: staticFile("assets/audio/sfx_sparkle.mp3"),
  sfxWow: staticFile("assets/audio/sfx_wow.mp3"),
  sfxSadViolin: staticFile("assets/audio/sfx_sad_violin.mp3"),
  sfxShatter: staticFile("assets/audio/sfx_shatter.mp3"),
  sfxHeartbeat: staticFile("assets/audio/sfx_heartbeat.mp3"),
  sfxPop: staticFile("assets/audio/sfx_pop.mp3"),
  sfxHappyCat: staticFile("assets/audio/sfx_happy_cat.mp3"),
} as const;
