import { deckScore } from "./deckScore";

export type NewsreelClipId = "eisenhower" | "roosevelt" | "correspondent";

export interface NewsreelClip {
  id: NewsreelClipId;
  label: string;
  source: string;
  date: string;
  archiveUrl: string;
  transcript: string;
}

const BASE_URL = import.meta.env?.BASE_URL || "/";

export const NEWSREEL_CLIPS: NewsreelClip[] = [
  {
    id: "eisenhower",
    label: "EISENHOWER · D-DAY ORDER",
    source: "SHAEF Broadcast · Gen. Dwight D. Eisenhower",
    date: "6 JUN 1944",
    archiveUrl: `${BASE_URL}assets/audio/eisenhower_dday_1944.mp3`,
    transcript:
      "Soldiers, Sailors, and Airmen of the Allied Expeditionary Force! You are about to embark upon the Great Crusade, toward which we have striven these many months. The eyes of the world are upon you.",
  },
  {
    id: "roosevelt",
    label: "FDR · DAY OF INFAMY",
    source: "Congressional Address · Pres. Franklin D. Roosevelt",
    date: "8 DEC 1941",
    archiveUrl: `${BASE_URL}assets/audio/fdr_infamy_1941.mp3`,
    transcript:
      "Mr. Vice President, Mr. Speaker, Members of the Senate and of the House of Representatives: Yesterday, December 7th, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan… I ask that the Congress declare that since the unprovoked and dastardly attack by Japan on Sunday, December 7th, 1941, a state of war has existed between the United States and the Japanese Empire.",
  },
  {
    id: "correspondent",
    label: "USMC WIRE · IWO JIMA",
    source: "USMC Combat Correspondent · Sgt. Alvin Josephy Jr.",
    date: "MAR 1945",
    archiveUrl: `${BASE_URL}assets/audio/usmc_iwo_jima_1945.mp3`,
    transcript:
      "This is Staff Sergeant Alvin Josephy Jr. We are on one of the runways of Motoyama Airfield Number 1, and all around us is a scene of desolation and death.",
  },
];

type StateCallback = (state: {
  playingId: NewsreelClipId | null;
  statusText: string;
}) => void;

function formatTimecode(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

class NewsreelAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private humOsc: OscillatorNode | null = null;
  private bedGain: GainNode | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private currentId: NewsreelClipId | null = null;
  private listeners = new Set<StateCallback>();

  subscribe(cb: StateCallback): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private emit(playingId: NewsreelClipId | null, statusText: string) {
    deckScore.setDucked("newsreel", Boolean(playingId));
    this.listeners.forEach((cb) => cb({ playingId, statusText }));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private startOpticalBed() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.stopOpticalBed();

    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.04 * white) / 1.04;
      const crackle = Math.random() < 0.0018 ? (Math.random() * 2 - 1) * 0.35 : 0;
      const sprocket = i % Math.floor(sampleRate / 24) < 16 ? 0.035 : 0;
      data[i] = lastOut * 0.36 + crackle + sprocket * (Math.random() - 0.5);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 1400;
    bandpass.Q.value = 0.85;

    const hum = ctx.createOscillator();
    hum.type = "sine";
    hum.frequency.value = 60;

    const humGain = ctx.createGain();
    humGain.gain.value = 0.008;

    const masterBed = ctx.createGain();
    masterBed.gain.value = 0.045;

    noise.connect(bandpass);
    bandpass.connect(masterBed);
    hum.connect(humGain);
    humGain.connect(masterBed);
    masterBed.connect(ctx.destination);

    noise.start();
    hum.start();

    this.noiseSource = noise;
    this.humOsc = hum;
    this.bedGain = masterBed;
  }

  private stopOpticalBed() {
    try {
      this.noiseSource?.stop();
      this.noiseSource?.disconnect();
    } catch {
      // ignore already stopped
    }
    try {
      this.humOsc?.stop();
      this.humOsc?.disconnect();
    } catch {
      // ignore already stopped
    }
    try {
      this.bedGain?.disconnect();
    } catch {
      // ignore
    }
    this.noiseSource = null;
    this.humOsc = null;
    this.bedGain = null;
  }

  toggle(clip: NewsreelClip) {
    if (this.currentId === clip.id) {
      this.stop();
      return;
    }
    this.stop();
    this.currentId = clip.id;

    this.emit(clip.id, `LOADING ARCHIVE · ${clip.date}`);

    const audio = new Audio(clip.archiveUrl);
    audio.preload = "auto";
    audio.volume = 0.96;
    this.audioEl = audio;

    const updateStatus = () => {
      if (this.currentId !== clip.id) return;
      const cur = formatTimecode(audio.currentTime);
      const dur = Number.isFinite(audio.duration) ? formatTimecode(audio.duration) : "0:30";
      this.emit(clip.id, `ARCHIVE REEL · ${cur} / ${dur}`);
    };

    audio.addEventListener("timeupdate", updateStatus);
    audio.addEventListener("loadedmetadata", updateStatus);
    audio.addEventListener("ended", () => {
      if (this.currentId === clip.id) {
        this.stop();
      }
    });
    audio.addEventListener("error", () => {
      if (this.currentId === clip.id) {
        this.stopOpticalBed();
        this.currentId = null;
        this.audioEl = null;
        this.emit(null, "ARCHIVE PLAYBACK UNAVAILABLE");
      }
    });

    this.startOpticalBed();

    audio
      .play()
      .then(() => {
        if (this.currentId === clip.id) {
          updateStatus();
        }
      })
      .catch(() => {
        if (this.currentId === clip.id) {
          this.stop();
        }
      });
  }

  stop() {
    this.currentId = null;
    if (this.audioEl) {
      try {
        this.audioEl.pause();
        this.audioEl.removeAttribute("src");
        this.audioEl.load();
      } catch {
        // ignore
      }
      this.audioEl = null;
    }
    this.stopOpticalBed();
    this.emit(null, "");
  }
}

export const newsreelAudio = new NewsreelAudioEngine();
