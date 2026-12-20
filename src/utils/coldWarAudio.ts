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
export type ColdWarAudioMode = "loop" | "oneshot";

export interface ColdWarSfxMeta {
  url: string;
  mode: ColdWarAudioMode;
  baseGain: number;
  sourceLabel: string;
  synthMode: string;
}

export interface ColdWarVoiceMeta {
  url: string;
  baseGain: number;
  radioBand: string;
  sourceLabel: string;
}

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
const CW87_AUDIO_DIR = `${BASE_URL}assets/audio/cw87`;
const CW87_SFX_DIR = `${CW87_AUDIO_DIR}/sfx`;
const CW87_VOICES_DIR = `${CW87_AUDIO_DIR}/voices`;

const LOOP_DUCK_FACTOR = 0.36;
const ONESHOT_DUCK_FACTOR = 0.72;

export const CW87_VOICE_META: Record<ColdWarUnitId, ColdWarVoiceMeta> = {
  mech_mortimer: {
    url: `${CW87_VOICES_DIR}/mech_mortimer.mp3`,
    baseGain: 0.96,
    radioBand: "SINCGARS VHF Handset",
    sourceLabel: "Stylized character voice · 8th ID radio filter + M113 bed",
  },
  armor_goofy: {
    url: `${CW87_VOICES_DIR}/armor_goofy.mp3`,
    baseGain: 0.96,
    radioBand: "VIC-1 CVC Tank Intercom",
    sourceLabel: "Stylized character voice · 2nd Armored helmet mic + turbine bed",
  },
  a10_porky: {
    url: `${CW87_VOICES_DIR}/a10_porky.mp3`,
    baseGain: 0.96,
    radioBand: "Have Quick UHF Oxygen Mask",
    sourceLabel: "Stylized character voice · 354th FS cockpit mask + TF34 bed",
  },
  delta_coyote: {
    url: `${CW87_VOICES_DIR}/delta_coyote.mp3`,
    baseGain: 0.96,
    radioBand: "KY-57 SATCOM Burst Link",
    sourceLabel: "Stylized character voice · Encrypted SATCOM EQ",
  },
  apache_elmer: {
    url: `${CW87_VOICES_DIR}/apache_elmer.mp3`,
    baseGain: 0.96,
    radioBand: "IHADSS Army Aviation Mic",
    sourceLabel: "Stylized character voice · 1-6 Cav headset + T700 rotor bed",
  },
  asw_donald: {
    url: `${CW87_VOICES_DIR}/asw_donald.mp3`,
    baseGain: 0.96,
    radioBand: "1MC Shipboard CIC Speaker",
    sourceLabel: "Stylized character voice · Naval 1MC overdrive + sonar ping",
  },
  cia_caballeros: {
    url: `${CW87_VOICES_DIR}/cia_caballeros.mp3`,
    baseGain: 0.96,
    radioBand: "Shortwave Pocket Rig (V02a)",
    sourceLabel: "Stylized 3-speaker trio skit · Covert shortwave filter",
  },
  navair_panchito: {
    url: `${CW87_VOICES_DIR}/navair_panchito.mp3`,
    baseGain: 0.96,
    radioBand: "Carrier Strike UHF Mask",
    sourceLabel: "Stylized character voice · VFA-113 headset + F404 bed",
  },
  usmc_bugs: {
    url: `${CW87_VOICES_DIR}/usmc_bugs.mp3`,
    baseGain: 0.96,
    radioBand: "AN/PRC-77 Field Handset",
    sourceLabel: "Stylized character voice · 1st Marine tac radio + AAV bed",
  },
  seal_drake: {
    url: `${CW87_VOICES_DIR}/seal_drake.mp3`,
    baseGain: 0.96,
    radioBand: "NSWG-1 Bone-Conduction Rig",
    sourceLabel: "Stylized husky noir voice · Tighter bravado cadence + harbor bed",
  },
};

export const CW87_SFX_META: Record<
  ColdWarUnitId,
  Record<ColdWarSfxCategory, ColdWarSfxMeta>
> = {
  mech_mortimer: {
    weapons: {
      url: `${CW87_SFX_DIR}/mech_mortimer_weapons.mp3`,
      mode: "oneshot",
      baseGain: 0.85,
      sourceLabel: "DoD archival M16 night fire & M240/Bradley range audio",
      synthMode: "bradley",
    },
    propulsion: {
      url: `${CW87_SFX_DIR}/mech_mortimer_propulsion.mp3`,
      mode: "loop",
      baseGain: 0.56,
      sourceLabel: "DoD archival M113 RCWS & Bradley diesel track bed",
      synthMode: "bradley",
    },
    ordnance: {
      url: `${CW87_SFX_DIR}/mech_mortimer_ordnance.mp3`,
      mode: "oneshot",
      baseGain: 0.86,
      sourceLabel: "Archival TOW-2 launch layer + M2 Bradley range blast",
      synthMode: "m16a2",
    },
    comms: {
      url: `${CW87_SFX_DIR}/mech_mortimer_comms.mp3`,
      mode: "loop",
      baseGain: 0.54,
      sourceLabel: "CENTAG NATO phonetic shortwave net (Conet Archive)",
      synthMode: "default",
    },
  },
  armor_goofy: {
    weapons: {
      url: `${CW87_SFX_DIR}/armor_goofy_weapons.mp3`,
      mode: "oneshot",
      baseGain: 0.9,
      sourceLabel: "DoD archival M1 Abrams 120mm main gun firing",
      synthMode: "turbine",
    },
    propulsion: {
      url: `${CW87_SFX_DIR}/armor_goofy_propulsion.mp3`,
      mode: "loop",
      baseGain: 0.58,
      sourceLabel: "DoD archival M1 Abrams driver-seat AGT1500 gas turbine",
      synthMode: "turbine",
    },
    ordnance: {
      url: `${CW87_SFX_DIR}/armor_goofy_ordnance.mp3`,
      mode: "oneshot",
      baseGain: 0.88,
      sourceLabel: "DoD archival M1 Abrams sabot boom + breech recoil",
      synthMode: "cvc",
    },
    comms: {
      url: `${CW87_SFX_DIR}/armor_goofy_comms.mp3`,
      mode: "loop",
      baseGain: 0.52,
      sourceLabel: "CENTAG NATO net blended with VIC-1 intercom hum",
      synthMode: "cvc",
    },
  },
  a10_porky: {
    weapons: {
      url: `${CW87_SFX_DIR}/a10_porky_weapons.mp3`,
      mode: "oneshot",
      baseGain: 0.88,
      sourceLabel: "Archival rotary cannon BRRRT acoustic layer (DoD CIWS/GAU)",
      synthMode: "gau8",
    },
    propulsion: {
      url: `${CW87_SFX_DIR}/a10_porky_propulsion.mp3`,
      mode: "loop",
      baseGain: 0.54,
      sourceLabel: "DoD archival jet pass blended for twin TF34 turbofans",
      synthMode: "gau8",
    },
    ordnance: {
      url: `${CW87_SFX_DIR}/a10_porky_ordnance.mp3`,
      mode: "oneshot",
      baseGain: 0.86,
      sourceLabel: "AGM-65D Maverick ignition & cluster impact layer",
      synthMode: "fox2",
    },
    comms: {
      url: `${CW87_SFX_DIR}/a10_porky_comms.mp3`,
      mode: "loop",
      baseGain: 0.52,
      sourceLabel: "USAF HFGCS 8.992 MHz EAM alert traffic (Archive.org)",
      synthMode: "rwr",
    },
  },
  delta_coyote: {
    weapons: {
      url: `${CW87_SFX_DIR}/delta_coyote_weapons.mp3`,
      mode: "oneshot",
      baseGain: 0.78,
      sourceLabel: "DoD M16 rifle transient shaped for suppressed CAR-15",
      synthMode: "frogman",
    },
    propulsion: {
      url: `${CW87_SFX_DIR}/delta_coyote_propulsion.mp3`,
      mode: "loop",
      baseGain: 0.48,
      sourceLabel: "Covert LRRP field insertion & reconnaissance engine bed",
      synthMode: "default",
    },
    ordnance: {
      url: `${CW87_SFX_DIR}/delta_coyote_ordnance.mp3`,
      mode: "oneshot",
      baseGain: 0.84,
      sourceLabel: "AN/PAQ laser lock tone & C4 breach charge detonation",
      synthMode: "meep",
    },
    comms: {
      url: `${CW87_SFX_DIR}/delta_coyote_comms.mp3`,
      mode: "loop",
      baseGain: 0.5,
      sourceLabel: "HFGCS encrypted burst telemetry & KY-57 sync tone",
      synthMode: "meep",
    },
  },
  apache_elmer: {
    weapons: {
      url: `${CW87_SFX_DIR}/apache_elmer_weapons.mp3`,
      mode: "oneshot",
      baseGain: 0.86,
      sourceLabel: "DoD archival AH-64 Apache 30mm M230 chain gun burst",
      synthMode: "apache",
    },
    propulsion: {
      url: `${CW87_SFX_DIR}/apache_elmer_propulsion.mp3`,
      mode: "loop",
      baseGain: 0.56,
      sourceLabel: "DoD archival AH-64 Apache twin T700 rotor blade slap",
      synthMode: "apache",
    },
    ordnance: {
      url: `${CW87_SFX_DIR}/apache_elmer_ordnance.mp3`,
      mode: "oneshot",
      baseGain: 0.86,
      sourceLabel: "AGM-114 Hellfire whoosh + archival tank strike boom",
      synthMode: "fox2",
    },
    comms: {
      url: `${CW87_SFX_DIR}/apache_elmer_comms.mp3`,
      mode: "loop",
      baseGain: 0.56,
      sourceLabel: "DoD archival AH-64 onboard cockpit radio comms",
      synthMode: "apache",
    },
  },
  asw_donald: {
    weapons: {
      url: `${CW87_SFX_DIR}/asw_donald_weapons.mp3`,
      mode: "oneshot",
      baseGain: 0.88,
      sourceLabel: "DoD archival 20mm Phalanx CIWS live firing burst",
      synthMode: "ciws",
    },
    propulsion: {
      url: `${CW87_SFX_DIR}/asw_donald_propulsion.mp3`,
      mode: "loop",
      baseGain: 0.52,
      sourceLabel: "LM2500 destroyer gas turbine & bow wake bed",
      synthMode: "lm2500",
    },
    ordnance: {
      url: `${CW87_SFX_DIR}/asw_donald_ordnance.mp3`,
      mode: "oneshot",
      baseGain: 0.88,
      sourceLabel: "SM-2 / ASROC booster ignition & sea splashdown",
      synthMode: "vls",
    },
    comms: {
      url: `${CW87_SFX_DIR}/asw_donald_comms.mp3`,
      mode: "loop",
      baseGain: 0.54,
      sourceLabel: "Mainsail 11.175 MHz HF net + SQS-53 active sonar ping",
      synthMode: "sonar",
    },
  },
  cia_caballeros: {
    weapons: {
      url: `${CW87_SFX_DIR}/cia_caballeros_weapons.mp3`,
      mode: "oneshot",
      baseGain: 0.78,
      sourceLabel: "Suppressed Walther PPK pop & mechanical camera shutter",
      synthMode: "frogman",
    },
    propulsion: {
      url: `${CW87_SFX_DIR}/cia_caballeros_propulsion.mp3`,
      mode: "loop",
      baseGain: 0.48,
      sourceLabel: "Tour coach idle & harbor ferry covert ambience",
      synthMode: "default",
    },
    ordnance: {
      url: `${CW87_SFX_DIR}/cia_caballeros_ordnance.mp3`,
      mode: "oneshot",
      baseGain: 0.8,
      sourceLabel: "Press telephoto motor-drive & microcassette latch",
      synthMode: "numbers",
    },
    comms: {
      url: `${CW87_SFX_DIR}/cia_caballeros_comms.mp3`,
      mode: "loop",
      baseGain: 0.58,
      sourceLabel: "Archival Havana / Cienfuegos V02a shortwave numbers net",
      synthMode: "numbers",
    },
  },
  navair_panchito: {
    weapons: {
      url: `${CW87_SFX_DIR}/navair_panchito_weapons.mp3`,
      mode: "oneshot",
      baseGain: 0.86,
      sourceLabel: "DoD archival 20mm rotary cannon burst (M61A1 Vulcan profile)",
      synthMode: "vulcan",
    },
    propulsion: {
      url: `${CW87_SFX_DIR}/navair_panchito_propulsion.mp3`,
      mode: "loop",
      baseGain: 0.56,
      sourceLabel: "DoD archival F/A-18 Hornet F404 carrier break pass",
      synthMode: "f404",
    },
    ordnance: {
      url: `${CW87_SFX_DIR}/navair_panchito_ordnance.mp3`,
      mode: "oneshot",
      baseGain: 0.86,
      sourceLabel: "AIM-9M lock growl & AGM-84 Harpoon launch whoosh",
      synthMode: "fox2",
    },
    comms: {
      url: `${CW87_SFX_DIR}/navair_panchito_comms.mp3`,
      mode: "loop",
      baseGain: 0.54,
      sourceLabel: "Mainsail 11.175 MHz naval HF check + RWR lock warning",
      synthMode: "rwr",
    },
  },
  usmc_bugs: {
    weapons: {
      url: `${CW87_SFX_DIR}/usmc_bugs_weapons.mp3`,
      mode: "oneshot",
      baseGain: 0.86,
      sourceLabel: "DoD archival M16 night rifle qualification & M240 fire",
      synthMode: "m16a2",
    },
    propulsion: {
      url: `${CW87_SFX_DIR}/usmc_bugs_propulsion.mp3`,
      mode: "loop",
      baseGain: 0.54,
      sourceLabel: "DoD archival armored diesel & surf amphib approach bed",
      synthMode: "nvg",
    },
    ordnance: {
      url: `${CW87_SFX_DIR}/usmc_bugs_ordnance.mp3`,
      mode: "oneshot",
      baseGain: 0.86,
      sourceLabel: "M47 Dragon ATGM launch & bunker demolition charge",
      synthMode: "m16a2",
    },
    comms: {
      url: `${CW87_SFX_DIR}/usmc_bugs_comms.mp3`,
      mode: "loop",
      baseGain: 0.54,
      sourceLabel: "NATO phonetic tactical net over AN/PRC-77 field hiss",
      synthMode: "nvg",
    },
  },
  seal_drake: {
    weapons: {
      url: `${CW87_SFX_DIR}/seal_drake_weapons.mp3`,
      mode: "oneshot",
      baseGain: 0.78,
      sourceLabel: "DoD M16 transient shaped for suppressed H&K MP5-N bursts",
      synthMode: "frogman",
    },
    propulsion: {
      url: `${CW87_SFX_DIR}/seal_drake_propulsion.mp3`,
      mode: "loop",
      baseGain: 0.5,
      sourceLabel: "Night harbor surf, VBSS wake & SDV submersible hum",
      synthMode: "sonar",
    },
    ordnance: {
      url: `${CW87_SFX_DIR}/seal_drake_ordnance.mp3`,
      mode: "oneshot",
      baseGain: 0.84,
      sourceLabel: "Mk 138 limpet mine timer & muffled hull detonation",
      synthMode: "frogman",
    },
    comms: {
      url: `${CW87_SFX_DIR}/seal_drake_comms.mp3`,
      mode: "loop",
      baseGain: 0.52,
      sourceLabel: "Mainsail HF crypto carrier & underwater sonar modem",
      synthMode: "frogman",
    },
  },
};

export function getUnitVoiceMeta(unitId: ColdWarUnitId): ColdWarVoiceMeta {
  return CW87_VOICE_META[unitId];
}

export function getUnitSfxMeta(
  unitId: ColdWarUnitId,
  category: ColdWarSfxCategory
): ColdWarSfxMeta {
  return CW87_SFX_META[unitId][category];
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  return new Ctx();
}

function playSquelchTick(ctx: AudioContext, baseGain = 0.08) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(1680, now);
  osc.frequency.exponentialRampToValueAtTime(920, now + 0.045);
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(baseGain, now + 0.008);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.06);
}

class ColdWarAudioEngine {
  private ctx: AudioContext | null = null;
  private activeSfx = new Set<ColdWarSfxKey>();
  private activeLabels = new Map<ColdWarSfxKey, string>();
  private sfxAudioEls = new Map<ColdWarSfxKey, HTMLAudioElement>();
  private sfxMetaByKey = new Map<ColdWarSfxKey, ColdWarSfxMeta>();
  private activeVoiceId: ColdWarUnitId | null = null;
  private voiceAudioEl: HTMLAudioElement | null = null;
  private voiceTimer: number | null = null;
  private activeBriefingId: ColdWarBriefingClip["id"] | null = null;
  private briefingAudioEl: HTMLAudioElement | null = null;
  private briefingTimer: number | null = null;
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

  private isDucked(): boolean {
    return this.activeVoiceId !== null && this.activeSfx.size > 0;
  }

  private computeSfxVolume(meta: ColdWarSfxMeta): number {
    if (this.activeVoiceId === null) {
      return meta.baseGain;
    }
    return meta.baseGain * (meta.mode === "loop" ? LOOP_DUCK_FACTOR : ONESHOT_DUCK_FACTOR);
  }

  private applyDuckingLevels() {
    this.sfxAudioEls.forEach((el, key) => {
      const meta = this.sfxMetaByKey.get(key);
      if (!meta) return;
      el.volume = Math.max(0.05, Math.min(1, this.computeSfxVolume(meta)));
    });
  }

  getState() {
    const activeLayerCount = this.activeSfx.size + (this.activeVoiceId ? 1 : 0);
    return {
      activeSfx: new Set(this.activeSfx),
      activeLabels: Array.from(this.activeLabels.values()),
      activeVoiceId: this.activeVoiceId,
      activeBriefingId: this.activeBriefingId,
      ducked: this.isDucked(),
      activeLayerCount,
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

    // Stop Intel Vault long-form briefing if open, but KEEP any active voice & other SFX layers!
    this.stopBriefing();

    const meta = CW87_SFX_META[unitId][category];
    this.activeSfx.add(key);
    this.activeLabels.set(key, hardwareLabel);
    this.sfxMetaByKey.set(key, meta);

    const ctx = this.ensureContext();
    if (ctx && category === "comms") {
      playSquelchTick(ctx, 0.06);
    }

    if (typeof Audio !== "undefined") {
      const audio = new Audio(meta.url);
      audio.volume = Math.max(0.05, Math.min(1, this.computeSfxVolume(meta)));
      audio.loop = meta.mode === "loop";
      this.sfxAudioEls.set(key, audio);
      if (meta.mode === "oneshot") {
        audio.addEventListener("ended", () => {
          this.stopSingleSfx(key);
          this.emit();
        });
      }
      audio.addEventListener("error", () => {
        this.stopSingleSfx(key);
        this.emit();
      });
      void audio.play().catch(() => {});
    }

    this.emit();
  }

  private stopSingleSfx(key: ColdWarSfxKey) {
    this.activeSfx.delete(key);
    this.activeLabels.delete(key);
    this.sfxMetaByKey.delete(key);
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
      this.applyDuckingLevels();
      this.emit();
      return;
    }

    // Keep active SFX soundscape layers running and smoothly duck them behind the lead voice!
    this.stopBriefing();
    this.stopVoice();

    this.activeVoiceId = unitId;
    this.applyDuckingLevels();

    const meta = CW87_VOICE_META[unitId];
    if (typeof Audio !== "undefined") {
      const audio = new Audio(meta.url);
      audio.volume = meta.baseGain;
      audio.loop = false;
      this.voiceAudioEl = audio;
      audio.addEventListener("ended", () => {
        if (this.activeVoiceId === unitId) {
          this.stopVoice();
          this.applyDuckingLevels();
          this.emit();
        }
      });
      audio.addEventListener("error", () => {
        if (this.activeVoiceId === unitId) {
          this.stopVoice();
          this.applyDuckingLevels();
          this.emit();
        }
      });
      void audio.play().catch(() => {});
    } else if (typeof window !== "undefined") {
      this.voiceTimer = window.setTimeout(() => {
        if (this.activeVoiceId === unitId) {
          this.stopVoice();
          this.applyDuckingLevels();
          this.emit();
        }
      }, 6500);
    }
    this.emit();
  }

  stopVoice() {
    if (this.voiceTimer !== null && typeof window !== "undefined") {
      window.clearTimeout(this.voiceTimer);
      this.voiceTimer = null;
    }
    if (this.voiceAudioEl) {
      try {
        this.voiceAudioEl.pause();
        this.voiceAudioEl.removeAttribute("src");
        this.voiceAudioEl.load();
      } catch {
        // ignore
      }
      this.voiceAudioEl = null;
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
      playSquelchTick(ctx, 0.09);
    }

    if (typeof Audio !== "undefined" && clip.audioUrl) {
      const audioUrl =
        clip.audioUrl.startsWith("http") || clip.audioUrl.startsWith("/")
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
