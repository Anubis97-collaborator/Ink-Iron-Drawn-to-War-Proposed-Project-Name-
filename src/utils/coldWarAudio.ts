import type { ColdWarBriefingClip, ColdWarSfxCategory, ColdWarUnitId } from "../data/coldWar1987";

export type ColdWarSfxKey = `${ColdWarUnitId}:${ColdWarSfxCategory}`;

export function makeColdWarSfxKey(
  unitId: ColdWarUnitId,
  category: ColdWarSfxCategory
): ColdWarSfxKey {
  return `${unitId}:${category}`;
}

const BASE_URL =
  typeof import.meta !== "undefined" && import.meta.env?.BASE_URL
    ? import.meta.env.BASE_URL
    : "/";
const SFX_DIR = `${BASE_URL}assets/audio/sfx`;
const CW87_AUDIO_DIR = `${BASE_URL}assets/audio/cw87`;

const UNIT_AUDIO_BACKING: Record<
  ColdWarUnitId,
  Record<ColdWarSfxCategory, { url?: string; synthMode: string; gain: number }>
> = {
  delta: {
    weapons: { url: `${SFX_DIR}/1st_mar_gunfire.mp3`, synthMode: "suppressed", gain: 0.72 },
    propulsion: { url: `${SFX_DIR}/9th_inf_engine.mp3`, synthMode: "buggy", gain: 0.65 },
    ordnance: { url: `${SFX_DIR}/1st_mar_artillery.mp3`, synthMode: "laser", gain: 0.8 },
    comms: { synthMode: "meep", gain: 0.85 },
  },
  ranger: {
    weapons: { url: `${SFX_DIR}/9th_inf_gunfire.mp3`, synthMode: "saw", gain: 0.85 },
    propulsion: { url: `${SFX_DIR}/8th_af_engine.mp3`, synthMode: "c130", gain: 0.68 },
    ordnance: { url: `${SFX_DIR}/9th_inf_artillery.mp3`, synthMode: "gustaf", gain: 0.85 },
    comms: { synthMode: "ky57", gain: 0.82 },
  },
  abrams: {
    weapons: { url: `${SFX_DIR}/2nd_armd_artillery.mp3`, synthMode: "sabot", gain: 0.92 },
    propulsion: { url: `${SFX_DIR}/2nd_armd_engine.mp3`, synthMode: "turbine", gain: 0.78 },
    ordnance: { url: `${SFX_DIR}/2nd_armd_gunfire.mp3`, synthMode: "coax", gain: 0.85 },
    comms: { synthMode: "cvc", gain: 0.82 },
  },
  f117: {
    weapons: { synthMode: "lgb", gain: 0.84 },
    propulsion: { url: `${SFX_DIR}/cv6_engine.mp3`, synthMode: "stealth", gain: 0.56 },
    ordnance: { url: `${SFX_DIR}/8th_af_artillery.mp3`, synthMode: "paveway", gain: 0.86 },
    comms: { synthMode: "marvin", gain: 0.85 },
  },
  cia: {
    weapons: { synthMode: "ppk", gain: 0.78 },
    propulsion: { synthMode: "havana", gain: 0.65 },
    ordnance: { synthMode: "flash", gain: 0.72 },
    comms: { url: `${CW87_AUDIO_DIR}/havana_cienfuegos_v02a.mp3`, synthMode: "numbers", gain: 0.85 },
  },
  aegis_dd: {
    weapons: { url: `${SFX_DIR}/usn_gunfire.mp3`, synthMode: "ciws", gain: 0.88 },
    propulsion: { url: `${SFX_DIR}/usn_engine.mp3`, synthMode: "lm2500", gain: 0.7 },
    ordnance: { url: `${SFX_DIR}/usn_artillery.mp3`, synthMode: "vls", gain: 0.92 },
    comms: { synthMode: "spy1", gain: 0.85 },
  },
  fa18: {
    weapons: { url: `${SFX_DIR}/cv6_gunfire.mp3`, synthMode: "vulcan", gain: 0.84 },
    propulsion: { url: `${SFX_DIR}/8th_af_engine.mp3`, synthMode: "f404", gain: 0.76 },
    ordnance: { url: `${SFX_DIR}/cv6_artillery.mp3`, synthMode: "fox2", gain: 0.86 },
    comms: { synthMode: "rwr", gain: 0.84 },
  },
  f14: {
    weapons: { url: `${SFX_DIR}/8th_af_gunfire.mp3`, synthMode: "vulcan", gain: 0.82 },
    propulsion: { url: `${SFX_DIR}/cv6_engine.mp3`, synthMode: "tf30", gain: 0.78 },
    ordnance: { url: `${SFX_DIR}/cv6_artillery.mp3`, synthMode: "phoenix", gain: 0.85 },
    comms: { synthMode: "waveoff", gain: 0.86 },
  },
  usmc87: {
    weapons: { url: `${SFX_DIR}/1st_mar_gunfire.mp3`, synthMode: "m16a2", gain: 0.85 },
    propulsion: { url: `${SFX_DIR}/1st_mar_engine.mp3`, synthMode: "lcac", gain: 0.72 },
    ordnance: { url: `${SFX_DIR}/1st_mar_artillery.mp3`, synthMode: "dragon", gain: 0.86 },
    comms: { synthMode: "nvg", gain: 0.8 },
  },
};

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  return new Ctx();
}

function playSynthCue(ctx: AudioContext, mode: string, baseGain = 0.25) {
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(baseGain, now);
  master.connect(ctx.destination);

  const tone = (
    freq: number,
    start: number,
    dur: number,
    type: OscillatorType = "sine",
    endFreq?: number,
    vol = 0.35
  ) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + start);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + start + dur);
    }
    g.gain.setValueAtTime(0.001, now + start);
    g.gain.linearRampToValueAtTime(vol, now + start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(now + start);
    osc.stop(now + start + dur + 0.02);
  };

  switch (mode) {
    case "meep": {
      // Classic Road Runner dual-pitch horn chirp + laser pulse
      tone(980, 0.02, 0.12, "triangle", 1120, 0.55);
      tone(1140, 0.18, 0.14, "triangle", 1240, 0.55);
      tone(2200, 0.38, 0.22, "sine", 1600, 0.22);
      break;
    }
    case "marvin": {
      // F-117 stealth modulator + Q-36 space-age telemetry chime
      tone(1480, 0.02, 0.09, "sine", 880, 0.35);
      tone(1820, 0.13, 0.09, "sine", 1100, 0.35);
      tone(440, 0.25, 0.35, "sawtooth", 210, 0.22);
      break;
    }
    case "numbers": {
      // 1987 CIA Berlin Numbers Station shortwave 4-note triad
      [659, 784, 587, 880].forEach((f, idx) => tone(f, idx * 0.16, 0.14, "sine", undefined, 0.36));
      break;
    }
    case "waveoff": {
      // Carrier LSO wave-off klaxon + F-14 hydraulic thud
      tone(520, 0.02, 0.16, "sawtooth", 480, 0.38);
      tone(520, 0.22, 0.16, "sawtooth", 460, 0.38);
      tone(110, 0.42, 0.28, "triangle", 45, 0.55);
      break;
    }
    case "fox2":
    case "rwr": {
      // AIM-9 Sidewinder IR seeker growl + lock chirp
      tone(1950, 0.02, 0.45, "sawtooth", 2450, 0.28);
      tone(2850, 0.48, 0.22, "square", 2850, 0.25);
      break;
    }
    case "spy1":
    case "ciws":
    case "vls": {
      // Aegis SPY-1 radar ping + VLS missile ignition sweep
      tone(1320, 0.02, 0.08, "sine", 1320, 0.42);
      tone(1320, 0.18, 0.08, "sine", 1320, 0.42);
      tone(160, 0.3, 0.5, "sawtooth", 70, 0.35);
      break;
    }
    case "turbine":
    case "cvc": {
      // AGT1500 Abrams turbine spool whistle + VIC-1 squelch
      tone(420, 0.02, 0.55, "sine", 1380, 0.3);
      tone(150, 0.02, 0.45, "triangle", 190, 0.3);
      break;
    }
    case "nvg":
    case "m16a2": {
      // AN/PVS-7 high-voltage image intensifier hum + 3-round burst ticks
      tone(3200, 0.02, 0.5, "sine", 3150, 0.14);
      [0.1, 0.18, 0.26].forEach((t) => tone(190, t, 0.05, "square", 70, 0.35));
      break;
    }
    default: {
      // KY-57 VINSON encrypted tactical radio squelch chirp
      tone(1650, 0.01, 0.05, "square", 2100, 0.26);
      tone(1150, 0.08, 0.06, "sine", 950, 0.32);
      tone(1850, 0.16, 0.08, "triangle", 1400, 0.24);
      break;
    }
  }
}

class ColdWarAudioEngine {
  private ctx: AudioContext | null = null;
  private activeSfx = new Set<ColdWarSfxKey>();
  private activeLabels = new Map<ColdWarSfxKey, string>();
  private sfxAudioEls = new Map<ColdWarSfxKey, HTMLAudioElement>();
  private activeVoiceId: ColdWarUnitId | null = null;
  private activeBriefingId: ColdWarBriefingClip["id"] | null = null;
  private briefingAudioEl: HTMLAudioElement | null = null;
  private briefingTimer: number | null = null;
  private voiceTimer: number | null = null;
  private scorePlaying = false;
  private scoreNodes: { stop: () => void } | null = null;
  private listeners = new Set<() => void>();

  subscribe(cb: () => void): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private emit() {
    this.listeners.forEach((cb) => cb());
  }

  private ensureContext(): AudioContext | null {
    if (!this.ctx) {
      this.ctx = getAudioContext();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  getState() {
    return {
      activeSfx: new Set(this.activeSfx),
      activeLabels: Array.from(this.activeLabels.values()),
      activeVoiceId: this.activeVoiceId,
      activeBriefingId: this.activeBriefingId,
      scorePlaying: this.scorePlaying,
    };
  }

  toggleSfx(unitId: ColdWarUnitId, category: ColdWarSfxCategory, hardwareLabel: string) {
    const key = makeColdWarSfxKey(unitId, category);
    if (this.activeSfx.has(key)) {
      this.stopSingleSfx(key);
      this.emit();
      return;
    }

    this.stopVoice();
    this.stopBriefing();

    const backing = UNIT_AUDIO_BACKING[unitId][category];
    this.activeSfx.add(key);
    this.activeLabels.set(key, hardwareLabel);

    const ctx = this.ensureContext();
    if (ctx) {
      playSynthCue(ctx, backing.synthMode, 0.22);
    }

    if (backing.url && typeof Audio !== "undefined") {
      const audio = new Audio(backing.url);
      audio.volume = backing.gain;
      audio.loop = false;
      this.sfxAudioEls.set(key, audio);
      audio.addEventListener("ended", () => {
        this.stopSingleSfx(key);
        this.emit();
      });
      audio.addEventListener("error", () => {
        this.stopSingleSfx(key);
        this.emit();
      });
      void audio.play().catch(() => {});
    } else if (typeof window !== "undefined") {
      window.setTimeout(() => {
        if (this.activeSfx.has(key)) {
          this.stopSingleSfx(key);
          this.emit();
        }
      }, 950);
    }

    this.emit();
  }

  private stopSingleSfx(key: ColdWarSfxKey) {
    this.activeSfx.delete(key);
    this.activeLabels.delete(key);
    const el = this.sfxAudioEls.get(key);
    if (el) {
      try {
        el.pause();
        el.removeAttribute("src");
        el.load();
      } catch {
        // ignore
      }
      this.sfxAudioEls.delete(key);
    }
  }

  playVoice(unitId: ColdWarUnitId) {
    if (this.activeVoiceId === unitId) {
      this.stopVoice();
      this.emit();
      return;
    }
    this.stopAllSfx();
    this.stopBriefing();
    this.stopVoice();

    this.activeVoiceId = unitId;
    const ctx = this.ensureContext();
    if (ctx) {
      const mode = UNIT_AUDIO_BACKING[unitId].comms.synthMode;
      playSynthCue(ctx, mode, 0.28);
    }
    if (typeof window !== "undefined") {
      this.voiceTimer = window.setTimeout(() => {
        if (this.activeVoiceId === unitId) {
          this.activeVoiceId = null;
          this.emit();
        }
      }, 4200);
    }
    this.emit();
  }

  stopVoice() {
    if (this.voiceTimer !== null && typeof window !== "undefined") {
      window.clearTimeout(this.voiceTimer);
      this.voiceTimer = null;
    }
    this.activeVoiceId = null;
  }

  toggleBriefing(clip: ColdWarBriefingClip) {
    if (this.activeBriefingId === clip.id) {
      this.stopBriefing();
      this.emit();
      return;
    }
    this.stopAllSfx();
    this.stopVoice();
    this.stopBriefing();

    this.activeBriefingId = clip.id;
    const ctx = this.ensureContext();
    if (ctx) {
      // Brief KY-57 tactical radio squelch chirp right before archived HF audio
      playSynthCue(ctx, "default", 0.14);
    }

    if (typeof Audio !== "undefined" && clip.audioUrl) {
      const audioUrl = clip.audioUrl.startsWith("http") || clip.audioUrl.startsWith("/")
        ? clip.audioUrl
        : `${BASE_URL}${clip.audioUrl}`;
      const audio = new Audio(audioUrl);
      audio.volume = 0.88;
      this.briefingAudioEl = audio;
      audio.addEventListener("ended", () => {
        if (this.activeBriefingId === clip.id) {
          this.stopBriefing();
          this.emit();
        }
      });
      audio.addEventListener("error", () => {
        if (this.activeBriefingId === clip.id) {
          this.stopBriefing();
          this.emit();
        }
      });
      void audio.play().catch(() => {});
    } else if (typeof window !== "undefined") {
      this.briefingTimer = window.setTimeout(() => {
        if (this.activeBriefingId === clip.id) {
          this.activeBriefingId = null;
          this.emit();
        }
      }, 6000);
    }
    this.emit();
  }

  stopBriefing() {
    if (this.briefingTimer !== null && typeof window !== "undefined") {
      window.clearTimeout(this.briefingTimer);
      this.briefingTimer = null;
    }
    if (this.briefingAudioEl) {
      try {
        this.briefingAudioEl.pause();
        this.briefingAudioEl.removeAttribute("src");
        this.briefingAudioEl.load();
      } catch {
        // ignore
      }
      this.briefingAudioEl = null;
    }
    this.activeBriefingId = null;
  }

  toggleScore() {
    if (this.scorePlaying) {
      this.stopScore();
      this.emit();
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;

    // 1987 Cold War analog synth bass ostinato (D minor tactical pulse)
    const master = ctx.createGain();
    master.gain.value = 0.08;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 540;
    filter.connect(master);
    master.connect(ctx.destination);

    const osc1 = ctx.createOscillator();
    osc1.type = "sawtooth";
    osc1.frequency.value = 73.42; // D2

    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.value = 110.0; // A2

    osc1.connect(filter);
    osc2.connect(filter);
    osc1.start();
    osc2.start();

    const stepFreqs = [73.42, 73.42, 87.31, 82.41, 73.42, 98.0, 87.31, 65.41];
    let step = 0;
    const iv =
      typeof window !== "undefined"
        ? window.setInterval(() => {
            step = (step + 1) % stepFreqs.length;
            osc1.frequency.setTargetAtTime(stepFreqs[step], ctx.currentTime, 0.04);
          }, 340)
        : 0;

    this.scoreNodes = {
      stop: () => {
        if (iv && typeof window !== "undefined") window.clearInterval(iv);
        try {
          osc1.stop();
          osc2.stop();
          osc1.disconnect();
          osc2.disconnect();
          filter.disconnect();
          master.disconnect();
        } catch {
          // ignore
        }
      },
    };
    this.scorePlaying = true;
    this.emit();
  }

  stopScore() {
    if (this.scoreNodes) {
      this.scoreNodes.stop();
      this.scoreNodes = null;
    }
    this.scorePlaying = false;
  }

  stopAllSfx() {
    Array.from(this.activeSfx).forEach((key) => this.stopSingleSfx(key));
  }

  stopAll() {
    this.stopAllSfx();
    this.stopVoice();
    this.stopBriefing();
    this.emit();
  }

  shutdown() {
    this.stopAll();
    this.stopScore();
    this.emit();
  }
}

export const coldWarAudio = new ColdWarAudioEngine();
