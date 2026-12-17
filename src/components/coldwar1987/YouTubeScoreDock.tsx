import { useEffect, useState } from "react";
import { ExternalLink, Minus, Maximize2, Square } from "lucide-react";
import {
  buildYouTubeEmbedUrl,
  COLD_WAR_SCORE_TRACK_META,
  type ColdWarScoreTrack,
  type CustomScoreSlotState,
} from "../../utils/coldWarScorePresets";

interface YouTubeScoreDockProps {
  trackId: ColdWarScoreTrack;
  slot: CustomScoreSlotState;
  popoverOpen: boolean;
  onStop: () => void;
  onEmbedError: (trackId: ColdWarScoreTrack, message: string) => void;
}

export function YouTubeScoreDock({
  trackId,
  slot,
  popoverOpen,
  onStop,
  onEmbedError,
}: YouTubeScoreDockProps) {
  const [compact, setCompact] = useState(false);
  const meta = COLD_WAR_SCORE_TRACK_META[trackId];
  const videoId = slot.youtubeId;

  useEffect(() => {
    if (!videoId) return;
    const onMessage = (event: MessageEvent) => {
      if (
        typeof event.origin !== "string" ||
        !event.origin.includes("youtube.com")
      ) {
        return;
      }
      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.event === "onError") {
          const code = Number(data.info);
          if (code === 101 || code === 150) {
            onEmbedError(
              trackId,
              "YouTube disabled embedding for this video ID — paste another YouTube link in TRACKS or upload a local file."
            );
          } else {
            onEmbedError(
              trackId,
              "YouTube stream unavailable — paste an alternate YouTube link in TRACKS or open directly on YouTube."
            );
          }
        }
      } catch {
        // ignore non-JSON messages
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [trackId, videoId, onEmbedError]);

  if (!videoId) return null;

  const embedUrl = buildYouTubeEmbedUrl(videoId);
  const watchUrl = slot.url || `https://www.youtube.com/watch?v=${videoId}`;

  return (
    <aside
      className={`yt-score-dock is-${trackId} ${popoverOpen ? "has-popover" : ""} ${
        compact ? "is-compact" : ""
      }`}
      aria-label={`Active YouTube stream: ${meta.fullTitle}`}
    >
      <div className="yt-dock-bar">
        <span className={`yt-dock-badge is-${trackId}`}>{meta.year} STREAM</span>
        <span className="yt-dock-title" title={meta.fullTitle}>
          {meta.artist} — {meta.trackName}
        </span>
        <div className="yt-dock-controls">
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="yt-dock-link"
            title="Open official video on YouTube"
            aria-label={`Open ${meta.fullTitle} on YouTube`}
          >
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="yt-dock-btn"
            onClick={() => setCompact((c) => !c)}
            title={compact ? "Expand stream monitor" : "Shrink stream monitor"}
            aria-label={compact ? "Expand stream monitor" : "Shrink stream monitor"}
          >
            {compact ? (
              <Maximize2 className="w-3 h-3" aria-hidden="true" />
            ) : (
              <Minus className="w-3 h-3" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className="yt-dock-btn is-stop"
            onClick={onStop}
            title="Stop soundtrack"
            aria-label="Stop soundtrack"
          >
            <Square className="w-2.5 h-2.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="yt-dock-frame-wrap">
        <iframe
          key={videoId}
          src={embedUrl}
          title={meta.fullTitle}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      {slot.error && (
        <p className="yt-dock-error" role="alert">
          {slot.error}
        </p>
      )}
    </aside>
  );
}
