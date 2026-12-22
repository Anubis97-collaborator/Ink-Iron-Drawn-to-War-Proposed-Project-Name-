import { deckScore } from "./deckScore";

export type TheaterBranchId =
  | "usn"
  | "cv6"
  | "1st_mar"
  | "1st_cav"
  | "cav_sherman"
  | "9th_inf"
  | "2nd_armd"
  | "8th_af";

export type SfxCategory = "gunfire" | "engine" | "artillery" | "comms";

export type SfxKey = `${TheaterBranchId}:${SfxCategory}`;

export interface SfxPreset {
  branchId: TheaterBranchId;
  category: SfxCategory;
  shortLabel: string;
  hardwareLabel: string;
  audioUrl: string;
  gain: number;
}

const BASE_URL = import.meta.env?.BASE_URL || "/";
const SFX_DIR = `${BASE_URL}assets/audio/sfx`;

export const BRANCH_SFX_PRESETS: Record<TheaterBranchId, Record<SfxCategory, SfxPreset>> = {
  usn: {
    gunfire: {
      branchId: "usn",
      category: "gunfire",
      shortLabel: "GUNFIRE",
      hardwareLabel: "40mm Bofors AA & 37mm Deck Fire",
      audioUrl: `${SFX_DIR}/usn_gunfire.mp3`,
      gain: 0.92,
    },
    engine: {
      branchId: "usn",
      category: "engine",
      shortLabel: "ENGINE",
      hardwareLabel: "Destroyer Engine Room & Bow Wake",
      audioUrl: `${SFX_DIR}/usn_engine.mp3`,
      gain: 0.72,
    },
    artillery: {
      branchId: "usn",
      category: "artillery",
      shortLabel: "ARTILLERY",
      hardwareLabel: "6\" & 8\" Naval Cannon Salvos",
      audioUrl: `${SFX_DIR}/usn_artillery.mp3`,
      gain: 0.96,
    },
    comms: {
      branchId: "usn",
      category: "comms",
      shortLabel: "COMMS",
      hardwareLabel: "1945 Pacific Battleship AA Radio",
      audioUrl: `${SFX_DIR}/usn_comms.mp3`,
      gain: 0.85,
    },
  },
  cv6: {
    gunfire: {
      branchId: "cv6",
      category: "gunfire",
      shortLabel: "GUNFIRE",
      hardwareLabel: ".50-Cal Browning Machine Guns",
      audioUrl: `${SFX_DIR}/cv6_gunfire.mp3`,
      gain: 0.92,
    },
    engine: {
      branchId: "cv6",
      category: "engine",
      shortLabel: "ENGINE",
      hardwareLabel: "WWII Carrier Radial Engine & Rev",
      audioUrl: `${SFX_DIR}/cv6_engine.mp3`,
      gain: 0.76,
    },
    artillery: {
      branchId: "cv6",
      category: "artillery",
      shortLabel: "ARTILLERY",
      hardwareLabel: "Dive Bomb Whistle & Detonation",
      audioUrl: `${SFX_DIR}/cv6_artillery.mp3`,
      gain: 0.95,
    },
    comms: {
      branchId: "cv6",
      category: "comms",
      shortLabel: "COMMS",
      hardwareLabel: "1945 Iwo Jima Observation Flight Radio",
      audioUrl: `${SFX_DIR}/cv6_comms.mp3`,
      gain: 0.86,
    },
  },
  "1st_mar": {
    gunfire: {
      branchId: "1st_mar",
      category: "gunfire",
      shortLabel: "GUNFIRE",
      hardwareLabel: "Tommy Gun Bursts & Rifle Fire",
      audioUrl: `${SFX_DIR}/1st_mar_gunfire.mp3`,
      gain: 0.92,
    },
    engine: {
      branchId: "1st_mar",
      category: "engine",
      shortLabel: "ENGINE",
      hardwareLabel: "Tracked LVT & Armor Clatter",
      audioUrl: `${SFX_DIR}/1st_mar_engine.mp3`,
      gain: 0.74,
    },
    artillery: {
      branchId: "1st_mar",
      category: "artillery",
      shortLabel: "ARTILLERY",
      hardwareLabel: "81mm Mortar & Coral Debris Blast",
      audioUrl: `${SFX_DIR}/1st_mar_artillery.mp3`,
      gain: 0.95,
    },
    comms: {
      branchId: "1st_mar",
      category: "comms",
      shortLabel: "COMMS",
      hardwareLabel: "1945 Iwo Jima Landing & Squad Shouts",
      audioUrl: `${SFX_DIR}/1st_mar_comms.mp3`,
      gain: 0.88,
    },
  },
  "1st_cav": {
    gunfire: {
      branchId: "1st_cav",
      category: "gunfire",
      shortLabel: "GUNFIRE",
      hardwareLabel: "M1 Garand & Infantry Rifle Patrol Fire",
      audioUrl: `${SFX_DIR}/9th_inf_gunfire.mp3`,
      gain: 0.9,
    },
    engine: {
      branchId: "1st_cav",
      category: "engine",
      shortLabel: "ENGINE",
      hardwareLabel: "6th Army Luzon Truck & Scout Column",
      audioUrl: `${SFX_DIR}/9th_inf_engine.mp3`,
      gain: 0.72,
    },
    artillery: {
      branchId: "1st_cav",
      category: "artillery",
      shortLabel: "ARTILLERY",
      hardwareLabel: "105mm Field Battery · Manila Drive",
      audioUrl: `${SFX_DIR}/9th_inf_artillery.mp3`,
      gain: 0.95,
    },
    comms: {
      branchId: "1st_cav",
      category: "comms",
      shortLabel: "COMMS",
      hardwareLabel: "1st Cavalry Flying Column Radio Traffic",
      audioUrl: `${SFX_DIR}/1st_mar_comms.mp3`,
      gain: 0.86,
    },
  },
  cav_sherman: {
    gunfire: {
      branchId: "cav_sherman",
      category: "gunfire",
      shortLabel: "GUNFIRE",
      hardwareLabel: "M4 Sherman Coaxial & Cupola .50-Cal MG",
      audioUrl: `${SFX_DIR}/2nd_armd_gunfire.mp3`,
      gain: 0.92,
    },
    engine: {
      branchId: "cav_sherman",
      category: "engine",
      shortLabel: "ENGINE",
      hardwareLabel: "M4 Sherman Radial Engine & Steel Treads",
      audioUrl: `${SFX_DIR}/2nd_armd_engine.mp3`,
      gain: 0.8,
    },
    artillery: {
      branchId: "cav_sherman",
      category: "artillery",
      shortLabel: "ARTILLERY",
      hardwareLabel: "75mm M3 Sherman Main Gun Salvos",
      audioUrl: `${SFX_DIR}/2nd_armd_artillery.mp3`,
      gain: 0.96,
    },
    comms: {
      branchId: "cav_sherman",
      category: "comms",
      shortLabel: "COMMS",
      hardwareLabel: "Armored Cavalry Scout Tank Intercom",
      audioUrl: `${SFX_DIR}/2nd_armd_comms.mp3`,
      gain: 0.88,
    },
  },
  "9th_inf": {
    gunfire: {
      branchId: "9th_inf",
      category: "gunfire",
      shortLabel: "GUNFIRE",
      hardwareLabel: "M1918 BAR & Infantry Rifle Fire",
      audioUrl: `${SFX_DIR}/9th_inf_gunfire.mp3`,
      gain: 0.92,
    },
    engine: {
      branchId: "9th_inf",
      category: "engine",
      shortLabel: "ENGINE",
      hardwareLabel: "WWII Army Truck Engine Climb",
      audioUrl: `${SFX_DIR}/9th_inf_engine.mp3`,
      gain: 0.72,
    },
    artillery: {
      branchId: "9th_inf",
      category: "artillery",
      shortLabel: "ARTILLERY",
      hardwareLabel: "105mm Howitzer in Battle",
      audioUrl: `${SFX_DIR}/9th_inf_artillery.mp3`,
      gain: 0.96,
    },
    comms: {
      branchId: "9th_inf",
      category: "comms",
      shortLabel: "COMMS",
      hardwareLabel: "1944 Normandy Takes Cover & Commands",
      audioUrl: `${SFX_DIR}/9th_inf_comms.mp3`,
      gain: 0.9,
    },
  },
  "2nd_armd": {
    gunfire: {
      branchId: "2nd_armd",
      category: "gunfire",
      shortLabel: "GUNFIRE",
      hardwareLabel: ".50-Cal Turret Machine Gun",
      audioUrl: `${SFX_DIR}/2nd_armd_gunfire.mp3`,
      gain: 0.92,
    },
    engine: {
      branchId: "2nd_armd",
      category: "engine",
      shortLabel: "ENGINE",
      hardwareLabel: "WWII Armor Tanks & Treads",
      audioUrl: `${SFX_DIR}/2nd_armd_engine.mp3`,
      gain: 0.8,
    },
    artillery: {
      branchId: "2nd_armd",
      category: "artillery",
      shortLabel: "ARTILLERY",
      hardwareLabel: "75mm Sherman Gun Sequence",
      audioUrl: `${SFX_DIR}/2nd_armd_artillery.mp3`,
      gain: 0.96,
    },
    comms: {
      branchId: "2nd_armd",
      category: "comms",
      shortLabel: "COMMS",
      hardwareLabel: "1945 Tank Combat Radio Traffic",
      audioUrl: `${SFX_DIR}/2nd_armd_comms.mp3`,
      gain: 0.88,
    },
  },
  "8th_af": {
    gunfire: {
      branchId: "8th_af",
      category: "gunfire",
      shortLabel: "GUNFIRE",
      hardwareLabel: "WWII Dogfight & .50-Cal Wing Guns",
      audioUrl: `${SFX_DIR}/8th_af_gunfire.mp3`,
      gain: 0.92,
    },
    engine: {
      branchId: "8th_af",
      category: "engine",
      shortLabel: "ENGINE",
      hardwareLabel: "WWII Fighter Flyby & Dive Whine",
      audioUrl: `${SFX_DIR}/8th_af_engine.mp3`,
      gain: 0.78,
    },
    artillery: {
      branchId: "8th_af",
      category: "artillery",
      shortLabel: "ARTILLERY",
      hardwareLabel: "Intense Heavy Flak & Artillery",
      audioUrl: `${SFX_DIR}/8th_af_artillery.mp3`,
      gain: 0.95,
    },
    comms: {
      branchId: "8th_af",
      category: "comms",
      shortLabel: "COMMS",
      hardwareLabel: "1944 Night Convoy Anti-Aircraft Radio",
      audioUrl: `${SFX_DIR}/8th_af_comms.mp3`,
      gain: 0.88,
    },
  },
};

export function makeSfxKey(branchId: TheaterBranchId, category: SfxCategory): SfxKey {
  return `${branchId}:${category}`;
}

interface ActiveChannel {
  key: SfxKey;
  preset: SfxPreset;
  cancelled: boolean;
  stop: () => void;
}

type SfxListener = (activeKeys: Set<SfxKey>, activeLabels: string[]) => void;

class TheaterSfxEngine {
  private ctx: AudioContext | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private masterGain: GainNode | null = null;
  private bufferCache = new Map<string, AudioBuffer>();
  private channels = new Map<SfxKey, ActiveChannel>();
  private listeners = new Set<SfxListener>();

  subscribe(cb: SfxListener): () => void {
    this.listeners.add(cb);
    cb(new Set(this.channels.keys()), this.getActiveLabels());
    return () => {
      this.listeners.delete(cb);
    };
  }

  private getActiveLabels(): string[] {
    return Array.from(this.channels.values()).map((c) => c.preset.hardwareLabel);
  }

  private syncDucking() {
    const hasComms = Array.from(this.channels.values()).some((c) => c.preset.category === "comms");
    deckScore.setDucked("theater-comms", hasComms);
  }

  private emit() {
    this.syncDucking();
    const keys = new Set(this.channels.keys());
    const labels = this.getActiveLabels();
    this.listeners.forEach((cb) => cb(keys, labels));
  }

  private ensureGraph(): { ctx: AudioContext; out: AudioNode } | null {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -12;
      this.compressor.knee.value = 14;
      this.compressor.ratio.value = 4.5;
      this.compressor.attack.value = 0.003;
      this.compressor.release.value = 0.14;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.94;

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }

    return { ctx: this.ctx, out: this.compressor! };
  }

  private async loadBuffer(ctx: AudioContext, url: string): Promise<AudioBuffer> {
    const cached = this.bufferCache.get(url);
    if (cached) return cached;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const arr = await res.arrayBuffer();
    const decoded = await ctx.decodeAudioData(arr);
    this.bufferCache.set(url, decoded);
    return decoded;
  }

  private playViaHtmlAudio(preset: SfxPreset, channel: ActiveChannel) {
    const audio = new Audio(preset.audioUrl);
    audio.loop = true;
    audio.volume = Math.min(1, preset.gain);

    channel.stop = () => {
      channel.cancelled = true;
      try {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      } catch {
        // ignore
      }
    };

    void audio.play().catch(() => {
      if (!channel.cancelled && this.channels.get(channel.key) === channel) {
        this.channels.delete(channel.key);
        this.emit();
      }
    });
  }

  toggle(branchId: TheaterBranchId, category: SfxCategory) {
    const key = makeSfxKey(branchId, category);
    const existing = this.channels.get(key);
    if (existing) {
      existing.stop();
      this.channels.delete(key);
      this.emit();
      return;
    }

    const preset = BRANCH_SFX_PRESETS[branchId][category];
    const channel: ActiveChannel = {
      key,
      preset,
      cancelled: false,
      stop: () => {
        channel.cancelled = true;
      },
    };
    this.channels.set(key, channel);
    this.emit();

    const graph = this.ensureGraph();
    if (!graph) {
      this.playViaHtmlAudio(preset, channel);
      return;
    }

    const { ctx, out } = graph;
    void this.loadBuffer(ctx, preset.audioUrl)
      .then((buffer) => {
        if (channel.cancelled || this.channels.get(key) !== channel) return;

        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;

        const gainNode = ctx.createGain();
        const now = ctx.currentTime;
        gainNode.gain.setValueAtTime(0.001, now);
        gainNode.gain.linearRampToValueAtTime(preset.gain, now + 0.04);

        src.connect(gainNode);
        gainNode.connect(out);
        src.start(now);

        channel.stop = () => {
          if (channel.cancelled) return;
          channel.cancelled = true;
          const t = ctx.currentTime;
          try {
            gainNode.gain.cancelScheduledValues(t);
            gainNode.gain.setValueAtTime(Math.max(0.0001, gainNode.gain.value), t);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
          } catch {
            // ignore
          }
          window.setTimeout(() => {
            try {
              src.stop();
              src.disconnect();
              gainNode.disconnect();
            } catch {
              // ignore
            }
          }, 100);
        };
      })
      .catch(() => {
        if (!channel.cancelled && this.channels.get(key) === channel) {
          this.playViaHtmlAudio(preset, channel);
        }
      });
  }

  toggleTheaterComms(theater: "pacific" | "europe") {
    if (theater === "pacific") {
      // Toggle Pacific USMC Iwo Jima Landing & Shouts + CV-6 / USN comms cleanly
      const primaryKey = makeSfxKey("1st_mar", "comms");
      const secondaryKey = makeSfxKey("usn", "comms");
      if (this.channels.has(primaryKey) || this.channels.has(secondaryKey)) {
        if (this.channels.has(primaryKey)) this.toggle("1st_mar", "comms");
        if (this.channels.has(secondaryKey)) this.toggle("usn", "comms");
      } else {
        this.toggle("1st_mar", "comms");
      }
      return;
    }

    const primaryKey = makeSfxKey("9th_inf", "comms");
    const secondaryKey = makeSfxKey("2nd_armd", "comms");
    if (this.channels.has(primaryKey) || this.channels.has(secondaryKey)) {
      if (this.channels.has(primaryKey)) this.toggle("9th_inf", "comms");
      if (this.channels.has(secondaryKey)) this.toggle("2nd_armd", "comms");
    } else {
      this.toggle("9th_inf", "comms");
    }
  }

  stopAll() {
    if (this.channels.size === 0) return;
    this.channels.forEach((ch) => ch.stop());
    this.channels.clear();
    this.emit();
  }
}

export const theaterSfx = new TheaterSfxEngine();
