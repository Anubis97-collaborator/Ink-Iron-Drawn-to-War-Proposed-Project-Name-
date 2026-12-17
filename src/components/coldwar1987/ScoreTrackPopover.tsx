import { useState, type FormEvent } from "react";
import { FolderOpen, Link2, RotateCcw, X } from "lucide-react";
import {
  COLD_WAR_SCORE_TRACKS,
  COLD_WAR_SCORE_TRACK_META,
  type ColdWarScoreTrack,
  type CustomScoreSlotState,
} from "../../utils/coldWarScorePresets";

interface ScoreTrackPopoverProps {
  activeTrack: ColdWarScoreTrack;
  slots: Record<ColdWarScoreTrack, CustomScoreSlotState>;
  onClose: () => void;
  onSelectTrack: (trackId: ColdWarScoreTrack) => void;
  onUploadFile: (trackId: ColdWarScoreTrack, file: File) => Promise<unknown>;
  onSubmitUrl: (
    trackId: ColdWarScoreTrack,
    url: string
  ) => Promise<{ ok: true } | { ok: false; error: string }>;
  onResetTrack: (trackId: ColdWarScoreTrack) => Promise<void>;
}

export function ScoreTrackPopover({
  activeTrack,
  slots,
  onClose,
  onSelectTrack,
  onUploadFile,
  onSubmitUrl,
  onResetTrack,
}: ScoreTrackPopoverProps) {
  const [urlDrafts, setUrlDrafts] = useState<Record<ColdWarScoreTrack, string>>(() => ({
    anthem86: !slots.anthem86.isDefault && slots.anthem86.sourceType !== "file" ? slots.anthem86.url : "",
    sdi87: !slots.sdi87.isDefault && slots.sdi87.sourceType !== "file" ? slots.sdi87.url : "",
  }));

  const handleUrlSubmit = async (e: FormEvent, trackId: ColdWarScoreTrack) => {
    e.preventDefault();
    await onSubmitUrl(trackId, urlDrafts[trackId] ?? "");
  };

  return (
    <div
      className="score-track-popover"
      role="dialog"
      aria-label="1986 and 1987 soundtrack source manager"
    >
      <div className="score-popover-head">
        <div>
          <span className="score-popover-kicker">YOUTUBE STREAMING + CUSTOM AUDIO</span>
          <h3>1986–1987 SOUNDTRACK SOURCES</h3>
        </div>
        <button
          type="button"
          className="score-popover-close"
          onClick={onClose}
          aria-label="Close track loader"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="score-popover-slots">
        {COLD_WAR_SCORE_TRACKS.map((trackId) => {
          const meta = COLD_WAR_SCORE_TRACK_META[trackId];
          const slot = slots[trackId];
          const isCurrent = activeTrack === trackId;

          const statusLabel =
            slot.sourceType === "youtube"
              ? slot.isDefault
                ? "YOUTUBE · BUILT-IN"
                : "YOUTUBE · CUSTOM"
              : slot.sourceType === "file"
              ? "FILE READY"
              : "AUDIO URL READY";

          return (
            <section
              key={trackId}
              className={`score-slot-card is-${trackId} ${isCurrent ? "is-current" : ""}`}
              aria-label={meta.fullTitle}
            >
              <div className="score-slot-head">
                <button
                  type="button"
                  className="score-slot-select"
                  onClick={() => onSelectTrack(trackId)}
                >
                  <span className={`score-slot-year is-${trackId}`}>{meta.year}</span>
                  <span className="score-slot-title">
                    <b>{meta.artist}</b> — {meta.trackName}
                  </span>
                </button>
                <span className="score-slot-status is-loaded">{statusLabel}</span>
              </div>

              <div className="score-slot-loaded-row">
                <span className="score-slot-filename" title={slot.label}>
                  {slot.label}
                </span>
                {!slot.isDefault && (
                  <button
                    type="button"
                    className="score-slot-clear"
                    onClick={() => {
                      setUrlDrafts((prev) => ({ ...prev, [trackId]: "" }));
                      void onResetTrack(trackId);
                    }}
                    aria-label={`Reset ${meta.fullTitle} to built-in YouTube`}
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>RESET DEFAULT</span>
                  </button>
                )}
              </div>

              <div className="score-slot-actions">
                <form
                  className="score-url-form"
                  onSubmit={(e) => void handleUrlSubmit(e, trackId)}
                >
                  <Link2 className="w-3 h-3 shrink-0 text-[#6e8185]" aria-hidden="true" />
                  <input
                    type="text"
                    inputMode="url"
                    value={urlDrafts[trackId] ?? ""}
                    onChange={(e) =>
                      setUrlDrafts((prev) => ({ ...prev, [trackId]: e.target.value }))
                    }
                    placeholder="YouTube URL or direct .mp3 link"
                    aria-label={`YouTube or audio URL for ${meta.fullTitle}`}
                  />
                  <button type="submit">LOAD URL</button>
                </form>

                <label className="score-file-btn">
                  <FolderOpen className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>
                    {slot.sourceType === "file"
                      ? "REPLACE LOCAL AUDIO FILE"
                      : "OR UPLOAD LOCAL AUDIO FILE"}
                  </span>
                  <input
                    type="file"
                    accept="audio/*,.mp3,.wav,.ogg,.m4a,.flac"
                    aria-label={`Upload audio file for ${meta.fullTitle}`}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        void onUploadFile(trackId, file);
                      }
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>

              {slot.error && (
                <p className="score-slot-error" role="alert">
                  {slot.error}
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
