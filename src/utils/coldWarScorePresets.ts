export type ColdWarScoreTrack = "sdi87" | "anthem86";

export type ScoreSourceType = "youtube" | "file" | "url";

export interface ScoreTrackMetadata {
  id: ColdWarScoreTrack;
  pillLabel: string;
  playLabel: string;
  activeLabel: string;
  artist: string;
  trackName: string;
  year: string;
  fullTitle: string;
  defaultYoutubeId: string;
  defaultWatchUrl: string;
}

export interface CustomScoreSlotState {
  trackId: ColdWarScoreTrack;
  sourceType: ScoreSourceType;
  label: string;
  url: string;
  youtubeId: string | null;
  isDefault: boolean;
  error: string | null;
}

export const COLD_WAR_SCORE_TRACKS: ColdWarScoreTrack[] = ["anthem86", "sdi87"];

export const COLD_WAR_SCORE_TRACK_META: Record<ColdWarScoreTrack, ScoreTrackMetadata> = {
  anthem86: {
    id: "anthem86",
    pillLabel: "’86 COUNTDOWN",
    playLabel: "PLAY ’86 SCORE",
    activeLabel: "’86 COUNTDOWN · ON",
    artist: "Europe",
    trackName: "The Final Countdown",
    year: "1986",
    fullTitle: "Europe — The Final Countdown (1986)",
    defaultYoutubeId: "9jK-NcRmVcw",
    defaultWatchUrl: "https://www.youtube.com/watch?v=9jK-NcRmVcw",
  },
  sdi87: {
    id: "sdi87",
    pillLabel: "’87 S.D.I.",
    playLabel: "PLAY ’87 SCORE",
    activeLabel: "’87 S.D.I. · ON",
    artist: "Bonfire",
    trackName: "S.D.I.",
    year: "1987",
    fullTitle: "Bonfire — S.D.I. (1987)",
    defaultYoutubeId: "3LsY9WqxfcM",
    defaultWatchUrl: "https://www.youtube.com/watch?v=3LsY9WqxfcM",
  },
};

export function createDefaultScoreSlot(trackId: ColdWarScoreTrack): CustomScoreSlotState {
  const meta = COLD_WAR_SCORE_TRACK_META[trackId];
  return {
    trackId,
    sourceType: "youtube",
    label: `${meta.fullTitle} (YouTube)`,
    url: meta.defaultWatchUrl,
    youtubeId: meta.defaultYoutubeId,
    isDefault: true,
    error: null,
  };
}

export function createDefaultScoreSlots(): Record<ColdWarScoreTrack, CustomScoreSlotState> {
  return {
    anthem86: createDefaultScoreSlot("anthem86"),
    sdi87: createDefaultScoreSlot("sdi87"),
  };
}

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export function parseYouTubeVideoId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (YOUTUBE_ID_PATTERN.test(trimmed)) return trimmed;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const candidate = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
      return YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
    }

    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "music.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const vParam = parsed.searchParams.get("v") ?? "";
      if (YOUTUBE_ID_PATTERN.test(vParam)) return vParam;

      const segments = parsed.pathname.split("/").filter(Boolean);
      if (
        segments.length >= 2 &&
        ["embed", "shorts", "live", "v"].includes(segments[0]) &&
        YOUTUBE_ID_PATTERN.test(segments[1])
      ) {
        return segments[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function buildYouTubeEmbedUrl(videoId: string): string {
  const params = new URLSearchParams({
    autoplay: "1",
    loop: "1",
    playlist: videoId,
    enablejsapi: "1",
    rel: "0",
    playsinline: "1",
    modestbranding: "1",
  });
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

export type ClassifiedTrackUrlResult =
  | { ok: true; sourceType: "youtube"; url: string; youtubeId: string; label: string }
  | { ok: true; sourceType: "url"; url: string; youtubeId: null; label: string }
  | { ok: false; error: string };

export function classifyTrackUrl(rawUrl: string): ClassifiedTrackUrlResult {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      ok: false,
      error: "Paste a YouTube link (youtube.com / youtu.be) or a direct audio URL.",
    };
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return {
        ok: false,
        error: "Only http:// or https:// links are supported.",
      };
    }

    const ytId = parseYouTubeVideoId(trimmed);
    if (ytId) {
      return {
        ok: true,
        sourceType: "youtube",
        url: `https://www.youtube.com/watch?v=${ytId}`,
        youtubeId: ytId,
        label: `YouTube (${ytId})`,
      };
    }

    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (host.includes("youtube.com") || host === "youtu.be") {
      return {
        ok: false,
        error: "Could not find a valid YouTube video ID in that link.",
      };
    }
    if (host.includes("open.spotify.com")) {
      return {
        ok: false,
        error: "Spotify web links cannot stream directly; paste a YouTube link or upload an MP3.",
      };
    }

    const lastSegment = decodeURIComponent(
      parsed.pathname.split("/").filter(Boolean).pop() ?? ""
    );
    const label = lastSegment || parsed.hostname;
    return {
      ok: true,
      sourceType: "url",
      url: parsed.toString(),
      youtubeId: null,
      label,
    };
  } catch {
    return { ok: false, error: "Please enter a valid YouTube or audio URL." };
  }
}

const ACCEPTED_AUDIO_EXTENSIONS = [
  ".mp3",
  ".wav",
  ".ogg",
  ".m4a",
  ".aac",
  ".flac",
  ".opus",
  ".webm",
];

export function isSupportedAudioFile(fileName: string, mimeType: string): boolean {
  if (mimeType && mimeType.toLowerCase().startsWith("audio/")) {
    return true;
  }
  const lower = fileName.trim().toLowerCase();
  return ACCEPTED_AUDIO_EXTENSIONS.some((ext) => lower.endsWith(ext));
}
