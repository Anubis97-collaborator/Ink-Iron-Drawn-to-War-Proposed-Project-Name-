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
  voiceParams: {
    pitch: number;
    rate: number;
    barkType: "duck" | "mariachi" | "carrot" | "radio" | "goofy" | "porky";
  };
}

export const CHARACTER_VOICES: Record<string, CharacterVoicePreset> = {
  usn: {
    id: "usn",
    branchId: "usn",
    name: "Seaman Donald Duck",
    actor: "Clarence E. Nash (1941–1945)",
    quote: "Aw phooey! Battle stations on deck! Those Zeroes are dropping torpedoes right down the stack!",
    badge: "USN DECK CALL",
    voiceParams: { pitch: 2.0, rate: 1.25, barkType: "duck" },
  },
  cv6: {
    id: "cv6",
    branchId: "cv6",
    name: "Capt. Panchito Pistoles",
    actor: "José Oliveira / Joaquin Garay",
    quote: "Aye, caramba! Swing down from the sun, amigos! Let 'em taste our six .50-cals over Leyte Gulf!",
    badge: "CARRIER WING",
    voiceParams: { pitch: 1.4, rate: 1.15, barkType: "mariachi" },
  },
  "1st_mar": {
    id: "1st_mar",
    branchId: "1st_mar",
    name: "MSgt. Bugs Bunny",
    actor: "Mel Blanc (USMC Frogskin Grunt)",
    quote: "Ain't I a stinker? Hey Mac, tell Tojo we brought fresh carrots for Shuri Castle!",
    badge: "POINT MAN",
    voiceParams: { pitch: 1.1, rate: 1.1, barkType: "carrot" },
  },
  "9th_inf": {
    id: "9th_inf",
    branchId: "9th_inf",
    name: "Zé, Mickey, Mortimer & Daffy",
    actor: "Mel Blanc & Multi-Cast Squad",
    quote: "Th-th-that's enemy armor at the crossroads! Pour in the BAR crossfire and get that 105mm howling!",
    badge: "SQUAD COMMS",
    voiceParams: { pitch: 0.85, rate: 0.95, barkType: "radio" },
  },
  "2nd_armd": {
    id: "2nd_armd",
    branchId: "2nd_armd",
    name: "Sgt. Goofy",
    actor: "Pinto Colvig (Hell on Wheels Armor)",
    quote: "Ah-hyuk! Full throttle through the hedgerow, boys! Patton’s Thunder Run ain't stopping for nobody!",
    badge: "ARMORED SPEARHEAD",
    voiceParams: { pitch: 1.6, rate: 0.9, barkType: "goofy" },
  },
  "8th_af": {
    id: "8th_af",
    branchId: "8th_af",
    name: "Capt. Porky Pig",
    actor: "Mel Blanc (8th Air Force Fighter Escort)",
    quote: "B-b-b-bogies at twelve o'clock high! Dive-bomb the freight yards and clear the skies over Berlin!",
    badge: "ESCORT SWEEP",
    voiceParams: { pitch: 1.0, rate: 0.88, barkType: "porky" },
  },
};

type VoiceListener = (activeId: string | null) => void;

class CharacterVoiceEngine {
  private activeId: string | null = null;
  private listeners = new Set<VoiceListener>();
  private audioCtx: AudioContext | null = null;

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

  private getAudioContext(): AudioContext {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioContextClass();
    }
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  private playBark(barkType: CharacterVoicePreset["voiceParams"]["barkType"]) {
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      if (barkType === "duck") {
        // Donald Duck staccato quack (Clarence E. Nash)
        [0, 0.15, 0.3].forEach((offset, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(320 + idx * 40, now + offset);
          osc.frequency.exponentialRampToValueAtTime(180, now + offset + 0.1);
          gain.gain.setValueAtTime(0.3, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.01, now + offset + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.12);
        });
      } else if (barkType === "mariachi") {
        // Panchito trumpet flourish
        [0, 0.12, 0.24, 0.36].forEach((offset, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          const freqs = [440, 554, 659, 880];
          osc.frequency.setValueAtTime(freqs[idx] || 440, now + offset);
          gain.gain.setValueAtTime(0.25, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.01, now + offset + 0.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.1);
        });
      } else if (barkType === "carrot") {
        // Bugs Bunny carrot crunch / pop
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.15);
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (barkType === "radio") {
        // Military radio squawk
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.setValueAtTime(800, now + 0.05);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (barkType === "goofy") {
        // Goofy ah-hyuk holler
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(250, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.2);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.4);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
      } else if (barkType === "porky") {
        // Porky stutter pop
        [0, 0.1, 0.2].forEach((offset) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(350, now + offset);
          gain.gain.setValueAtTime(0.25, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.01, now + offset + 0.08);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.08);
        });
      }
    } catch {
      // AudioContext policy
    }
  }

  stop() {
    this.activeId = null;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    deckScore.setDucked("character-voice", false);
    this.emit();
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

    // Play iconic character bark first
    this.playBark(preset.voiceParams.barkType);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(preset.quote);
      utterance.pitch = preset.voiceParams.pitch;
      utterance.rate = preset.voiceParams.rate;
      utterance.volume = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const englishVoice =
        voices.find((v) => v.lang.startsWith("en-US") || v.lang.startsWith("en-GB")) ||
        voices[0];
      if (englishVoice) {
        utterance.voice = englishVoice;
      }

      utterance.onend = () => {
        if (this.activeId === preset.id) {
          this.stop();
        }
      };

      utterance.onerror = () => {
        if (this.activeId === preset.id) {
          this.stop();
        }
      };

      // Slight delay after bark before speech
      setTimeout(() => {
        if (this.activeId === preset.id) {
          window.speechSynthesis.speak(utterance);
        }
      }, 400);
    } else {
      // Fallback timer if speech synthesis not supported
      setTimeout(() => {
        if (this.activeId === preset.id) {
          this.stop();
        }
      }, 4000);
    }
  }
}

export const characterVoiceEngine = new CharacterVoiceEngine();
