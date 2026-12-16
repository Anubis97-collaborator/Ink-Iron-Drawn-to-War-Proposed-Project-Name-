const BASE_URL = import.meta.env?.BASE_URL || "/";

export interface DeckScoreState {
  playing: boolean;
  loading: boolean;
  ducked: boolean;
  timecode: string;
}

type ScoreListener = (state: DeckScoreState) => void;

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const t = Math.floor(seconds);
  const m = Math.floor(t / 60);
  const s = t % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

class DeckScoreEngine {
  private audio: HTMLAudioElement | null = null;
  private playing = false;
  private loading = false;
  private duckReasons = new Set<string>();
  private listeners = new Set<ScoreListener>();
  private targetVolume = 0.42;
  private duckedVolume = 0.12;

  subscribe(cb: ScoreListener): () => void {
    this.listeners.add(cb);
    cb(this.getState());
    return () => {
      this.listeners.delete(cb);
    };
  }

  private getState(): DeckScoreState {
    const cur = this.audio ? formatTime(this.audio.currentTime) : "0:00";
    return {
      playing: this.playing,
      loading: this.loading,
      ducked: this.duckReasons.size > 0,
      timecode: cur,
    };
  }

  private emit() {
    const state = this.getState();
    this.listeners.forEach((cb) => cb(state));
  }

  setDucked(reason: string, active: boolean) {
    if (active) {
      this.duckReasons.add(reason);
    } else {
      this.duckReasons.delete(reason);
    }
    if (this.audio) {
      this.audio.volume = this.duckReasons.size > 0 ? this.duckedVolume : this.targetVolume;
    }
    this.emit();
  }

  toggle() {
    if (this.playing || this.loading) {
      this.stop();
      return;
    }

    const audio = new Audio(`${BASE_URL}assets/audio/moh_main_theme.mp3`);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = this.duckReasons.size > 0 ? this.duckedVolume : this.targetVolume;
    this.audio = audio;
    this.loading = true;
    this.playing = false;
    this.emit();

    const onUpdate = () => {
      if (this.audio === audio && this.playing) {
        this.emit();
      }
    };

    audio.addEventListener("timeupdate", onUpdate);
    audio.addEventListener("error", () => {
      if (this.audio === audio) {
        this.stop();
      }
    });

    audio
      .play()
      .then(() => {
        if (this.audio === audio) {
          this.loading = false;
          this.playing = true;
          this.emit();
        }
      })
      .catch(() => {
        if (this.audio === audio) {
          this.stop();
        }
      });
  }

  stop() {
    this.playing = false;
    this.loading = false;
    if (this.audio) {
      try {
        this.audio.pause();
        this.audio.removeAttribute("src");
        this.audio.load();
      } catch {
        // ignore
      }
      this.audio = null;
    }
    this.emit();
  }
}

export const deckScore = new DeckScoreEngine();
