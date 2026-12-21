import { useEffect, useMemo, useRef, useState } from "react";
import {
  geoGraticule10,
  geoInterpolate,
  geoNaturalEarth1,
  geoPath,
  type GeoPermissibleObjects,
} from "d3-geo";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json";
import { Maximize2, Pause, Play, RotateCcw } from "lucide-react";
import type {
  CampaignStop,
  CampaignTheaterMapConfig,
} from "../data/campaignMapData";

export interface CampaignInspectPayload {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

interface CampaignWorldMapProps {
  config: CampaignTheaterMapConfig;
  onInspectPhoto?: (payload: CampaignInspectPayload) => void;
}

const MAP_WIDTH = 920;
const MAP_HEIGHT = 460;
const LEG_DURATION_MS = 2300;
const SAMPLES_PER_LEG = 48;

const COUNTRIES_GEOJSON: GeoPermissibleObjects = (() => {
  const topology = worldAtlas as unknown as Parameters<typeof feature>[0];
  const countriesObj = (
    worldAtlas as unknown as {
      objects: { countries: Parameters<typeof feature>[1] };
    }
  ).objects.countries;
  return feature(topology, countriesObj) as unknown as GeoPermissibleObjects;
})();

const GRATICULE_GEOJSON: GeoPermissibleObjects = geoGraticule10();

function resolveAssetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\/+/, "")}`;
}

function formatKm(km: number): string {
  return `${Math.round(km).toLocaleString("en-US")} KM`;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function sampleLegCoords(
  from: CampaignStop,
  to: CampaignStop
): Array<[number, number]> {
  const interp = geoInterpolate([from.lon, from.lat], [to.lon, to.lat]);
  const coords: Array<[number, number]> = [];
  for (let i = 0; i <= SAMPLES_PER_LEG; i += 1) {
    coords.push(interp(i / SAMPLES_PER_LEG));
  }
  return coords;
}

export function CampaignWorldMap({
  config,
  onInspectPhoto,
}: CampaignWorldMapProps) {
  const maxProgress = Math.max(0, config.stops.length - 1);
  const totalKm = config.stops[maxProgress]?.cumulativeKm ?? 0;

  const [progress, setProgress] = useState<number>(() =>
    prefersReducedMotion() ? maxProgress : 0
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(
    () => !prefersReducedMotion() && maxProgress > 0
  );
  const progressRef = useRef<number>(progress);
  progressRef.current = progress;

  // Reset & restart when switching theaters
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const nextProgress = reduced ? maxProgress : 0;
    progressRef.current = nextProgress;
    setProgress(nextProgress);
    setIsPlaying(!reduced && maxProgress > 0);
  }, [config.id, maxProgress]);

  // Smooth RAF playback across legs
  useEffect(() => {
    if (!isPlaying || maxProgress <= 0) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(80, Math.max(0, now - lastTime));
      lastTime = now;
      const next = Math.min(maxProgress, progressRef.current + dt / LEG_DURATION_MS);
      progressRef.current = next;
      setProgress(next);

      if (next >= maxProgress) {
        setIsPlaying(false);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, maxProgress]);

  // Build projection + static geometry memoized per theater
  const mapGeometry = useMemo(() => {
    const fitCollection: GeoPermissibleObjects = {
      type: "MultiPoint",
      coordinates: config.fitBounds,
    };

    const projection = geoNaturalEarth1()
      .rotate(config.rotation)
      .fitExtent(
        [
          [config.padding, config.padding],
          [MAP_WIDTH - config.padding, MAP_HEIGHT - config.padding],
        ],
        fitCollection
      );

    const pathGen = geoPath(projection);
    const landPath = pathGen(COUNTRIES_GEOJSON) || "";
    const graticulePath = pathGen(GRATICULE_GEOJSON) || "";

    const legSamples = config.stops.slice(0, -1).map((stop, idx) =>
      sampleLegCoords(stop, config.stops[idx + 1])
    );

    const fullPreviewPaths = legSamples.map(
      (coords) =>
        pathGen({
          type: "LineString",
          coordinates: coords,
        }) || ""
    );

    const projectedStops = config.stops.map((stop) => {
      const xy = projection([stop.lon, stop.lat]) || [0, 0];
      return { stop, x: xy[0], y: xy[1] };
    });

    return {
      projection,
      pathGen,
      landPath,
      graticulePath,
      legSamples,
      fullPreviewPaths,
      projectedStops,
    };
  }, [config]);

  // Determine active stop index & interpolated leading-edge coordinates
  const clamped = Math.max(0, Math.min(maxProgress, progress));
  const activeIndex = Math.min(maxProgress, Math.floor(clamped + 0.001));
  const activeStop = config.stops[activeIndex] ?? config.stops[0];

  const legIdx = Math.min(Math.max(0, maxProgress - 1), Math.floor(clamped));
  const legFrac = maxProgress === 0 ? 0 : clamped >= maxProgress ? 1 : clamped - legIdx;

  const liveKm = useMemo(() => {
    if (maxProgress === 0) return totalKm;
    const fromStop = config.stops[legIdx];
    const toStop = config.stops[legIdx + 1];
    if (!fromStop || !toStop) return totalKm;
    return fromStop.cumulativeKm + (toStop.cumulativeKm - fromStop.cumulativeKm) * legFrac;
  }, [config.stops, legIdx, legFrac, maxProgress, totalKm]);

  const traveledSegments = useMemo(() => {
    const paths: string[] = [];
    const { legSamples, pathGen, projection } = mapGeometry;
    let tipPoint: [number, number] | null = null;

    for (let i = 0; i < legSamples.length; i += 1) {
      if (clamped <= i) break;
      const coords = legSamples[i];
      if (clamped >= i + 1) {
        const d = pathGen({ type: "LineString", coordinates: coords });
        if (d) paths.push(d);
        const endCoord = coords[coords.length - 1];
        const pt = projection(endCoord);
        if (pt) tipPoint = [pt[0], pt[1]];
      } else {
        const frac = clamped - i;
        const maxIdx = Math.max(1, Math.floor(frac * (coords.length - 1)));
        const partial = coords.slice(0, maxIdx + 1);
        const fromStop = config.stops[i];
        const toStop = config.stops[i + 1];
        if (fromStop && toStop) {
          const exactCoord = geoInterpolate(
            [fromStop.lon, fromStop.lat],
            [toStop.lon, toStop.lat]
          )(frac);
          partial[partial.length - 1] = exactCoord;
          const pt = projection(exactCoord);
          if (pt) tipPoint = [pt[0], pt[1]];
        }
        const d = pathGen({ type: "LineString", coordinates: partial });
        if (d) paths.push(d);
      }
    }

    if (!tipPoint && mapGeometry.projectedStops[0]) {
      tipPoint = [
        mapGeometry.projectedStops[0].x,
        mapGeometry.projectedStops[0].y,
      ];
    }

    return { paths, tipPoint };
  }, [clamped, config.stops, mapGeometry]);

  const pctComplete = totalKm > 0 ? Math.min(100, (liveKm / totalKm) * 100) : 0;

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else if (progress >= maxProgress - 0.01) {
      progressRef.current = 0;
      setProgress(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    progressRef.current = 0;
    setProgress(0);
    setIsPlaying(true);
  };

  const handleJumpToStop = (idx: number) => {
    setIsPlaying(false);
    progressRef.current = idx;
    setProgress(idx);
  };

  const handleScrub = (value: number) => {
    setIsPlaying(false);
    progressRef.current = value;
    setProgress(value);
  };

  const isWw2 = config.era === "ww2";
  const cssVars = {
    "--cmap-accent": config.accent,
    "--cmap-accent-2": config.secondaryAccent,
  } as React.CSSProperties;

  return (
    <div
      className={`cmap-shell ${isWw2 ? "is-ww2" : "is-coldwar87"}`}
      style={cssVars}
    >
      <div className="cmap-main-grid">
        {/* LEFT: REAL GEOGRAPHIC ATLAS STAGE */}
        <div className="cmap-stage">
          <div className="cmap-stage-hud">
            <div className="cmap-stage-title">
              <b>{config.title}</b>
              <span>{config.subtitle}</span>
            </div>
            <div className="cmap-scale-readout">
              <small>CUMULATIVE ADVANCE</small>
              <strong>{formatKm(liveKm)}</strong>
            </div>
          </div>

          <div className="cmap-svg-frame" key={config.id}>
            <svg
              className="cmap-svg"
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={`${config.title} animated world campaign map`}
            >
              <defs>
                <filter
                  id={`cmap-glow-${config.id}`}
                  x="-30%"
                  y="-30%"
                  width="160%"
                  height="160%"
                >
                  <feGaussianBlur stdDeviation="3.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id={`cmap-vignette-${config.id}`} cx="50%" cy="50%" r="72%">
                  <stop offset="68%" stopColor="transparent" />
                  <stop offset="100%" stopColor="rgba(0, 0, 0, 0.42)" />
                </radialGradient>
              </defs>

              {/* Ocean backdrop */}
              <rect
                x="0"
                y="0"
                width={MAP_WIDTH}
                height={MAP_HEIGHT}
                className="cmap-ocean"
              />

              {/* Subtle lat/lon graticule */}
              <path d={mapGeometry.graticulePath} className="cmap-graticule" />

              {/* Real country borders from world-atlas */}
              <path d={mapGeometry.landPath} className="cmap-land" />

              {/* Faint dashed full route preview */}
              <g className="cmap-preview-routes" aria-hidden="true">
                {mapGeometry.fullPreviewPaths.map((d, idx) => (
                  <path key={`prev-${idx}`} d={d} className="cmap-route-preview" />
                ))}
              </g>

              {/* Active traveled geodesic legs */}
              <g
                className="cmap-active-routes"
                filter={`url(#cmap-glow-${config.id})`}
                aria-hidden="true"
              >
                {traveledSegments.paths.map((d, idx) => (
                  <path key={`act-${idx}`} d={d} className="cmap-route-active" />
                ))}
              </g>

              {/* Moving tip beacon */}
              {traveledSegments.tipPoint && (
                <g
                  transform={`translate(${traveledSegments.tipPoint[0]}, ${traveledSegments.tipPoint[1]})`}
                  className="cmap-tip-marker"
                  aria-hidden="true"
                >
                  <circle r="11" className="cmap-tip-pulse" />
                  <circle r="4.6" className="cmap-tip-core" />
                </g>
              )}

              {/* Clickable stop markers */}
              <g className="cmap-stops">
                {mapGeometry.projectedStops.map(({ stop, x, y }, idx) => {
                  const isActive = idx === activeIndex;
                  const isReached = clamped >= idx - 0.01;
                  const dx = stop.labelDx ?? 0;
                  const dy = stop.labelDy ?? -14;
                  const anchor = stop.labelAnchor ?? "middle";

                  return (
                    <g
                      key={stop.id}
                      transform={`translate(${x}, ${y})`}
                      className={`cmap-stop ${isReached ? "is-reached" : ""} ${
                        isActive ? "is-active" : ""
                      }`}
                      role="button"
                      tabIndex={0}
                      aria-label={`Jump to stop ${stop.order}: ${stop.title} (${stop.dateLabel})`}
                      onClick={() => handleJumpToStop(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleJumpToStop(idx);
                        }
                      }}
                    >
                      <circle r="18" fill="transparent" />
                      {isActive && <circle r="12" className="cmap-stop-ring" />}
                      <circle
                        r={isActive ? 6.5 : isReached ? 5 : 4}
                        className="cmap-stop-dot"
                      />
                      <text
                        x={dx}
                        y={dy}
                        textAnchor={anchor}
                        className="cmap-stop-label"
                      >
                        {stop.shortLabel}
                      </text>
                      <text
                        x={dx}
                        y={dy + 11}
                        textAnchor={anchor}
                        className="cmap-stop-date"
                      >
                        {stop.dateLabel}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Soft theater vignette */}
              <rect
                x="0"
                y="0"
                width={MAP_WIDTH}
                height={MAP_HEIGHT}
                fill={`url(#cmap-vignette-${config.id})`}
                pointerEvents="none"
              />
            </svg>
          </div>

          <div className="cmap-scale-footer">
            <span>{config.scaleSummary}</span>
            <div className="cmap-progress-track" aria-hidden="true">
              <div
                className="cmap-progress-fill"
                style={{ width: `${pctComplete}%` }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT: ACTIVE STOP DOSSIER */}
        <aside className="cmap-dossier" aria-live="polite">
          <div className="cmap-dossier-top">
            <span className="cmap-dossier-step">
              STOP {String(activeStop.order).padStart(2, "0")} /{" "}
              {String(config.stops.length).padStart(2, "0")}
            </span>
            <span className="cmap-dossier-date">{activeStop.dateLabel}</span>
          </div>

          <div className="cmap-dossier-head">
            {activeStop.insignia && (
              <div className="cmap-dossier-insignia">
                <img
                  src={resolveAssetUrl(activeStop.insignia)}
                  alt={activeStop.insigniaAlt || `${activeStop.title} emblem`}
                  loading="lazy"
                />
              </div>
            )}
            <div className="cmap-dossier-title-wrap">
              <h3>{activeStop.title}</h3>
              <span className="cmap-dossier-km">
                {formatKm(activeStop.cumulativeKm)} OF {formatKm(totalKm)}
              </span>
            </div>
          </div>

          {activeStop.photo ? (
            <figure className="cmap-dossier-figure">
              <button
                type="button"
                className={`cmap-dossier-photo ${onInspectPhoto ? "is-clickable" : ""}`}
                onClick={() => {
                  if (!onInspectPhoto || !activeStop.photo) return;
                  onInspectPhoto({
                    src: resolveAssetUrl(activeStop.photo),
                    alt: activeStop.photoCaption || activeStop.title,
                    title: `${activeStop.title} · ${activeStop.dateLabel}`,
                    caption: `${activeStop.photoCaption || activeStop.title} — ${activeStop.brief}`,
                  });
                }}
                disabled={!onInspectPhoto}
                title={onInspectPhoto ? "Inspect archival photograph" : undefined}
              >
                <img
                  src={resolveAssetUrl(activeStop.photo)}
                  alt={activeStop.photoCaption || activeStop.title}
                  referrerPolicy="no-referrer"
                />
                {onInspectPhoto && (
                  <span className="cmap-photo-expand">
                    <Maximize2 size={10} /> ENLARGE
                  </span>
                )}
              </button>
              {activeStop.photoCaption && (
                <figcaption className="cmap-dossier-caption">
                  {activeStop.photoCaption}
                </figcaption>
              )}
            </figure>
          ) : (
            <div className="cmap-dossier-intel-card">
              <div className="cmap-intel-row">
                <small>DISTANCE LOG</small>
                <b>{formatKm(activeStop.cumulativeKm)}</b>
              </div>
              <div className="cmap-intel-meter">
                <i style={{ width: `${pctComplete}%` }} />
              </div>
              <div className="cmap-intel-meta">
                <span>{activeStop.kind === "victory" ? "CAMPAIGN FINALE" : activeStop.kind === "climax" ? "MAJOR CLIMAX" : activeStop.kind === "start" ? "OPENING SECTOR" : "THEATER PIVOT"}</span>
                <span>{Math.round(pctComplete)}% COMPLETE</span>
              </div>
            </div>
          )}

          <div className="cmap-dossier-meta">
            <div>
              <small>FORCES</small>
              <b>{activeStop.units}</b>
            </div>
            <div>
              <small>HARDWARE</small>
              <b>{activeStop.hardware}</b>
            </div>
          </div>

          <p className="cmap-dossier-brief">{activeStop.brief}</p>
        </aside>
      </div>

      {/* BOTTOM PLAYBACK SCRUBBER & STOP TICKS */}
      <div className="cmap-controls">
        <div className="cmap-ctrl-buttons">
          <button
            type="button"
            className="cmap-ctrl-btn is-primary"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause campaign journey" : "Play campaign journey"}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            <span>{isPlaying ? "PAUSE" : progress >= maxProgress - 0.01 ? "REPLAY" : "PLAY"}</span>
          </button>
          <button
            type="button"
            className="cmap-ctrl-btn"
            onClick={handleReplay}
            aria-label="Restart campaign journey from stop 1"
          >
            <RotateCcw size={12} />
            <span>RESET</span>
          </button>
        </div>

        <div className="cmap-scrubber-wrap">
          <input
            type="range"
            className="cmap-scrubber"
            min={0}
            max={maxProgress}
            step={0.01}
            value={clamped}
            aria-label="Scrub campaign journey across years"
            onChange={(e) => handleScrub(parseFloat(e.target.value))}
          />
          <div className="cmap-stop-ticks">
            {config.stops.map((stop, idx) => (
              <button
                key={`tick-${stop.id}`}
                type="button"
                className={`cmap-tick-btn ${idx === activeIndex ? "is-active" : ""} ${
                  clamped >= idx - 0.01 ? "is-reached" : ""
                }`}
                onClick={() => handleJumpToStop(idx)}
              >
                <span className="cmap-tick-dot" />
                <span className="cmap-tick-label">{stop.shortLabel}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
