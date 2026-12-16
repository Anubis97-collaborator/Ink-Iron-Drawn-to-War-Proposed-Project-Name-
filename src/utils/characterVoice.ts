import { deckScore } from "./deckScore";
import { newsreelAudio } from "./newsreelAudio";
import { theaterSfx } from "./theaterSfx";

export interface CharacterVoicePreset {
  id: string;
  branchId: string;
  name: string;
  actor: string;
  quote: string;
  badge: string;
  voiceUrl: string;
}

const BASE_URL =
  typeof import.meta !== "undefined" && import.meta.env?.BASE_URL
    ? import.meta.env.BASE_URL
    : "/";
const VOICES_DIR = `${BASE_URL}assets/audio/voices`;

export const CHARACTER_VOICES: Record<string, CharacterVoicePreset> = {
  usn: {
    id: "usn",
    branchId: "usn",
    name: "Seaman Donald Duck",
    actor: "Clarence E. Nash Profile (1941–1945)",
    quote:
      "Aw, phooey! Battle stations on deck, ya knuckleheads! Those Zeroes are droppin' torpedoes right down the smokestack! Doggone it, man the guns!",
    badge: "USN DECK CALL",
    voiceUrl: `${VOICES_DIR}/usn.mp3`,
  },
  cv6: {
    id: "cv6",
    branchId: "cv6",
    name: "Capt. Panchito Pistoles",
    actor: "José Oliveira / Joaquin Garay Profile",
    quote:
      "Ay-ay-ay-ay! ¡Caramba, amigos! Swing down out of the sun! Let 'em taste our fifty-caliber guns over Leyte Gulf! Yee-haw!",
    badge: "CARRIER WING",
    voiceUrl: `${VOICES_DIR}/cv6.mp3`,
  },
  "1st_mar": {
    id: "1st_mar",
    branchId: "1st_mar",
    name: "MSgt. Bugs Bunny",
    actor: "Mel Blanc Profile (USMC Frogskin)",
    quote:
      "Nyeaaah, what's up, Mac? Tell Tojo we brought fresh carrots straight to Shuri Castle! Heh-heh, ain't I a stinker?",
    badge: "POINT MAN",
    voiceUrl: `${VOICES_DIR}/1st_mar.mp3`,
  },
  "9th_inf": {
    id: "9th_inf",
    branchId: "9th_inf",
    name: "Zé, Mickey, Mortimer & Daffy",
    actor: "José Oliveira & Mel Blanc Squad Profile",
    quote:
      "Ei, amigos! Enemy armor at the crossroads—keep low! / Gosh, fellas! Pour in that B-A-R crossfire! / You're despicable! Get that 105mm howlin', boys!",
    badge: "SQUAD COMMS",
    voiceUrl: `${VOICES_DIR}/9th_inf.mp3`,
  },
  "2nd_armd": {
    id: "2nd_armd",
    branchId: "2nd_armd",
    name: "Sgt. Goofy",
    actor: "Pinto Colvig Profile (Hell on Wheels)",
    quote:
      "Ah-hyuk! Gawrsh, boys! Full throttle right through that hedgerow! Patton's Thunder Run ain't stoppin' for nobody!",
    badge: "ARMORED SPEARHEAD",
    voiceUrl: `${VOICES_DIR}/2nd_armd.mp3`,
  },
  "8th_af": {
    id: "8th_af",
    branchId: "8th_af",
    name: "Capt. Porky Pig",
    actor: "Mel Blanc Profile (8th Air Force)",
    quote:
      "B-b-b-bogies at twelve o'clock high! Everybody dive-bomb the freight yards and clear the skies over Berlin!",
    badge: "ESCORT SWEEP",
    voiceUrl: `${VOICES_DIR}/8th_af.mp3`,
  },
};

export function getCharacterVoicePreset(branchId: string): CharacterVoicePreset | undefined {
  return CHARACTER_VOICES[branchId];
}

export function listCharacterVoiceIds(): string[] {
  return Object.keys(CHARACTER_VOICES);
}

type VoiceListener = (activeId: string | null) => void;

class CharacterVoiceEngine {
  private activeId: string | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private listeners = new Set<VoiceListener>();

  getActiveId(): string | null {
    return this.activeId;
  }

  subscribe(cb: VoiceListener): () => void {
    this.listeners.add(cb);
    cb(this.activeId);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private emit() {
    this.listeners.forEach((cb) => cb(this.activeId));
  }

  stop() {
    const hadActive = this.activeId !== null || this.audioEl !== null;
    this.activeId = null;
    if (this.audioEl) {
      try {
        this.audioEl.pause();
        this.audioEl.removeAttribute("src");
        this.audioEl.load();
      } catch {
        // ignore teardown errors
      }
      this.audioEl = null;
    }
    deckScore.setDucked("character-voice", false);
    if (hadActive) {
      this.emit();
    }
  }

  play(preset: CharacterVoicePreset) {
    if (this.activeId === preset.id) {
      this.stop();
      return;
    }

    this.stop();
    this.activeId = preset.id;
    this.emit();

    theaterSfx.stopAll();
    newsreelAudio.stop();
    deckScore.setDucked("character-voice", true);

    if (typeof Audio === "undefined") {
      return;
    }

    const audio = new Audio(preset.voiceUrl);
    audio.preload = "auto";
    audio.volume = 0.96;
    this.audioEl = audio;

    audio.addEventListener("ended", () => {
      if (this.activeId === preset.id) {
        this.stop();
      }
    });

    audio.addEventListener("error", () => {
      if (this.activeId === preset.id) {
        this.stop();
      }
    });

    audio.play().catch(() => {
      if (this.activeId === preset.id) {
        this.stop();
      }
    });
  }
}

export const characterVoiceEngine = new CharacterVoiceEngine();
