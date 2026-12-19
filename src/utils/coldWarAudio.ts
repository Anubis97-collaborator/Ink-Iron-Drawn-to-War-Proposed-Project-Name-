import type { ColdWarBriefingClip, ColdWarSfxCategory, ColdWarUnitId } from "../data/coldWar1987";
import {
  classifyTrackUrl,
  COLD_WAR_SCORE_TRACKS,
  COLD_WAR_SCORE_TRACK_META,
  createDefaultScoreSlot,
  createDefaultScoreSlots,
  isSupportedAudioFile,
  type ColdWarScoreTrack,
  type CustomScoreSlotState,
} from "./coldWarScorePresets";
import {
  clearStoredAudioTrack,
  hydrateStoredAudioSlots,
  saveLocalAudioTrack,
  saveUrlAudioTrack,
} from "./coldWarTrackStorage";

export type { ColdWarScoreTrack, CustomScoreSlotState } from "./coldWarScorePresets";
export {
  buildYouTubeEmbedUrl,
  COLD_WAR_SCORE_TRACKS,
  COLD_WAR_SCORE_TRACK_META,
} from "./coldWarScorePresets";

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
  mech_mortimer: {
    weapons: { url: `${SFX_DIR}/9th_inf_gunfire.mp3`, synthMode: "bradley", gain: 0.82 },
    propulsion: { url: `${SFX_DIR}/9th_inf_engine.mp3`, synthMode: "bradley", gain: 0.72 },
    ordnance: { url: `${SFX_DIR}/9th_inf_artillery.mp3`, synthMode: "m16a2", gain: 0.82 },
    comms: { synthMode: "default", gain: 0.82 },
  },
  armor_goofy: {
    weapons: { url: `${SFX_DIR}/2nd_armd_artillery.mp3`, synthMode: "turbine", gain: 0.92 },
    propulsion: { url: `${SFX_DIR}/2nd_armd_engine.mp3`, synthMode: "turbine", gain: 0.78 },
    ordnance: { url: `${SFX_DIR}/2nd_armd_gunfire.mp3`, synthMode: "cvc", gain: 0.85 },
    comms: { synthMode: "cvc", gain: 0.82 },
  },
  a10_porky: {
    weapons: { url: `${SFX_DIR}/8th_af_gunfire.mp3`, synthMode: "gau8", gain: 0.86 },
    propulsion: { url: `${SFX_DIR}/8th_af_engine.mp3`, synthMode: "gau8", gain: 0.72 },
    ordnance: { url: `${SFX_DIR}/8th_af_artillery.mp3`, synthMode: "fox2", gain: 0.86 },
    comms: { synthMode: "rwr", gain: 0.84 },
  },
  delta_coyote: {
    weapons: { url: `${SFX_DIR}/1st_mar_gunfire.mp3`, synthMode: "frogman", gain: 0.72 },
    propulsion: { url: `${SFX_DIR}/9th_inf_engine.mp3`, synthMode: "default", gain: 0.65 },
    ordnance: { url: `${SFX_DIR}/1st_mar_artillery.mp3`, synthMode: "meep", gain: 0.82 },
    comms: { synthMode: "meep", gain: 0.85 },
  },
  apache_elmer: {
    weapons: { url: `${SFX_DIR}/8th_af_gunfire.mp3`, synthMode: "apache", gain: 0.82 },
    propulsion: { url: `${SFX_DIR}/8th_af_engine.mp3`, synthMode: "apache", gain: 0.72 },
    ordnance: { url: `${SFX_DIR}/2nd_armd_artillery.mp3`, synthMode: "fox2", gain: 0.86 },
    comms: { synthMode: "apache", gain: 0.85 },
  },
  asw_donald: {
    weapons: { url: `${SFX_DIR}/usn_gunfire.mp3`, synthMode: "ciws", gain: 0.88 },
    propulsion: { url: `${SFX_DIR}/usn_engine.mp3`, synthMode: "lm2500", gain: 0.7 },
    ordnance: { url: `${SFX_DIR}/usn_artillery.mp3`, synthMode: "vls", gain: 0.92 },
    comms: { synthMode: "sonar", gain: 0.85 },
  },
  cia_caballeros: {
    weapons: { synthMode: "frogman", gain: 0.74 },
    propulsion: { synthMode: "default", gain: 0.62 },
    ordnance: { synthMode: "numbers", gain: 0.75 },
    comms: { url: `${CW87_AUDIO_DIR}/havana_cienfuegos_v02a.mp3`, synthMode: "numbers", gain: 0.85 },
  },
  navair_panchito: {
    weapons: { url: `${SFX_DIR}/cv6_gunfire.mp3`, synthMode: "vulcan", gain: 0.84 },
    propulsion: { url: `${SFX_DIR}/8th_af_engine.mp3`, synthMode: "f404", gain: 0.76 },
    ordnance: { url: `${SFX_DIR}/cv6_artillery.mp3`, synthMode: "fox2", gain: 0.86 },
    comms: { synthMode: "rwr", gain: 0.84 },
  },
  usmc_bugs: {
    weapons: { url: `${SFX_DIR}/1st_mar_gunfire.mp3`, synthMode: "m16a2", gain: 0.85 },
    propulsion: { url: `${SFX_DIR}/1st_mar_engine.mp3`, synthMode: "nvg", gain: 0.72 },
    ordnance: { url: `${SFX_DIR}/1st_mar_artillery.mp3`, synthMode: "m16a2", gain: 0.86 },
    comms: { synthMode: "nvg", gain: 0.82 },
  },
  seal_drake: {
    weapons: { url: `${SFX_DIR}/1st_mar_gunfire.mp3`, synthMode: "frogman", gain: 0.74 },
    propulsion: { synthMode: "sonar", gain: 0.68 },
    ordnance: { synthMode: "frogman", gain: 0.82 },
    comms: { synthMode: "frogman", gain: 0.85 },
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
      tone(980, 0.02, 0.12, "triangle", 1120, 0.55);
      tone(1140, 0.18, 0.14, "triangle", 1240, 0.55);
      tone(2200, 0.38, 0.22, "sine", 1600, 0.22);
      break;
    }
    case "gau8": {
      // A-10 Warthog 30mm GAU-8 rotary cannon BRRRT buzz
      tone(92, 0.02, 0.52, "sawtooth", 78, 0.55);
      tone(184, 0.02, 0.52, "square", 145, 0.28);
      break;
    }
    case "apache": {
      // AH-64 Apache rotor pulse + target hunter chirp
      [0.02, 0.12, 0.22, 0.32].forEach((t) => tone(95, t, 0.06, "triangle", 62, 0.42));
      tone(1320, 0.42, 0.12, "sine", 1620, 0.3);
      break;
    }
    case "bradley": {
      // M242 25mm Bushmaster rhythmic autocannon + Bradley diesel
      tone(110, 0.01, 0.45, "triangle", 95, 0.3);
      [0.04, 0.18, 0.32].forEach((t) => tone(210, t, 0.07, "square", 85, 0.38));
      break;
    }
    case "sonar": {
      // Destroyer ASW active hull sonar ping + echo
      tone(1480, 0.02, 0.28, "sine", 1440, 0.48);
      tone(1480, 0.36, 0.24, "sine", 1420, 0.22);
      break;
    }
    case "frogman": {
      // SEAL Team 1 suppressed MP5-N bursts & underwater SDV pulse
      [0.02, 0.11, 0.2].forEach((t) => tone(310, t, 0.045, "triangle", 110, 0.35));
      tone(680, 0.32, 0.18, "sine", 940, 0.26);
      break;
    }
    case "numbers": {
      [659, 784, 587, 880].forEach((f, idx) => tone(f, idx * 0.16, 0.14, "sine", undefined, 0.36));
      break;
    }
    case "fox2":
    case "rwr": {
      tone(1950, 0.02, 0.45, "sawtooth", 2450, 0.28);
      tone(2850, 0.48, 0.22, "square", 2850, 0.25);
      break;
    }
    case "spy1":
    case "ciws":
    case "vls": {
      tone(1320, 0.02, 0.08, "sine", 1320, 0.42);
      tone(1320, 0.18, 0.08, "sine", 1320, 0.42);
      tone(160, 0.3, 0.5, "sawtooth", 70, 0.35);
      break;
    }
    case "turbine":
    case "cvc": {
      tone(420, 0.02, 0.55, "sine", 1380, 0.3);
      tone(150, 0.02, 0.45, "triangle", 190, 0.3);
      break;
    }
    case "nvg":
    case "m16a2": {
      tone(3200, 0.02, 0.5, "sine", 3150, 0.14);
      [0.1, 0.18, 0.26].forEach((t) => tone(190, t, 0.05, "square", 70, 0.35));
      break;
    }
    default: {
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
  private scoreTrack: ColdWarScoreTrack = "sdi87";
  private scoreAudioEl: HTMLAudioElement | null = null;
  private scoreSlots: Record<ColdWarScoreTrack, CustomScoreSlotState> = createDefaultScoreSlots();
  private dirtyTracks = new Set<ColdWarScoreTrack>();
  private hydratedPromise: Promise<void> | null = null;
  private tracksHydrated = false;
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
      scoreTrack: this.scoreTrack,
      scoreSlots: {
        anthem86: { ...this.scoreSlots.anthem86 },
        sdi87: { ...this.scoreSlots.sdi87 },
      },
      tracksHydrated: this.tracksHydrated,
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

  initScoreStorage(): Promise<void> {
    if (this.tracksHydrated) return Promise.resolve();
    if (this.hydratedPromise) return this.hydratedPromise;

    this.hydratedPromise = hydrateStoredAudioSlots()
      .then((hydrated) => {
        for (const trackId of COLD_WAR_SCORE_TRACKS) {
          if (!this.dirtyTracks.has(trackId)) {
            this.scoreSlots[trackId] = hydrated[trackId];
          }
        }
        this.tracksHydrated = true;
        this.emit();
      })
      .catch(() => {
        this.tracksHydrated = true;
        this.emit();
      });

    return this.hydratedPromise;
  }

  private revokeBlobUrlIfOwned(slot: CustomScoreSlotState) {
    if (
      slot.sourceType === "file" &&
      slot.url &&
      slot.url.startsWith("blob:") &&
      typeof URL !== "undefined" &&
      typeof URL.revokeObjectURL === "function"
    ) {
      try {
        URL.revokeObjectURL(slot.url);
      } catch {
        // ignore
      }
    }
  }


  async setTrackFile(
    trackId: ColdWarScoreTrack,
    file: File
  ): Promise<{ ok: true } | { ok: false; error: string }> {
    if (!isSupportedAudioFile(file.name, file.type)) {
      const error = "Unsupported format. Choose an MP3, WAV, OGG, M4A, or FLAC audio file.";
      this.scoreSlots[trackId] = {
        ...this.scoreSlots[trackId],
        error,
      };
      this.emit();
      return { ok: false, error };
    }

    this.dirtyTracks.add(trackId);
    const prev = this.scoreSlots[trackId];
    this.revokeBlobUrlIfOwned(prev);

    const objectUrl = (await saveLocalAudioTrack(trackId, file)) ?? "";
    this.scoreSlots[trackId] = {
      trackId,
      sourceType: "file",
      label: file.name,
      url: objectUrl,
      youtubeId: null,
      isDefault: false,
      error: null,
    };

    if (this.scorePlaying && this.scoreTrack === trackId) {
      this.clearScoreAudioEl();
      this.startScoreAudio(trackId);
    }

    this.emit();
    return { ok: true };
  }

  async setTrackUrl(
    trackId: ColdWarScoreTrack,
    rawUrl: string
  ): Promise<{ ok: true } | { ok: false; error: string }> {
    const classified = classifyTrackUrl(rawUrl);
    if (!classified.ok) {
      this.scoreSlots[trackId] = {
        ...this.scoreSlots[trackId],
        error: classified.error,
      };
      this.emit();
      return { ok: false, error: classified.error };
    }

    this.dirtyTracks.add(trackId);
    const prev = this.scoreSlots[trackId];
    this.revokeBlobUrlIfOwned(prev);

    await saveUrlAudioTrack(trackId, {
      sourceType: classified.sourceType,
      url: classified.url,
      youtubeId: classified.youtubeId,
      label: classified.label,
    });

    this.scoreSlots[trackId] = {
      trackId,
      sourceType: classified.sourceType,
      label: classified.label,
      url: classified.url,
      youtubeId: classified.youtubeId,
      isDefault: false,
      error: null,
    };

    if (this.scorePlaying && this.scoreTrack === trackId) {
      this.clearScoreAudioEl();
      if (classified.sourceType === "url") {
        this.startScoreAudio(trackId);
      }
    }

    this.emit();
    return { ok: true };
  }

  async resetTrackToDefault(trackId: ColdWarScoreTrack): Promise<void> {
    this.dirtyTracks.add(trackId);
    const prev = this.scoreSlots[trackId];
    this.revokeBlobUrlIfOwned(prev);
    this.scoreSlots[trackId] = createDefaultScoreSlot(trackId);
    await clearStoredAudioTrack(trackId);

    if (this.scorePlaying && this.scoreTrack === trackId) {
      this.clearScoreAudioEl();
    }

    this.emit();
  }

  setTrackError(trackId: ColdWarScoreTrack, error: string | null) {
    this.scoreSlots[trackId] = {
      ...this.scoreSlots[trackId],
      error,
    };
    this.emit();
  }

  setScoreTrack(track: ColdWarScoreTrack) {
    if (this.scoreTrack === track) return;
    this.scoreTrack = track;

    if (this.scorePlaying) {
      this.clearScoreAudioEl();
      const targetSlot = this.scoreSlots[track];
      if (targetSlot.sourceType === "file" || targetSlot.sourceType === "url") {
        this.startScoreAudio(track);
      }
    }

    this.emit();
  }

  toggleScore() {
    if (this.scorePlaying) {
      this.stopScore();
      this.emit();
      return;
    }

    const slot = this.scoreSlots[this.scoreTrack];
    this.scoreSlots[this.scoreTrack] = {
      ...slot,
      error: null,
    };
    this.scorePlaying = true;

    if (slot.sourceType === "file" || slot.sourceType === "url") {
      this.startScoreAudio(this.scoreTrack);
    }

    this.emit();
  }

  private startScoreAudio(trackId: ColdWarScoreTrack) {
    const slot = this.scoreSlots[trackId];
    if (!slot.url || typeof Audio === "undefined") {
      return;
    }

    const audio = new Audio(slot.url);
    audio.loop = true;
    audio.volume = 0.48;
    this.scoreAudioEl = audio;
    this.scorePlaying = true;

    audio.addEventListener("error", () => {
      if (this.scoreAudioEl === audio) {
        this.stopScore();
        this.scoreSlots[trackId] = {
          ...this.scoreSlots[trackId],
          error: "Audio stream could not load — try a YouTube link or upload a local file.",
        };
        this.emit();
      }
    });

    void audio.play().catch(() => {
      if (this.scoreAudioEl === audio) {
        this.stopScore();
        this.scoreSlots[trackId] = {
          ...this.scoreSlots[trackId],
          error: "Browser blocked playback or URL is not a direct audio stream.",
        };
        this.emit();
      }
    });
  }

  private clearScoreAudioEl() {
    if (this.scoreAudioEl) {
      try {
        this.scoreAudioEl.pause();
        this.scoreAudioEl.removeAttribute("src");
        this.scoreAudioEl.load();
      } catch {
        // ignore
      }
      this.scoreAudioEl = null;
    }
  }

  stopScore() {
    this.clearScoreAudioEl();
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
