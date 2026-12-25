import { useEffect, useRef, useState } from "react";
import {
  AlignJustify,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Crosshair,
  ExternalLink,
  Film,
  Flame,
  Gauge,
  Music,
  Pause,
  Play,
  Radio,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  DECK_1987_ASSETS,
  DECK_1987_BRIEFING_CLIPS,
  DECK_1987_DUOLOGY_META,
  DECK_1987_PROGRESSION_AXES,
  DECK_1987_PROLOGUE_CRAWL,
  DECK_1987_ROSTER,
  DECK_1987_SLIDE_NAMES,
  get1987ProgressionRowsByTheater,
  get1987RosterByTheater,
  type ColdWarSfxCategory,
  type ColdWarUnitId,
  type ColdWarUnitProfile,
  type Deck1987TheaterKey,
} from "../data/coldWar1987";
import {
  get1987EnemyTheaterBriefing,
  getColdWarArchivalEmbedUrl,
  getColdWarArchivalSourceUrl,
  type ColdWarEnemyTheaterId,
  type WarsawPactAllyDossier,
} from "../data/knowYourEnemies1987";
import {
  coldWarAudio,
  COLD_WAR_SCORE_TRACKS,
  COLD_WAR_SCORE_TRACK_META,
  getUnitSfxMeta,
  getUnitVoiceMeta,
  makeColdWarSfxKey,
  type ColdWarScoreTrack,
  type ColdWarSfxKey,
  type CustomScoreSlotState,
} from "../utils/coldWarAudio";
import { Armory1987Modal } from "../components/coldwar1987/Armory1987Modal";
import { ScoreTrackPopover } from "../components/coldwar1987/ScoreTrackPopover";
import { CampaignWorldMap } from "../components/CampaignWorldMap";
import { FirefightSlidePanel } from "../components/FirefightSlidePanel";
import { YouTubeScoreDock } from "../components/coldwar1987/YouTubeScoreDock";
import { CAMPAIGN_MAPS } from "../data/campaignMapData";
import {
  AbramsTacticalPlateSvg,
  UnitBadge1987,
} from "../components/coldwar1987/UnitArtwork1987";

export interface Lightbox1987Variant {
  id: string;
  label: string;
  tone?: "day" | "nvg";
  src: string;
  alt: string;
  caption?: string;
}

export interface Lightbox1987Item {
  src?: string;
  alt: string;
  title: string;
  caption: string;
  customSvg?: "abrams";
  primaryLabel?: string;
  secondarySrc?: string;
  secondaryAlt?: string;
  secondaryLabel?: string;
  variants?: Lightbox1987Variant[];
}

type Slide1987Props = {
  active: boolean;
  duologyTitle: Deck1987TheaterKey;
  onSelectDuology: (next: Deck1987TheaterKey) => void;
  onInspect?: (item: Lightbox1987Item) => void;
  onOpenArmory?: () => void;
  onGoToSlide?: (index: number) => void;
};

function PlateImage({
  src,
  alt,
  className = "",
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#192226] via-[#121719] to-[#0a0d0e] p-4 text-center ${className}`}
      >
        <span className="font-mono text-[10px] tracking-widest text-[#e29a3b] uppercase">
          1987–89 Recon Plate
        </span>
        <strong className="mt-1 text-sm font-bold text-[#e4dcc4]">
          {fallbackTitle}
        </strong>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function Kicker87({ children }: { children: React.ReactNode }) {
  return (
    <div className="kicker">
      <span className="kicker-line" />
      {children}
    </div>
  );
}

function SlideNumber87({ n, label }: { n: string; label: string }) {
  return (
    <div className="slide-number">
      <b>{n}</b>
      <span>{label}</span>
    </div>
  );
}

function Bullet87({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bullet">
      <span className="bullet-mark" />
      <p>
        <strong>{title}</strong> {children}
      </p>
    </div>
  );
}

const HERO_SPLIT_ART: Record<
  "europe" | "maritime",
  {
    left: { src: string; alt: string; className: string; fallbackTitle: string };
    right: { src: string; alt: string; className: string; fallbackTitle: string };
  }
> = {
  europe: {
    left: {
      src: DECK_1987_ASSETS.goofyAbrams1stCav,
      alt: "Part I Europe: 2nd Armored Division Sgt. Goofy spearheading Warsaw Pact liberation from West Germany to the Baltic States",
      className: "poster-split-img cw87-hero-img-europe-left",
      fallbackTitle: "Part I · Goofy M1A1 Abrams",
    },
    right: {
      src: DECK_1987_ASSETS.elmerApacheGermany,
      alt: "Part I Europe: 1-6 Cavalry AH-64 Apache dusk Hellfire strike halting a Soviet armor column in snowy German pine forests",
      className: "poster-split-img cw87-hero-img-europe-right",
      fallbackTitle: "Part I · Elmer AH-64 Apache",
    },
  },
  maritime: {
    left: {
      src: DECK_1987_ASSETS.donaldVirginiaCruiser,
      alt: "Part II Maritime: Petty Officer Donald Duck coordinating North Atlantic fleet ASW and missile defense aboard USS Virginia CGN-38",
      className: "poster-split-img cw87-hero-img-maritime-left",
      fallbackTitle: "Part II · Donald USS Virginia",
    },
    right: {
      src: DECK_1987_ASSETS.panchitoHornetHarpoon,
      alt: "Part II Maritime: Cdr. Panchito Naval Aviation F/A-18 Hornet launching Harpoon missiles over warships from the Atlantic to Crimea and Kyiv",
      className: "poster-split-img cw87-hero-img-maritime-right",
      fallbackTitle: "Part II · Panchito F/A-18 Hornet",
    },
  },
};

/* -------------------------------------------------------------------------- */
/* SLIDE 01 · HIGH CONCEPT (DUOLOGY ANCHOR)                                   */
/* -------------------------------------------------------------------------- */
function Slide01_1987({
  duologyTitle,
  onSelectDuology,
  onGoToSlide,
}: Slide1987Props) {
  const activeMeta = DECK_1987_DUOLOGY_META[duologyTitle];

  return (
    <article className={`slide hero-slide is-${duologyTitle}`}>
      <div className="poster-image">
        <div className="poster-split">
          {(["europe", "maritime"] as const).map((tid) => {
            const pair = HERO_SPLIT_ART[tid];
            const isLayerActive = duologyTitle === tid;
            return (
              <div
                key={tid}
                className={`cw87-poster-layer is-${tid} ${isLayerActive ? "is-active" : ""}`}
                aria-hidden={!isLayerActive}
              >
                <div className="poster-panel poster-panel-left">
                  <PlateImage
                    src={pair.left.src}
                    alt={pair.left.alt}
                    className={pair.left.className}
                    fallbackTitle={pair.left.fallbackTitle}
                  />
                </div>
                <div className="poster-panel poster-panel-right">
                  <PlateImage
                    src={pair.right.src}
                    alt={pair.right.alt}
                    className={pair.right.className}
                    fallbackTitle={pair.right.fallbackTitle}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="poster-seam" />
        <div className="poster-vignette" />
        <div className="poster-caption">
          {activeMeta.routeSummary} // {activeMeta.yearSpan}
        </div>
      </div>
      <div className="hero-wash" />
      <div className="hero-content cw87-hero-content">
        <Kicker87>Scope-Controlled 1987–1989 Cold War Duology</Kicker87>
        <h1 className="hero-title cw87-hero-title">
          INK <i>&amp;</i> IRON <em>II</em>
        </h1>
        <div className="hero-subtitle">
          {activeMeta.title} <span>—</span> {activeMeta.yearSpan}
        </div>
        <p className="tagline">
          “Two focused 5-hero campaigns—European Warsaw Pact liberation and
          Naval-Air-Amphibious—charting the exhaustion of the late-stage USSR.”
        </p>

        <div
          className="cw87-hero-duology-bar"
          role="tablist"
          aria-label="Select 1987–1989 Cold War Duology campaign"
        >
          {(["europe", "maritime"] as const).map((tid) => {
            const meta = DECK_1987_DUOLOGY_META[tid];
            const isSelected = duologyTitle === tid;
            return (
              <button
                key={tid}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`cw87-hero-duology-btn is-${tid} ${
                  isSelected ? "is-active" : ""
                }`}
                onClick={() => onSelectDuology(tid)}
              >
                <span>{meta.partLabel}</span>
                <b>{tid === "europe" ? "GERMANY → BALTICS" : "ATLANTIC → KYIV"}</b>
              </button>
            );
          })}
        </div>

        <div className="elevator">
          <span>{activeMeta.subtitle}</span>
          <p>{activeMeta.goalStatement}</p>
        </div>

        <div className="hero-specs" aria-label="Standout pitch pillars">
          <div className="hero-spec-cell">
            <span>STANDOUT USP</span>
            <strong>2D Toon × Cold War Realism</strong>
            <small>Gritty late-1980s combined-arms meets ink-drawn slapstick physics.</small>
          </div>
          <div className="hero-spec-cell">
            <span>AGE RATING</span>
            <strong>ESRB M · PEGI 18</strong>
            <small>Gritty, realistic military violence, blood, gore &amp; dark Cold War combat.</small>
          </div>
          <div className="hero-spec-cell">
            <span>TARGET AUDIENCE</span>
            <strong>Millennials &amp; Gen X</strong>
            <small>Retro animation fans &amp; tactical Cold War shooter veterans.</small>
          </div>
        </div>

        <button
          type="button"
          className="cw87-hero-crawl-btn"
          onClick={() => onGoToSlide?.(1)}
        >
          <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>PLAY 1987 PROLOGUE CRAWL</span>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>
      <div className="hero-stamp">
        <span>{duologyTitle === "europe" ? "PART I // EUROPE" : "PART II // MARITIME"}</span>
        <b>1987–1989</b>
        <small>DUOLOGY DECK // NO BLOAT</small>
      </div>
      <SlideNumber87 n="01" label="DUOLOGY CONCEPT" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 02 · PROLOGUE CRAWL (STAR WARS / SPACEBALLS 1987 PARODY)             */
/* -------------------------------------------------------------------------- */
function Slide02_1987_Crawl({ active, onGoToSlide }: Slide1987Props) {
  const [isPaused, setIsPaused] = useState(false);
  const [isStatic, setIsStatic] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setIsStatic(true);
    }
  }, []);

  useEffect(() => {
    if (active) {
      setIsPaused(false);
      setReplayKey((k) => k + 1);
    }
  }, [active]);

  const handleReplay = () => {
    setIsStatic(false);
    setIsPaused(false);
    setReplayKey((k) => k + 1);
  };

  return (
    <article
      className={`slide cw87-crawl-slide ${isStatic ? "is-static" : ""} ${isPaused ? "is-paused" : ""}`}
      aria-label="1987 Cold War Duology opening prologue crawl"
    >
      <div className="cw87-starfield" aria-hidden="true">
        <div className="cw87-stars cw87-stars-sm" />
        <div className="cw87-stars cw87-stars-md" />
        <div className="cw87-stars cw87-stars-lg" />
      </div>
      <div className="cw87-crawl-horizon" aria-hidden="true" />

      <div className="cw87-crawl-header">
        <p className="cw87-crawl-leadin">{DECK_1987_PROLOGUE_CRAWL.leadIn}</p>
        <div className="cw87-crawl-logo">
          <h2>{DECK_1987_PROLOGUE_CRAWL.logoTop}</h2>
          <span>{DECK_1987_PROLOGUE_CRAWL.logoSub}</span>
        </div>
        <p className="cw87-crawl-spoof">{DECK_1987_PROLOGUE_CRAWL.spoofSubtitle}</p>
      </div>

      {isStatic ? (
        <div className="cw87-crawl-static-grid">
          {DECK_1987_PROLOGUE_CRAWL.chapters.map((chapter) => (
            <section key={chapter.id} className="cw87-crawl-static-card">
              <h3>{chapter.heading}</h3>
              <p>{chapter.body}</p>
            </section>
          ))}
        </div>
      ) : (
        <div className="cw87-crawl-viewport">
          <div className="cw87-crawl-plane" key={replayKey}>
            <div className="cw87-crawl-track">
              {DECK_1987_PROLOGUE_CRAWL.chapters.map((chapter) => (
                <section key={chapter.id} className="cw87-crawl-chapter">
                  <h3>{chapter.heading}</h3>
                  <p>{chapter.body}</p>
                </section>
              ))}
              <p className="cw87-crawl-endmark">
                ★ END OF PROLOGUE · ENTERING 1987 EUROPE &amp; MARITIME THEATERS ★
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="cw87-crawl-controls" role="group" aria-label="Opening crawl playback controls">
        <button
          type="button"
          className={`cw87-crawl-ctrl-btn ${!isStatic && !isPaused ? "is-active" : ""}`}
          disabled={isStatic}
          onClick={() => setIsPaused((prev) => !prev)}
        >
          {isPaused ? (
            <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{isPaused ? "PLAY" : "PAUSE"}</span>
        </button>

        <button
          type="button"
          className="cw87-crawl-ctrl-btn"
          onClick={handleReplay}
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>REPLAY</span>
        </button>

        <button
          type="button"
          aria-pressed={isStatic}
          className={`cw87-crawl-ctrl-btn ${isStatic ? "is-active" : ""}`}
          onClick={() => {
            setIsStatic((prev) => !prev);
            setIsPaused(false);
          }}
        >
          <AlignJustify className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{isStatic ? "3D CRAWL" : "READ STATIC"}</span>
        </button>

        <button
          type="button"
          className="cw87-crawl-ctrl-btn is-next"
          onClick={() => onGoToSlide?.(2)}
        >
          <span>TO THE HOOK</span>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>

      <SlideNumber87 n="02" label="PROLOGUE CRAWL" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 03 · THE HOOK                                                        */
/* -------------------------------------------------------------------------- */
function Slide02_1987({ active, onInspect }: Slide1987Props) {
  const [audioState, setAudioState] = useState(() => coldWarAudio.getState());

  useEffect(() => {
    return coldWarAudio.subscribe(() => setAudioState(coldWarAudio.getState()));
  }, []);

  useEffect(() => {
    if (!active) coldWarAudio.stopAll();
  }, [active]);

  const activeClip =
    DECK_1987_BRIEFING_CLIPS.find((c) => c.id === audioState.activeBriefingId) ??
    null;

  const frames = [
    {
      src: DECK_1987_ASSETS.physicsAcmeDelta,
      alt: "1987 Delta Force Wile E. Coyote tactical infiltration along the East-West German corridor",
      stamp: "GERMANY → BALTICS\n1987–1989",
      caption: "PART I // WARSAW LIBERATION",
      title: "Part I · 8th ID, 2nd Armored & Delta Recon (1987–1989)",
      detail:
        "Part I pairs Mortimer Mouse (8th Infantry Div), Sgt. Goofy (2nd Armored M60A3 TTS upgrading to M1A1 Abrams), Capt. Porky Pig (354th FS A-10 Warthog), Delta Coyote, and CWO3 Elmer Fudd (1-6 Cavalry AH-64 Apache) from Germany to the Baltic States.",
    },
    {
      src: DECK_1987_ASSETS.ciaZeDossier,
      alt: "Cartoon Intelligence Agency agent Zé Carioca with Nestor and Pedrão running tour-operator social stealth overseas",
      stamp: "CIA TRIO // PRESS COVER\n1987–1989",
      caption: "PART II // SOCIAL STEALTH",
      title: "Part II · CIA Tour-Operator & Press Cover (1987–1989)",
      detail:
        "José Carioca, Nestor & Pedrão from the Zé Carioca comics execute social stealth posing as tour operators and journalists ahead of Donald Duck's fleet defense, Panchito's Hornets, Bugs's 1st Marines, and pre-Darkwing SEAL Drake Mallard.",
    },
  ];

  return (
    <article className="slide paper-slide">
      <div className="paper-grid" />
      <header className="slide-head">
        <Kicker87>Managing sequel scope via a Cold War Duology</Kicker87>
        <h2>
          TWO CAMPAIGNS.
          <br />
          <em>1987 TO LATE 1989.</em>
        </h2>
        <p>Why Splitting Europe &amp; Maritime Stops Scope Creep and Charts Soviet Exhaustion</p>
      </header>
      <div className="hook-layout">
        <div className="filmstrip">
          <div className="sprockets top" />
          {frames.map((frame) => (
            <button
              key={frame.caption}
              type="button"
              className="film-frame"
              onClick={() =>
                onInspect?.({
                  src: frame.src,
                  alt: frame.alt,
                  title: frame.title,
                  caption: frame.detail,
                })
              }
              aria-label={`Inspect archival frame: ${frame.caption}`}
            >
              <PlateImage
                src={frame.src}
                alt={frame.alt}
                className="film-frame-img cw87-recon-img"
                fallbackTitle={frame.caption}
              />
              <div className="film-frame-scrim" />
              <div className="archive-stamp">
                {frame.stamp.split("\n").map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </div>
              <span className="inspect-hint">ENLARGE</span>
              <span>{frame.caption}</span>
            </button>
          ))}
          <div className="sprockets bottom" />
          <div className="film-label">DUOLOGY DOSSIER // 1987–1989</div>
        </div>
        <div className="hook-copy">
          <Bullet87 title="Part I — European Warsaw Pact Liberation (1987–1989):">
            Mortimer Mouse (8th ID Mech), Sgt. Goofy (2nd Armored M60A3 →
            M1A1), Porky Pig (354th FS A-10), Wile E. Coyote (Delta), and Elmer
            Fudd (1-6 Cavalry AH-64 Apache) fight across Germany, Czechoslovakia,
            Hungary, Poland, and the Baltic States.
          </Bullet87>
          <Bullet87 title="Part II — Naval-Air-Amphibious Campaign (1987–1989):">
            PO1 Donald Duck (Fleet &amp; ASW), Zé Carioca, Nestor &amp; Pedrão
            (CIA tour/press social stealth), Cdr. Panchito (Naval Aviation),
            GySgt. Bugs Bunny (1st Marines), and pre-Darkwing SEAL Drake Mallard
            push from the Atlantic, Cuba Libre &amp; Korea ’87 through Iran ’88
            (Earnest Will / Praying Mantis) to Crimea and Kyiv.
          </Bullet87>
          <Bullet87 title="Visualizing Late-Stage USSR Exhaustion:">
            Spanning three full years (1987–1989) lets Goofy’s armor upgrade
            from M60A3 TTS to M1A1 Abrams while Soviet logistics fracture across
            every liberated republic.
          </Bullet87>
          <div className="newsreel-audio-bar">
            <div className="newsreel-audio-head">
              <b>COLD WAR ARCHIVE · HF EXERCISE &amp; EAM RADIO</b>
              <span>
                {activeClip
                  ? `${activeClip.freq} · ACTIVE`
                  : "ARCHIVE.ORG // READY"}
              </span>
            </div>
            <div
              className="newsreel-audio-buttons"
              role="group"
              aria-label="1987 Cold War intercept audio toggles"
            >
              {DECK_1987_BRIEFING_CLIPS.map((clip) => {
                const isPlaying = audioState.activeBriefingId === clip.id;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    aria-pressed={isPlaying}
                    className={`newsreel-btn ${isPlaying ? "is-playing" : ""}`}
                    onClick={() => coldWarAudio.toggleBriefing(clip)}
                  >
                    {isPlaying ? (
                      <Square className="w-3 h-3 shrink-0" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                    )}
                    <span>{clip.label}</span>
                  </button>
                );
              })}
            </div>
            {activeClip && (
              <p className="newsreel-transcript">
                <strong>
                  {activeClip.source} ({activeClip.date}):
                </strong>{" "}
                “{activeClip.transcript}”
              </p>
            )}
          </div>
        </div>
      </div>
      <SlideNumber87 n="03" label="THE HOOK" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 03 · DUOLOGY ROSTERS (STRICT 5 EUROPE + 5 MARITIME)                  */
/* -------------------------------------------------------------------------- */
const CW_SFX_BUTTONS: Array<{
  category: ColdWarSfxCategory;
  label: string;
  Icon: typeof Crosshair;
}> = [
  { category: "weapons", label: "WEAPONS", Icon: Crosshair },
  { category: "propulsion", label: "ENGINE", Icon: Gauge },
  { category: "ordnance", label: "ORDNANCE", Icon: Flame },
  { category: "comms", label: "COMMS", Icon: Radio },
];

function getInspectItemForUnit(profile: ColdWarUnitProfile): Lightbox1987Item {
  switch (profile.id) {
    case "mech_mortimer":
      return {
        src: DECK_1987_ASSETS.mortimer8IdMech,
        alt: `${profile.name} (${profile.unit}) — 8th Infantry Division M113A2 patrol in West Germany`,
        title: `${profile.unit} · ${profile.name}`,
        caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
      };
    case "armor_goofy":
      return {
        src: DECK_1987_ASSETS.goofyAbrams1stCav,
        alt: `${profile.name} (${profile.unit}) — 2nd Armored Division transitioning from M60A3 TTS to M1A1 Abrams`,
        title: `${profile.unit} · ${profile.name}`,
        caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
      };
    case "delta_coyote":
      return {
        src: DECK_1987_ASSETS.physicsAcmeDelta,
        alt: `${profile.name} (${profile.unit}) behind Warsaw Pact lines`,
        title: `${profile.unit} · ${profile.name}`,
        caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
      };
    case "a10_porky":
      return {
        src: DECK_1987_ASSETS.porkyA10Warthog,
        alt: `${profile.name} (${profile.unit}) — 354th Fighter Squadron European-One woodland A-10A Warthog firing GAU-8 over Germany`,
        title: `${profile.unit} · ${profile.name}`,
        caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
      };
    case "apache_elmer":
      return {
        src: DECK_1987_ASSETS.elmerApacheGermany,
        alt: `${profile.name} (${profile.unit}) — 1st Bn, 6th Cavalry AH-64A Apache tank hunting in Germany`,
        title: `${profile.unit} · ${profile.name}`,
        caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
      };
    case "asw_donald":
      return {
        src: DECK_1987_ASSETS.donaldVirginiaCruiser,
        alt: `${profile.name} (${profile.unit}) fleet defense and submarine hunting`,
        title: `${profile.unit} · ${profile.name}`,
        caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
      };
    case "cia_caballeros":
      return {
        src: DECK_1987_ASSETS.ciaZeDossier,
        alt: `${profile.name} (${profile.unit}) tour-operator and journalist social stealth`,
        title: `${profile.unit} · ${profile.name}`,
        caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
      };
    case "navair_panchito":
      return {
        src: DECK_1987_ASSETS.panchitoHornetHarpoon,
        alt: `${profile.name} (${profile.unit}) carrier air defense and Harpoon strikes`,
        title: `${profile.unit} · ${profile.name}`,
        caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
      };
    case "usmc_bugs":
      return {
        src: DECK_1987_ASSETS.bugsCubaLanding,
        alt: `${profile.name} (${profile.unit}) 1st Marine Division amphibious campaign`,
        title: `${profile.unit} · ${profile.name}`,
        caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
      };
    case "seal_drake":
      return {
        src: DECK_1987_ASSETS.drakeSeal1Vbss,
        alt: `${profile.name} (${profile.unit}) — solo toon duck in an olive 1980s boonie hat with brow goggles kneeling on a US Navy SH-60 Seahawk flight deck`,
        title: `${profile.unit} · ${profile.name}`,
        caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
        variants: [
          {
            id: "day",
            label: "DAY · BROW GOGGLES",
            tone: "day",
            src: DECK_1987_ASSETS.drakeSeal1Vbss,
            alt: `${profile.name} (${profile.unit}) — daytime overcast SH-60 flight deck, clear goggles on boonie hat brow, deeper brim shadow and sharp smirk`,
            caption: `${profile.eraTag} — Daytime overcast deck pass with clear tactical goggles on his boonie hat brow, deeper brim shadow, and sharp smirk. Signature Comms: "${profile.quote}"`,
          },
          {
            id: "nvg",
            label: "NVG · AN/PVS-5",
            tone: "nvg",
            src: DECK_1987_ASSETS.drakeSeal1Nvg,
            alt: `${profile.name} (${profile.unit}) — dusk SH-60 flight deck with twin-tube AN/PVS-5 night-vision goggles glowing emerald green over his eyes`,
            caption: `${profile.eraTag} — Dusk night-ops configuration with twin-tube AN/PVS-5 binocular night-vision goggles down and emerald phosphor glow spilling across his bill. Signature Comms: "${profile.quote}"`,
          },
        ],
      };
  }
}

function RosterCard1987({
  profile,
  activeSfx,
  activeVoiceId,
  onToggleSfx,
  onPlayVoice,
  onInspect,
}: {
  profile: ColdWarUnitProfile;
  activeSfx: Set<ColdWarSfxKey>;
  activeVoiceId: ColdWarUnitId | null;
  onToggleSfx: (unitId: ColdWarUnitId, category: ColdWarSfxCategory, label: string) => void;
  onPlayVoice: (unitId: ColdWarUnitId) => void;
  onInspect?: (item: Lightbox1987Item) => void;
}) {
  const isVoicePlaying = activeVoiceId === profile.id;
  const inspectItem = getInspectItemForUnit(profile);

  return (
    <div
      className={`cw87-roster-card ${isVoicePlaying ? "is-voice-active" : ""}`}
      style={{ borderTop: `2px solid ${profile.accent}` }}
    >
      <button
        type="button"
        className="cw87-rank-tab"
        onClick={() => onInspect?.(inspectItem)}
        title={`${profile.insigniaAlt} · Click to inspect ${profile.name} dossier`}
        aria-label={`Inspect tactical profile and heraldry for ${profile.name} (${profile.unit})`}
      >
        <div className="cw87-emblem-mount">
          <UnitBadge1987 type={profile.svgBadgeType} className="cw87-unit-badge" />
        </div>
        <span className="cw87-unit-code">{profile.unit}</span>
      </button>
      <div className="cw87-roster-info">
        <div className="cw87-roster-top">
          <div className="cw87-roster-title-group">
            <h4>{profile.name}</h4>
            <span className="cw87-billet-tag">{profile.theaterBadge}</span>
          </div>
          <button
            type="button"
            aria-pressed={isVoicePlaying}
            className={`roster-voice-btn ${isVoicePlaying ? "is-playing" : ""}`}
            onClick={() => onPlayVoice(profile.id)}
            title={`${profile.voiceProfile} · ${getUnitVoiceMeta(profile.id).radioBand} (${isVoicePlaying ? "Click to stop" : "Plays over active SFX layers"})`}
          >
            <Volume2 className="roster-voice-icon" aria-hidden="true" />
            <span>{isVoicePlaying ? "ON AIR" : "VOICE"}</span>
            {isVoicePlaying && (
              <span className="roster-sfx-eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
          </button>
        </div>
        <p>{profile.copy}</p>
        <div className="cw87-roster-bottom">
          <div
            className="roster-sfx-row"
            role="group"
            aria-label={`${profile.unit} 1987–89 combat audio controls`}
          >
            {CW_SFX_BUTTONS.map(({ category, label, Icon }) => {
              const key = makeColdWarSfxKey(profile.id, category);
              const isPlaying = activeSfx.has(key);
              const hw = profile.hardware[category];
              const sfxMeta = getUnitSfxMeta(profile.id, category);
              const modeLabel = sfxMeta.mode === "loop" ? "Looping bed" : "One-shot cue";
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isPlaying}
                  title={`${hw} · ${sfxMeta.sourceLabel} (${modeLabel} — ${isPlaying ? "click to stop" : "click to layer"})`}
                  className={`roster-sfx-btn ${isPlaying ? "is-playing" : ""}`}
                  onClick={() => onToggleSfx(profile.id, category, hw)}
                >
                  <Icon className="roster-sfx-icon" aria-hidden="true" />
                  <span>{label}</span>
                  {isPlaying && (
                    <span className="roster-sfx-eq" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <span className="cw87-spec-tag">{profile.systemSpec}</span>
        </div>
      </div>
    </div>
  );
}

function Slide03_1987({ active, duologyTitle, onInspect }: Slide1987Props) {
  const [audioState, setAudioState] = useState(() => coldWarAudio.getState());

  useEffect(() => {
    return coldWarAudio.subscribe(() => setAudioState(coldWarAudio.getState()));
  }, []);

  useEffect(() => {
    if (!active) coldWarAudio.stopAll();
  }, [active]);

  const europeUnits = get1987RosterByTheater("europe");
  const maritimeUnits = get1987RosterByTheater("maritime");

  const activeVoiceUnit = audioState.activeVoiceId
    ? DECK_1987_ROSTER.find((u) => u.id === audioState.activeVoiceId)
    : undefined;

  return (
    <article className="slide theater-slide cw87-theater-slide">
      <header className="center-head">
        <Kicker87>Duology Order of Battle · Strict 5-Hero Lock Per Title</Kicker87>
        <h2>
          PART I EUROPE. <em>PART II MARITIME.</em>
        </h2>
        <div className="theater-sfx-bar" aria-live="polite">
          {activeVoiceUnit ? (
            <>
              <span className="theater-sfx-status is-active">
                <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                <b>
                  {activeVoiceUnit.name.toUpperCase()}
                  {audioState.activeSfx.size > 0
                    ? ` + ${audioState.activeSfx.size} MIXED`
                    : ""}
                </b>
                <small>
                  {audioState.ducked ? "DUCKED BED · " : ""}
                  {getUnitVoiceMeta(activeVoiceUnit.id).radioBand} · “{activeVoiceUnit.quote}”
                </small>
              </span>
              <button
                type="button"
                className="theater-sfx-stop"
                onClick={() => coldWarAudio.stopAll()}
              >
                <VolumeX className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{audioState.activeSfx.size > 0 ? "SILENCE ALL" : "SILENCE"}</span>
              </button>
            </>
          ) : audioState.activeSfx.size > 0 ? (
            <>
              <span className="theater-sfx-status is-active">
                <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                <b>{audioState.activeSfx.size} MIXED</b>
                <small>{audioState.activeLabels.join(" · ")}</small>
              </span>
              <button
                type="button"
                className="theater-sfx-stop"
                onClick={() => coldWarAudio.stopAll()}
              >
                <VolumeX className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>SILENCE ALL</span>
              </button>
            </>
          ) : (
            <span className="theater-sfx-status">
              <Radio className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>
                5+5 DUOLOGY ORDER OF BATTLE · LAYER VOICE, WEAPONS, ENGINES, ORDNANCE &amp; COMMS
              </span>
            </span>
          )}
        </div>
      </header>
      <div className="theater-columns cw87-theater-columns">
        <section
          className={`theater cw87-central ${
            duologyTitle === "europe" ? "is-duology-focus" : "is-duology-dim"
          }`}
        >
          <div className="map-lines" />
          <div className="theater-title cw87-theater-title">
            <span>01 // PART I · GERMANY → CZECH → HUNGARY → POLAND → BALTICS</span>
            <h3>
              WARSAW PACT LIBERATION · <b>5 HEROES</b>
            </h3>
          </div>
          <div className="cw87-roster cw87-roster-5">
            {europeUnits.map((u) => (
              <RosterCard1987
                key={u.id}
                profile={u}
                activeSfx={audioState.activeSfx}
                activeVoiceId={audioState.activeVoiceId}
                onToggleSfx={(id, cat, hw) => coldWarAudio.toggleSfx(id, cat, hw)}
                onPlayVoice={(id) => coldWarAudio.playVoice(id)}
                onInspect={onInspect}
              />
            ))}
          </div>
        </section>
        <section
          className={`theater cw87-maritime ${
            duologyTitle === "maritime" ? "is-duology-focus" : "is-duology-dim"
          }`}
        >
          <div className="map-lines" />
          <div className="theater-title cw87-theater-title">
            <span>02 // PART II · ATLANTIC → CUBA → KOREA ’87 → IRAN ’88 → KYIV</span>
            <h3>
              NAVAL-AIR-AMPHIBIOUS · <b>5 HEROES</b>
            </h3>
          </div>
          <div className="cw87-roster cw87-roster-5">
            {maritimeUnits.map((u) => (
              <RosterCard1987
                key={u.id}
                profile={u}
                activeSfx={audioState.activeSfx}
                activeVoiceId={audioState.activeVoiceId}
                onToggleSfx={(id, cat, hw) => coldWarAudio.toggleSfx(id, cat, hw)}
                onPlayVoice={(id) => coldWarAudio.playVoice(id)}
                onInspect={onInspect}
              />
            ))}
          </div>
        </section>
      </div>
      <SlideNumber87 n="04" label="DUOLOGY ROSTERS" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 04 · SYMMETRICAL GAMEPLAY                                            */
/* -------------------------------------------------------------------------- */
function Slide04_1987({ onInspect }: Slide1987Props) {
  return (
    <article className="slide mode-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker87>Combined-Arms Duology Perspectives</Kicker87>
          <h2>
            MECH INFANTRY TO
            <br />
            <em>AMPHIBIOUS ASSAULT</em>
          </h2>
        </div>
        <p>
          Each campaign rotates cleanly across infantry, social stealth/spec-ops,
          heavy armor &amp; ASW ships, and close air support wings.
        </p>
      </header>
      <div className="gameplay-loop-banner" aria-label="Core gameplay loop summary">
        <div className="gameplay-loop-lead">
          <span>CORE GAMEPLAY LOOP · COLD WAR (1987–1989)</span>
          <p>
            Built on <strong>Call of Duty</strong>-style <strong>run-and-gun</strong> firefights—broken
            up by occasional <strong>vehicle levels</strong> that vary pacing and show the same
            1987–89 front from street level, sea, and sky, with <em>Toon physics</em> woven in.
          </p>
        </div>
        <div className="gameplay-loop-right">
          <div className="gameplay-loop-pillars">
            <div className="gameplay-loop-pillar">
              <b>01 · RUN &amp; GUN + COVERT</b>
              <small>Fast CQB, M113 dismounts, Delta raids, Marines &amp; SEAL VBSS.</small>
            </div>
            <div className="gameplay-loop-pillar">
              <b>02 · VEHICLE SET-PIECES</b>
              <small>M60A3→M1A1 armor, ASW cruisers, AH-64 Apaches &amp; A-10/F/A-18 runs.</small>
            </div>
            <div className="gameplay-loop-pillar">
              <b>03 · ONE THEATER · TOON TWIST</b>
              <small>Rotating arms advance the same war—with slapstick Toon logic.</small>
            </div>
          </div>
          <div className="gameplay-loop-cadence" aria-label="Mission pacing rhythm">
            <div className="cadence-labels">
              <span>INFANTRY / COVERT (~70%)</span>
              <span>VEHICLE SET-PIECES (~30%)</span>
            </div>
            <div className="cadence-track" aria-hidden="true">
              <i className="is-foot" style={{ flex: 2.8 }} />
              <i className="is-vehicle" style={{ flex: 1.3 }} />
              <i className="is-foot" style={{ flex: 2.6 }} />
              <i className="is-vehicle" style={{ flex: 1.4 }} />
              <i className="is-foot" style={{ flex: 2.2 }} />
              <i className="is-vehicle" style={{ flex: 1.2 }} />
            </div>
          </div>
        </div>
      </div>
      <div className="mode-grid">
        <section className="mode-panel">
          <button
            type="button"
            className="hud-image scene-land"
            onClick={() =>
              onInspect?.({
                src: DECK_1987_ASSETS.mortimer8IdMech,
                alt: "8th Infantry Division Mortimer Mouse atop an M113 armored carrier in Germany",
                primaryLabel: "PART I // 8TH ID MECH · MORTIMER MOUSE",
                secondarySrc: DECK_1987_ASSETS.drakeSeal1Vbss,
                secondaryAlt: "SEAL Team 1 SO1 Drake Mallard in a 1980s olive boonie hat kneeling on an SH-60 Seahawk flight deck",
                secondaryLabel: "PART II // SEAL TEAM 1 · DRAKE MALLARD",
                title: "01 · INFANTRY, STEALTH & AMPHIBIOUS (1987–1989)",
                caption:
                  "Part I pairs Mortimer Mouse's 8th Infantry Division tracks with Wile E. Coyote's Delta Force demolitions. Part II shifts to SEAL Team 1 (NSWG-1) Drake Mallard's 1980s shipboard operations, Bugs Bunny's 1st Marines, and CIA stealth.",
              })
            }
          >
            <div className="hud-photo-split">
              <PlateImage
                src={DECK_1987_ASSETS.mortimer8IdMech}
                alt="Mortimer Mouse in 8th Infantry Division M113 armor"
                fallbackTitle="8th ID Mortimer Mouse"
              />
              <PlateImage
                src={DECK_1987_ASSETS.drakeSeal1Vbss}
                alt="SEAL Team 1 Drake Mallard in an olive boonie hat kneeling on a 1980s SH-60 Seahawk flight deck"
                className="split-img-drake"
                fallbackTitle="SEAL Team 1 Drake Mallard"
              />
              <div className="split-divider">
                <span>8TH ID // SEAL TEAM 1</span>
              </div>
            </div>
            <div className="hud-scrim" />
            <span className="hud-corner tl" />
            <span className="hud-corner tr" />
            <span className="hud-corner bl" />
            <span className="hud-corner br" />
            <div className="hud-ammo">.50 CAL · MP5-N</div>
            <div className="hud-name">MORTIMER // COYOTE // BUGS // DRAKE</div>
            <div className="archive-id">8TH ID / USMC / SEAL 1</div>
          </button>
          <div className="mode-copy">
            <div className="mode-id">01</div>
            <div>
              <h3>INFANTRY &amp; COVERT</h3>
              <p>
                Mortimer’s 8th ID M113/Bradley tracks &amp; Delta sabotage in
                Europe; SEAL Team 1 VBSS, 1st Marines &amp; CIA stealth at sea.
              </p>
            </div>
          </div>
        </section>

        <section className="mode-panel">
          <button
            type="button"
            className="hud-image scene-sea-armor"
            onClick={() =>
              onInspect?.({
                src: DECK_1987_ASSETS.donaldVirginiaCruiser,
                alt: "PO1 Donald Duck USN Fleet Defense and ASW operations",
                primaryLabel: "PART II // PO1 DONALD DUCK FLEET & ASW",
                secondarySrc: DECK_1987_ASSETS.goofyAbrams1stCav,
                secondaryAlt: "2nd Armored Division Sgt. Goofy M60A3 TTS upgrading to M1A1 Abrams",
                secondaryLabel: "PART I // 2ND ARMD GOOFY M60A3 → M1A1",
                title: "02 · ARMOR EVOLUTION & FLEET ASW (DONALD · GOOFY)",
                caption:
                  "Command PO1 Donald Duck shielding convoys and hunting Soviet subs as WWII's direct naval successor—or lead Sgt. Goofy in the 2nd Armored Division from a 1987 M60A3 TTS into late-80s M1A1 Abrams variants.",
              })
            }
          >
            <div className="hud-photo-split">
              <PlateImage
                src={DECK_1987_ASSETS.donaldVirginiaCruiser}
                alt="USN missile cruiser fleet defense and sub hunter"
                className="cw87-crop-destroyer"
                fallbackTitle="Donald Fleet & ASW"
              />
              <PlateImage
                src={DECK_1987_ASSETS.goofyAbrams1stCav}
                alt="2nd Armored Division M60A3 TTS to M1A1 Abrams"
                className="cw87-crop-abrams"
                fallbackTitle="2nd Armored M60A3 → M1A1"
              />
              <div className="split-divider">
                <span>ASW // M60A3→M1A1</span>
              </div>
            </div>
            <div className="hud-scrim" />
            <span className="hud-corner tl" />
            <span className="hud-corner tr" />
            <span className="hud-corner bl" />
            <span className="hud-corner br" />
            <div className="hud-ammo">ASROC · 120MM</div>
            <div className="hud-name">DONALD // GOOFY</div>
            <div className="archive-id">USN ASW / 2ND ARMD</div>
          </button>
          <div className="mode-copy">
            <div className="mode-id">02</div>
            <div>
              <h3>ARMOR &amp; FLEET ASW</h3>
              <p>
                Donald tracks enemy submarines and defends the fleet; Goofy’s
                2nd Armored evolves from 1987 M60A3 TTS to 1989 M1A1 Abrams.
              </p>
            </div>
          </div>
        </section>

        <section className="mode-panel">
          <button
            type="button"
            className="hud-image scene-air"
            onClick={() =>
              onInspect?.({
                src: DECK_1987_ASSETS.elmerApacheGermany,
                primaryLabel: "PART I // 1-6 CAV · ELMER FUDD AH-64A APACHE",
                secondarySrc: DECK_1987_ASSETS.panchitoHornetHarpoon,
                secondaryAlt: "Cdr. Panchito Pistoles F/A-18 Hornet fleet defense & Harpoon strike",
                secondaryLabel: "PART II // CDR. PANCHITO NAVAL AVIATION",
                alt: "Elmer Fudd 1-6 Cavalry AH-64 Apache tank hunting in Germany and Panchito Pistoles F/A-18 Naval Aviation",
                title: "03 · 1-6 CAV APACHE, 354TH FS & NAVAL AIR",
                caption:
                  "Part I fields twin tank-killers—CWO3 Elmer Fudd in 1st Battalion, 6th Cavalry Regiment's forward AH-64 Apache squadron and Capt. Porky Pig's 354th FS A-10 Warthog. Part II flies Cdr. Panchito Pistoles on fleet defense and Harpoon CAS.",
              })
            }
          >
            <div className="hud-photo-split">
              <PlateImage
                src={DECK_1987_ASSETS.elmerApacheGermany}
                alt="1st Battalion 6th Cavalry Elmer Fudd piloting AH-64 Apache hunting tanks in Germany"
                className="cw87-crop-elmer"
                fallbackTitle="1-6 Cav Elmer AH-64A"
              />
              <PlateImage
                src={DECK_1987_ASSETS.panchitoHornetHarpoon}
                alt="Cdr. Panchito Naval Aviation strike sortie"
                className="cw87-crop-destroyer"
                fallbackTitle="Panchito Naval Aviation"
              />
              <div className="split-divider">
                <span>1-6 CAV AH-64 // F/A-18</span>
              </div>
            </div>
            <div className="hud-scrim" />
            <span className="hud-corner tl" />
            <span className="hud-corner tr" />
            <span className="hud-corner bl" />
            <span className="hud-corner br" />
            <div className="hud-ammo">HELLFIRE · GAU-8</div>
            <div className="hud-name">ELMER // PORKY // PANCHITO</div>
            <div className="archive-id">1-6 CAV / 354TH FS / CVW</div>
          </button>
          <div className="mode-copy">
            <div className="mode-id">03</div>
            <div>
              <h3>CLOSE AIR &amp; FLEET AIR</h3>
              <p>
                Elmer’s 1-6 Cavalry Apache &amp; Porky’s 354th FS Warthog hunt
                Soviet tanks while Panchito guards carriers and Kyiv landings.
              </p>
            </div>
          </div>
        </section>
      </div>
      <SlideNumber87 n="05" label="GAMEPLAY" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 05 · 1987–1989 MULTI-YEAR WAR PROGRESSION                            */
/* -------------------------------------------------------------------------- */
function Slide05_1987({ duologyTitle, onInspect }: Slide1987Props) {
  const [viewMode, setViewMode] = useState<"map" | "timeline">("map");
  const [activeTheater, setActiveTheater] =
    useState<Deck1987TheaterKey>(duologyTitle);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  useEffect(() => {
    setActiveTheater(duologyTitle);
    setSelectedKey(null);
  }, [duologyTitle]);

  const visibleRows = get1987ProgressionRowsByTheater(activeTheater);

  const selectedMilestone = (() => {
    for (const row of visibleRows) {
      for (const m of row.milestones) {
        const key = `${row.unit}::${m.phase}`;
        if (selectedKey && key === selectedKey) {
          return { unit: row.unit, cast: row.cast, ...m };
        }
      }
    }
    const firstRow = visibleRows[0];
    const firstM = firstRow?.milestones[0];
    return firstRow && firstM
      ? { unit: firstRow.unit, cast: firstRow.cast, ...firstM }
      : null;
  })();

  return (
    <article className="slide progression-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker87>1987–1989 Multi-Year War Progression · Soviet Exhaustion</Kicker87>
          <h2>
            THREE YEARS TO BREAK.
            <br />
            <em>{activeTheater === "europe" ? "GERMANY TO BALTICS." : "ATLANTIC TO KYIV."}</em>
          </h2>
        </div>
        <div className="progression-head-meta">
          <p>
            {viewMode === "map"
              ? "Animated 1987–1989 global routes, projected scale & liberation stops"
              : "Click any 1987–1989 phase node to inspect equipment upgrades and liberation axes"}
          </p>
          <div className="cmap-head-controls">
            <div
              className="coop-seg cmap-mode-tabs"
              role="tablist"
              aria-label="Switch between animated campaign map and unit timeline"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "map"}
                className={viewMode === "map" ? "active" : ""}
                onClick={() => setViewMode("map")}
              >
                MAP
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "timeline"}
                className={viewMode === "timeline" ? "active" : ""}
                onClick={() => setViewMode("timeline")}
              >
                TIMELINE
              </button>
            </div>
            <div
              className="coop-seg progression-theater-tabs"
              role="tablist"
              aria-label="Filter 1987–1989 war progression view by campaign"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTheater === "europe"}
                className={activeTheater === "europe" ? "active" : ""}
                onClick={() => {
                  setActiveTheater("europe");
                  setSelectedKey(null);
                }}
              >
                PART I · EUROPE (1987–89)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTheater === "maritime"}
                className={
                  activeTheater === "maritime" ? "active is-europe" : "is-europe"
                }
                onClick={() => {
                  setActiveTheater("maritime");
                  setSelectedKey(null);
                }}
              >
                PART II · MARITIME (1987–89)
              </button>
            </div>
          </div>
        </div>
      </header>
      {viewMode === "map" ? (
        <CampaignWorldMap
          config={
            activeTheater === "europe"
              ? CAMPAIGN_MAPS.cw87_europe
              : CAMPAIGN_MAPS.cw87_maritime
          }
          onInspectPhoto={onInspect}
        />
      ) : (
        <>
          <div className="progression-scroll">
            <div className="timeline-years-row">
              <div className="timeline-axis-label">1987–1989 FORCE GROUP</div>
          <div className="timeline-years">
            {DECK_1987_PROGRESSION_AXES.map((axis) => (
              <span key={axis}>{axis}</span>
            ))}
          </div>
        </div>
        <div className="unit-timelines">
          {visibleRows.map((row, rowIdx) => {
            const isActiveUnit = selectedMilestone?.unit === row.unit;
            const glowId = `cw87-glow-${activeTheater}-${rowIdx}`;
            const accentStroke =
              activeTheater === "europe" ? "#e29a3b" : "#4bb8a9";

            return (
              <div
                className={`unit-row ${isActiveUnit ? "is-active-row" : ""}`}
                key={row.unit}
              >
                <div className="unit-label">
                  <div className="unit-insignia">
                    <UnitBadge1987
                      type={row.badgeType}
                      className="w-[82%] h-[82%]"
                    />
                  </div>
                  <div>
                    <b>{row.unit}</b>
                    <span>{row.cast}</span>
                  </div>
                </div>
                <div className="unit-line">
                  <div className="unit-year-guides" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div
                    className={`unit-rail ${isActiveUnit ? "is-active" : ""}`}
                    style={{
                      gridColumn: `${row.trackStart} / ${row.trackEnd + 1}`,
                    }}
                    aria-hidden="true"
                  >
                    <svg
                      className="unit-rail-svg"
                      viewBox="0 0 1000 14"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <filter id={glowId}>
                          <feGaussianBlur stdDeviation="2" result="b" />
                          <feMerge>
                            <feMergeNode in="b" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
                      <line
                        x1="0"
                        y1="7"
                        x2="1000"
                        y2="7"
                        stroke="#4b5358"
                        strokeWidth="2"
                      />
                      <line
                        x1="0"
                        y1="7"
                        x2="1000"
                        y2="7"
                        stroke={accentStroke}
                        strokeWidth={isActiveUnit ? "2.8" : "2"}
                        strokeOpacity={isActiveUnit ? "0.75" : "0.3"}
                        filter={`url(#${glowId})`}
                      />
                    </svg>
                  </div>
                  {row.milestones.map((m, i) => {
                    const key = `${row.unit}::${m.phase}`;
                    const isSelected =
                      selectedMilestone?.unit === row.unit &&
                      selectedMilestone?.phase === m.phase;
                    return (
                      <button
                        type="button"
                        className={`unit-event ${m.epilogue ? "is-epilogue" : ""} ${
                          isSelected ? "is-selected" : ""
                        }`}
                        style={{
                          gridColumn: `${m.colStart} / span ${m.colSpan}`,
                        }}
                        key={key}
                        onClick={() =>
                          setSelectedKey(selectedKey === key ? null : key)
                        }
                      >
                        <div className="unit-event-top">
                          <span>{m.phase}</span>
                          <small className="cw87-hw-chip">
                            {m.hardwareCode}
                          </small>
                        </div>
                        <i>{m.epilogue ? "★" : i === 0 ? "◀" : "▲"}</i>
                        <p>{m.label}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {selectedMilestone && (
        <div className="progression-note cw87-progression-note">
          <div className="progression-note-copy">
            <b>
              {selectedMilestone.unit} · {selectedMilestone.phase} ·{" "}
              {selectedMilestone.hardwareCode}
            </b>
            <span>{selectedMilestone.brief}</span>
          </div>
        </div>
      )}
      </>
      )}
      <SlideNumber87 n="06" label="1987–89 WAR ARC" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 06 · KNOW YOUR ENEMIES (1987–1989 ADVERSARIES)                       */
/* -------------------------------------------------------------------------- */
function Slide06_1987_Enemies({ duologyTitle }: Slide1987Props) {
  const initialTheater: ColdWarEnemyTheaterId =
    duologyTitle === "maritime" ? "naval" : "europe";
  const [theater, setTheater] = useState<ColdWarEnemyTheaterId>(initialTheater);
  const [selectedFactionId, setSelectedFactionId] = useState<string>(
    () => get1987EnemyTheaterBriefing(initialTheater).combatants[0].id
  );
  const [selectedReelId, setSelectedReelId] = useState<string>(
    () => get1987EnemyTheaterBriefing(initialTheater).combatants[0].reelId
  );
  const [pactDrawerOpen, setPactDrawerOpen] = useState<boolean>(false);
  const [selectedAllyId, setSelectedAllyId] =
    useState<WarsawPactAllyDossier["id"]>("hungary");

  useEffect(() => {
    const synced: ColdWarEnemyTheaterId =
      duologyTitle === "maritime" ? "naval" : "europe";
    const nextBriefing = get1987EnemyTheaterBriefing(synced);
    setTheater(synced);
    setSelectedFactionId(nextBriefing.combatants[0].id);
    setSelectedReelId(nextBriefing.combatants[0].reelId);
    if (synced === "naval") {
      setPactDrawerOpen(false);
    }
  }, [duologyTitle]);

  const briefing = get1987EnemyTheaterBriefing(theater);
  const activeFaction =
    briefing.combatants.find((item) => item.id === selectedFactionId) ??
    briefing.combatants[0];
  const activeReel =
    briefing.reels.find((reel) => reel.id === selectedReelId) ?? briefing.reels[0];
  const pactAllies = briefing.warsawPactAllies ?? [];
  const activeAlly =
    pactAllies.find((ally) => ally.id === selectedAllyId) ?? pactAllies[0];

  const handleSelectTheater = (nextTheater: ColdWarEnemyTheaterId) => {
    const nextBriefing = get1987EnemyTheaterBriefing(nextTheater);
    setTheater(nextTheater);
    setSelectedFactionId(nextBriefing.combatants[0].id);
    setSelectedReelId(nextBriefing.combatants[0].reelId);
    if (nextTheater === "naval") {
      setPactDrawerOpen(false);
    }
  };

  const handleSelectFaction = (factionId: string, reelId: string) => {
    setSelectedFactionId(factionId);
    setSelectedReelId(reelId);
  };

  const handleSelectPactAlly = (ally: WarsawPactAllyDossier) => {
    setSelectedAllyId(ally.id);
    setSelectedReelId(ally.reelId);
  };

  return (
    <article className={`slide kye-slide is-${theater}`}>
      <header className="slide-head horizontal kye-head">
        <div>
          <Kicker87>1987–1989 Threat Dossier · Duology Adversaries</Kicker87>
          <h2>
            KNOW YOUR
            <br />
            <em>ENEMIES</em>
          </h2>
        </div>
        <div className="kye-head-controls">
          <div className="kye-theater-tabs" role="tablist" aria-label="Select 1987 enemy campaign">
            {(["europe", "naval"] as const).map((tid) => {
              const t = get1987EnemyTheaterBriefing(tid);
              const isSelected = theater === tid;
              return (
                <button
                  key={tid}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`kye-theater-tab is-${tid} ${isSelected ? "active" : ""}`}
                  onClick={() => handleSelectTheater(tid)}
                >
                  {t.tabLabel}
                </button>
              );
            })}
          </div>
          <p className="kye-subline">{briefing.shortCountLabel}</p>
        </div>
      </header>

      <div className="kye-layout">
        <div className="kye-dossier-col">
          <div className="kye-composition-brief">
            <h3>{briefing.theaterTitle}</h3>
            <p>{briefing.compositionNote}</p>
          </div>

          <div
            className={`kye-faction-list count-${briefing.combatants.length} ${
              pactDrawerOpen && theater === "europe" ? "has-drawer-open" : ""
            }`}
            role="list"
            aria-label={`${briefing.theaterTitle} enemy combatants`}
          >
            {briefing.combatants.map((faction) => {
              const isCurrent = activeFaction.id === faction.id;
              return (
                <button
                  key={faction.id}
                  type="button"
                  aria-pressed={isCurrent}
                  className={`kye-faction-card ${isCurrent ? "is-active" : ""}`}
                  onClick={() => handleSelectFaction(faction.id, faction.reelId)}
                >
                  <div className="kye-faction-top">
                    <span className="kye-faction-meta">
                      {faction.orderCode} · {faction.campaignPhase}
                    </span>
                    <span className="kye-reel-cue">
                      <Film className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>CUE REEL</span>
                    </span>
                  </div>
                  <h4>{faction.name}</h4>
                  <span className="kye-faction-designation">{faction.designation}</span>
                  <p>{faction.tacticalSummary}</p>
                  <span className="kye-faction-gear">{faction.equipment}</span>
                </button>
              );
            })}
          </div>

          {theater === "europe" && pactAllies.length > 0 ? (
            <div className={`kye-pact-drawer ${pactDrawerOpen ? "is-open" : ""}`}>
              <button
                type="button"
                className="kye-pact-toggle"
                aria-expanded={pactDrawerOpen}
                onClick={() => {
                  const nextOpen = !pactDrawerOpen;
                  setPactDrawerOpen(nextOpen);
                  if (nextOpen && activeAlly) {
                    setSelectedReelId(activeAlly.reelId);
                  }
                }}
              >
                <span className="kye-pact-toggle-title">
                  WARSAW PACT LIBERATION FRONTS · HUNGARY · POLAND · CZECHOSLOVAKIA
                </span>
                <span className="kye-pact-toggle-state">
                  {pactDrawerOpen ? "HIDE ALLIES" : "INSPECT ALLIES"}
                  {pactDrawerOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                </span>
              </button>

              {pactDrawerOpen && activeAlly ? (
                <div className="kye-pact-panel">
                  <div
                    className="kye-pact-tabs"
                    role="tablist"
                    aria-label="Select Warsaw Pact member state"
                  >
                    {pactAllies.map((ally) => {
                      const isActive = ally.id === activeAlly.id;
                      return (
                        <button
                          key={ally.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`kye-pact-tab ${isActive ? "is-active" : ""}`}
                          onClick={() => handleSelectPactAlly(ally)}
                        >
                          {ally.country.toUpperCase()}
                        </button>
                      );
                    })}
                  </div>
                  <div className="kye-pact-detail">
                    <div className="kye-pact-detail-head">
                      <div>
                        <strong>{activeAlly.forceName}</strong>
                        <span>{activeAlly.sector}</span>
                      </div>
                      <button
                        type="button"
                        className="kye-pact-cue-btn"
                        onClick={() => setSelectedReelId(activeAlly.reelId)}
                      >
                        <Film className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>PACT REEL</span>
                      </button>
                    </div>
                    <p>{activeAlly.roleSummary}</p>
                    <span className="kye-faction-gear">{activeAlly.equipment}</span>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <section
          className="kye-screening-col"
          aria-label={`1980s archival documentary screening room: ${activeReel.title}`}
        >
          <div className="kye-screening-bar">
            <div className="kye-screening-title-group">
              <span className="kye-reel-kicker">1980S ARCHIVAL MILITARY DOCUMENTARY</span>
              <h3>{activeReel.title}</h3>
            </div>
            <a
              href={getColdWarArchivalSourceUrl(activeReel.archiveId)}
              target="_blank"
              rel="noopener noreferrer"
              className="kye-archive-link"
              aria-label={`Open ${activeReel.title} on Internet Archive`}
            >
              <span>ARCHIVE RECORD</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="kye-reel-switcher" role="group" aria-label="Select 1980s archival film">
            {briefing.reels.map((reel, idx) => {
              const isActive = activeReel.id === reel.id;
              return (
                <button
                  key={reel.id}
                  type="button"
                  aria-pressed={isActive}
                  className={`kye-reel-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => setSelectedReelId(reel.id)}
                >
                  <span>0{idx + 1} · {reel.title} ({reel.year})</span>
                </button>
              );
            })}
          </div>

          <div className="kye-video-frame">
            <iframe
              key={activeReel.archiveId}
              src={getColdWarArchivalEmbedUrl(activeReel.archiveId)}
              title={`${activeReel.title} (${activeReel.year})`}
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="kye-placard">
            <div className="kye-placard-meta">
              <span>{activeReel.year}</span>
              <span aria-hidden="true">·</span>
              <span>{activeReel.agency}</span>
              <span aria-hidden="true">·</span>
              <span>{activeReel.duration}</span>
            </div>
            <p>{activeReel.briefingNote}</p>
          </div>
        </section>
      </div>
      <SlideNumber87 n="07" label="KNOW YOUR ENEMIES" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 07 · TOON PHYSICS                                                    */
/* -------------------------------------------------------------------------- */
function Slide07_1987({ onInspect }: Slide1987Props) {
  const panels: Array<{
    step: string;
    title: string;
    tag: string;
    src: string;
    imgClassName?: string;
    alt: string;
    caption: string;
  }> = [
    {
      step: "01",
      title: "8TH ID TRACK HATCH TRAP",
      tag: "MORTIMER // 8TH ID MECH",
      src: DECK_1987_ASSETS.mortimer8IdMech,
      alt: "Mortimer Mouse in 8th Infantry Division woodland BDUs manning the .50-cal hatch of a Fulda M113 APC",
      caption:
        "Mortimer pops up out of impossible M113 hatches to lure RPG gunners into Coyote's ACME magnetic shell-deflection zones.",
    },
    {
      step: "02",
      title: "1-6 CAV QUIET APACHE",
      tag: "ELMER // 1-6 CAV · AH-64",
      src: DECK_1987_ASSETS.elmerApacheGermany,
      imgClassName: "cw87-focus-right",
      alt: "CWO3 Elmer Fudd piloting a 1st Battalion 6th Cavalry AH-64A Apache firing twin Hellfires at Soviet tanks in Germany",
      caption:
        "CWO3 Elmer Fudd whispers 'Be vewy vewy quiet, I'm hunting Ivans' inside 1-6 Cavalry's AH-64 before dropping twin Hellfires across Germany.",
    },
    {
      step: "03",
      title: "SEAL TEAM 1 VBSS & PRESS",
      tag: "DRAKE // SEAL TEAM 1",
      src: DECK_1987_ASSETS.drakeSeal1Vbss,
      alt: "SO1 Drake Mallard wearing an olive 1980s boonie hat kneeling alone on a US Navy SH-60 Seahawk flight deck",
      caption:
        "While Zé, Nestor & Pedrão distract Soviet sentries as clumsy press tourists, SEAL Team 1's lone toon operator Drake Mallard stages aboard an SH-60 flight deck in a boonie hat echoing his future fedora.",
    },
  ];

  return (
    <article className="slide slapstick-slide">
      <div className="paper-grid" />
      <header className="slide-head horizontal">
        <div>
          <Kicker87>Weaponized cartoon logic · missile &amp; stealth age</Kicker87>
          <h2>
            ROGER RABBIT PHYSICS
            <br />
            <em>MEETS COLD WAR ORDNANCE</em>
          </h2>
        </div>
        <p>Funny Only in Service of Survival—Never Cheapening the Stakes</p>
      </header>
      <div className="slapstick-body">
        <div className="slapstick-copy">
          <Bullet87 title="8th ID, 2nd Armored & 1-6 Cav Grit (Part I):">
            Soviet T-80s and Hind gunships are lethal—so Delta’s Wile E.
            Coyote pairs MIL-SPEC ACME magnets with Mortimer’s 8th ID M113 tracks,
            Goofy’s 2nd Armored M1A1, Porky’s 354th FS Warthog, and Elmer’s 1-6
            Cavalry Apache.
          </Bullet87>
          <Bullet87 title="SEAL Team 1 VBSS & Press Stealth (Part II):">
            Rather than gunning through crowds, José Carioca, Nestor, and
            Pedrão exploit 1980s tourist clichés and press passes so SEAL Team 1’s
            pre-Darkwing Drake Mallard boards vessels and piers undetected.
          </Bullet87>
          <div className="sneeze-card">
            <span>DUOLOGY GAG CASE STUDY</span>
            <b>“THE TIPTOEING APACHE &amp; VBSS FLASHLIGHT”</b>
            <p>
              Elmer hushes his 1-6 Cavalry AH-64 behind Bavarian pine ridges
              (“I’m hunting Ivans. Uh-huhuhuh!”), while SEAL Team 1 Drake’s MP5-N
              light cues Zé’s press flashbulb to stun Sevastopol sentries.
            </p>
          </div>
        </div>
        <div className="storyboard">
          <div className="story-label">
            <b>THREE-BEAT DUOLOGY GADGET CHAIN</b>
            <span>CLICK PANELS TO INSPECT</span>
          </div>
          {panels.map((p) => (
            <button
              key={p.step}
              type="button"
              className="story-panel"
              onClick={() =>
                onInspect?.({
                  src: p.src,
                  alt: p.alt,
                  title: `Panel ${p.step} · ${p.title} (${p.tag})`,
                  caption: p.caption,
                })
              }
            >
              <div className="story-art-frame">
                <PlateImage
                  src={p.src}
                  alt={p.alt}
                  className={p.imgClassName}
                  fallbackTitle={p.title}
                />
                <div className="story-art-scrim" />
                <span className="story-step-num">{p.step}</span>
              </div>
              <div className="story-panel-caption">
                <div className="story-panel-caption-head">
                  <b>{p.title}</b>
                  <small>{p.tag}</small>
                </div>
                <p>{p.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      <SlideNumber87 n="08" label="TOON PHYSICS" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 08 · BUDGET & ART (DUOLOGY SCOPE DISCIPLINE)                         */
/* -------------------------------------------------------------------------- */
function Slide08_1987({ onInspect, onOpenArmory }: Slide1987Props) {
  const budget = [
    ["SHARED 2.5D NVG & THERMAL CORE", "$16M", "40%"],
    ["PART I EUROPE (8TH ID / 2ND ARMD / 354TH / 1-6 CAV)", "$34M", "72%"],
    ["PART II MARITIME (ASW / HORNET / SEAL 1 / CIA)", "$36M", "76%"],
    ["CEL ANIMATION & 10-HERO VOICE CAST", "$22M", "52%"],
    ["FIREFIGHT CO-OP & VHS QA POLISH", "$14M", "34%"],
  ];

  return (
    <article className="slide budget-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker87>Duology scope control &amp; 1987–1989 shader suite</Kicker87>
          <h2>
            TWO FOCUSED TITLES.
            <br />
            <em>ZERO SCOPE BLOAT.</em>
          </h2>
        </div>
        <p>
          Splitting Europe (Germany→Baltics) &amp; Maritime (Atlantic→Kyiv)
          Locks Every Asset to Five Playable Heroes Per Title
        </p>
      </header>
      <div className="budget-layout">
        <div className="shader-demo">
          <div
            className="shader-before"
            role="button"
            tabIndex={0}
            aria-label="Inspect Unshaded Cel comparison"
            onClick={() =>
              onInspect?.({
                src: DECK_1987_ASSETS.shaderNvgMarines,
                alt: "USMC Bugs Bunny firing M16A2 under green night vision moonlight",
                title: "Before · Raw Daytime Cel Pass",
                caption:
                  "Unlit 2D cel animation without emerald AN/PVS-7 scatter or 5.56 muzzle rim lighting floats off dark 1987–89 bunkers.",
              })
            }
          >
            <PlateImage
              src={DECK_1987_ASSETS.shaderNvgMarines}
              alt="Unshaded Bugs Bunny cel baseline"
              className="shader-img cw87-raw-cel-filter"
              fallbackTitle="RAW CEL"
            />
            <div className="shader-scrim" />
            <span>RAW CEL</span>
          </div>
          <div
            className="shader-after"
            role="button"
            tabIndex={0}
            aria-label="Inspect 2.5D NVG and muzzle rim shader"
            onClick={() =>
              onInspect?.({
                src: DECK_1987_ASSETS.shaderNvgMarines,
                alt: "Bugs Bunny in 1987 USMC Woodland PASGT helmet with NVG moonlight and orange muzzle flash rim light",
                title: "After · 2.5D NVG + Tracer Rim Shader",
                caption:
                  "Real-time emerald night-vision bounce + amber 5.56mm flash rim lighting grounds Bugs across Cuba, Korea, Hormuz, and Crimea.",
              })
            }
          >
            <PlateImage
              src={DECK_1987_ASSETS.shaderNvgMarines}
              alt="2.5D NVG and muzzle flash contact-shaded Bugs Bunny"
              className="shader-img"
              fallbackTitle="2.5D NVG SHADER"
            />
            <div className="shader-scrim" />
            <span>2.5D NVG SHADER</span>
          </div>
          <div className="shader-specs">
            <b>SHARED DUOLOGY ENGINE</b>
            <span>FLIR THERMAL</span>
            <span>NVG SCATTER</span>
            <button
              type="button"
              className="armory-open-btn"
              onClick={() => onOpenArmory?.()}
            >
              <SlidersHorizontal className="w-3 h-3 shrink-0" />
              <span>1987 ORDNANCE LAB</span>
            </button>
          </div>
        </div>
        <div className="budget-copy">
          <p>
            <b>WHY A DUOLOGY STOPS SCOPE CREEP.</b> Packing ten distinct
            billets from Germany to Kyiv into one bloated release risks $250M+
            overruns. Shipping Part I ($78M) and Part II ($82M) on one shared
            2.5D engine caps each title at five tightly tuned playable heroes.
          </p>
          <p>
            <b>MODULAR ASSET REUSE (1987–1989).</b> Shared Warsaw/Soviet enemy
            AI, AN/PVS-7 shaders, and destructible villages carry seamlessly from
            Germany &amp; Poland into Crimea and Kyiv.
          </p>
          <div className="budget-total">
            <span>DUOLOGY CAPEX PER TITLE</span>
            <b>$78M / $82M</b>
          </div>
          <div className="budget-bars">
            {budget.map(([label, amount, width], i) => (
              <div className="budget-row" key={label}>
                <span>{label}</span>
                <div>
                  <i style={{ width }} />
                </div>
                <b>{amount}</b>
                <small>0{i + 1}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
      <SlideNumber87 n="09" label="BUDGET & ART" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 09 · INTEL VAULT                                                     */
/* -------------------------------------------------------------------------- */
function Slide09_1987_Vault({ onInspect }: Slide1987Props) {
  const [vaultTab, setVaultTab] = useState<
    "cia" | "armor89" | "seal" | "vhs"
  >("cia");

  const current = {
    cia: {
      tab: "PRESS & TOUR COVER",
      caption: "ZÉ, NESTOR & PEDRÃO\nSOCIAL STEALTH TRIO",
      title: "FILE CIA-TRIO-88",
      sub: "CARTOON INTEL AGENCY // CUBA · KOREA · IRAN · KYIV",
      note: "Posed press credentials, Rio tour-bus manifests, and telephoto harbor recon shot by José Carioca, Nestor & Pedrão.",
      stamp: "TOP SECRET // UMBRA",
      src: DECK_1987_ASSETS.ciaZeDossier,
      alt: "CIA agent Zé Carioca running covert reconnaissance while posing as civilian press/tourist",
    },
    armor89: {
      tab: "PART I // CAS & ARMOR LOG",
      caption: "354TH FS A-10A & 2ND ARMD\nEUROPE LIBERATION 87–89",
      title: "AUTOBAHN TO BALTICS 89",
      sub: "354TH FS WARTHOG · 2ND ARMORED · 1-6 CAV",
      note: "Capt. Porky Pig's 354th FS European-One A-10A Warthog gun runs clearing Autobahn corridors alongside Goofy's 2nd Armored M60A3→M1A1 transition and Elmer's 1-6 Cav Apaches.",
      stamp: "EUCOM PRIORITY // 1989",
      src: DECK_1987_ASSETS.porkyA10Warthog,
      alt: "Capt. Porky Pig piloting a 354th FS European-One green A-10A Warthog firing 30mm GAU-8 rounds over Soviet tanks in Germany",
    },
    seal: {
      tab: "NSWG-1 // SEAL TEAM 1",
      caption: "SO1 DRAKE MALLARD\nPRE-DARKWING SEAL 1",
      title: "CRIMEA & HORMUZ 88–89",
      sub: "SEAL TEAM 1 · PRAYING MANTIS → SEVASTOPOL",
      note: "1980s VBSS deck clearance logs & Mk 8 SDV charts from Iranian oil platform raids and Black Sea sweeps before Drake puts on a cape.",
      stamp: "NAVSPECWAR GRP 1 // SECRET",
      src: DECK_1987_ASSETS.drakeSeal1Vbss,
      alt: "SO1 Drake Mallard of SEAL Team 1 in a 1980s olive boonie hat kneeling on an SH-60 Seahawk flight deck",
    },
    vhs: {
      tab: "BROADCAST // 1987–89",
      caption: "ZÉ COMICS & CLASSIC\nLATE-80S ARCHIVE",
      title: "TAPE VAULT 1987–89",
      sub: "PRE-DARKWING & CARIOCA ARCHIVES",
      note: "Unlockable Zé Carioca adventure comic plates, Elmer Fudd hunting-short callbacks, and pre-Darkwing Duck pilot storyboards.",
      stamp: "HI-FI STEREO",
      src: undefined,
      alt: "",
    },
  }[vaultTab];

  return (
    <article className="slide vault-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker87>Unlockable Cold War museum &amp; Duology intel hub</Kicker87>
          <h2>
            DUOLOGY ARCHIVES:
            <br />
            <em>A LIVING 1987–89 BRIEFING ROOM</em>
          </h2>
        </div>
        <p>Between Missions: CIA Tour Cover, 354th FS Warthog Logs &amp; SEAL Team 1 Charts</p>
      </header>
      <div className="vault-layout">
        <div className="vault-ui">
          <div className="vault-tabs" role="tablist" aria-label="1987–89 Intel Vault tabs">
            {(
              [
                ["cia", "CIA TOUR TRIO"],
                ["armor89", "354TH A-10 & 2ND"],
                ["seal", "SEAL TEAM 1"],
                ["vhs", "1987–89 REELS"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={vaultTab === id}
                className={`vault-tab ${vaultTab === id ? "active" : ""}`}
                onClick={() => setVaultTab(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="vault-file">
            <div className="file-tab">{current.tab}</div>
            <div
              className={`file-photo ${current.src ? "is-dossier" : ""}`}
              role={current.src ? "button" : undefined}
              tabIndex={current.src ? 0 : undefined}
              onClick={
                current.src
                  ? () =>
                      onInspect?.({
                        src: current.src,
                        alt: current.alt,
                        title: `${current.title} · Duology Intelligence`,
                        caption: current.note,
                      })
                  : undefined
              }
            >
              {current.src ? (
                <>
                  <PlateImage
                    src={current.src}
                    alt={current.alt}
                    className="file-photo-img"
                    fallbackTitle={current.title}
                  />
                  <span className="inspect-hint">ENLARGE</span>
                </>
              ) : (
                <svg viewBox="0 0 160 190" className="h-[88%] w-[88%]" aria-hidden="true">
                  {vaultTab === "armor89" && (
                    <g fill="none" stroke="#e29a3b" strokeWidth="1.5">
                      <rect x="8" y="12" width="144" height="150" fill="#141816" stroke="#e29a3b" />
                      <rect x="28" y="54" width="104" height="30" rx="4" fill="#232a22" stroke="#d4ccb4" />
                      <line x1="92" y1="62" x2="144" y2="56" stroke="#e29a3b" strokeWidth="3" />
                      <circle cx="44" cy="86" r="6" fill="#181c18" />
                      <circle cx="62" cy="86" r="6" fill="#181c18" />
                      <circle cx="80" cy="86" r="6" fill="#181c18" />
                      <circle cx="98" cy="86" r="6" fill="#181c18" />
                      <circle cx="116" cy="86" r="6" fill="#181c18" />
                      <text x="80" y="34" textAnchor="middle" fill="#f3ebd6" fontFamily="monospace" fontSize="8" fontWeight="700" stroke="none">
                        2ND ARMORED · SGT. GOOFY
                      </text>
                      <text x="80" y="118" textAnchor="middle" fill="#e29a3b" fontFamily="monospace" fontSize="7.5" fontWeight="700" stroke="none">
                        1987 M60A3 → 1989 M1A1
                      </text>
                      <text x="80" y="135" textAnchor="middle" fill="#9fb0a8" fontFamily="monospace" fontSize="6.5" stroke="none">
                        GERMANY → POLAND → BALTICS
                      </text>
                    </g>
                  )}
                  {vaultTab === "vhs" && (
                    <g>
                      <rect x="12" y="34" width="136" height="94" rx="4" fill="#181b1e" stroke="#e29a3b" strokeWidth="2" />
                      <circle cx="48" cy="80" r="20" fill="#2a2f34" stroke="#d4ccb4" strokeWidth="1.5" />
                      <circle cx="112" cy="80" r="20" fill="#2a2f34" stroke="#d4ccb4" strokeWidth="1.5" />
                      <rect x="64" y="62" width="32" height="36" fill="#0d1012" stroke="#4bb8a9" />
                      <text x="80" y="144" textAnchor="middle" fill="#e6dcc0" fontFamily="monospace" fontSize="7" fontWeight="700">
                        ZÉ COMICS // 354TH FS &apos;87
                      </text>
                    </g>
                  )}
                </svg>
              )}
              <span>
                {current.caption.split("\n").map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </div>
            <div className="file-meta">
              <b>{current.title}</b>
              <span>{current.sub}</span>
              <p>{current.note}</p>
              <i>{current.stamp}</i>
            </div>
          </div>
          <div className="vault-progress">
            <span>INTEL DECRYPTED</span>
            <div>
              <i />
            </div>
            <b>68%</b>
          </div>
        </div>
        <div className="vault-copy">
          <div>
            <b>01</b>
            <h3>CARIOCA PRESS &amp; TOUR DISGUISES</h3>
            <p>
              Every social-stealth photo captured by José Carioca, Nestor, and
              Pedrão in Cuba, Korea, Iran, and Sevastopol unlocks forged press
              passes, shortwave codes, and Soviet garrison morale reports.
            </p>
          </div>
          <div>
            <b>02</b>
            <h3>LATE-STAGE USSR EXHAUSTION TRACKER</h3>
            <p>
              Part I dossiers chronicle Moscow’s collapsing fuel, spare-part,
              and reserve queues as 8th ID Mortimer, 2nd Armored Goofy, 354th FS
              Porky, Coyote &amp; 1-6 Cav Elmer liberate Germany to the Baltics.
            </p>
          </div>
          <div>
            <b>03</b>
            <h3>PRE-DARKWING &amp; ZÉ COMICS VAULT</h3>
            <p>
              Unlock annotated <em>Zé Carioca</em> Brazilian comic lore, 1987
              combat aviation tapes, and SEAL Team 1 dossiers hinting at Drake
              Mallard’s future life in St. Canard.
            </p>
          </div>
        </div>
      </div>
      <SlideNumber87 n="10" label="INTEL VAULT" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 10 · TOON FIREFIGHT HORDE MODE (5-HERO THEATER LOCK)                 */
/* -------------------------------------------------------------------------- */
function Slide10_1987_Firefight({ duologyTitle }: Slide1987Props) {
  return (
    <FirefightSlidePanel
      era="1987"
      syncTheaterId={duologyTitle === "maritime" ? "naval" : "europe"}
      slideBadge={<SlideNumber87 n="11" label="FIREFIGHT MODE" />}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 11 · DUOLOGY ROADMAP & ASK                                           */
/* -------------------------------------------------------------------------- */
function Slide11_1987_Roadmap({ duologyTitle }: Slide1987Props) {
  const phases = [
    {
      n: "01",
      title: "VERTICAL SLICE",
      range: "M01–06",
      duration: 6,
      shareLabel: "17%",
      startPct: 0,
      widthPct: 16.67,
      colorKey: "phase-1",
      copy: "Fulda M60A3/Bradley + GIUK ASW & Marines playable slice.",
      milestones: [
        "Fulda armor & Apache holdout demo",
        "GIUK ASW, Marines & SEAL stealth slice",
        "Shared NVG + 2.5D shader sign-off",
      ],
      gate: "PLAYABLE DEMO · M06",
    },
    {
      n: "02",
      title: "PART I · EUROPE",
      range: "M07–22",
      duration: 16,
      shareLabel: "44%",
      startPct: 16.67,
      widthPct: 44.44,
      colorKey: "phase-2",
      copy: "Germany, Czech, Hungary, Poland & Baltics Warsaw Pact campaign.",
      milestones: [
        "5-hero armored & air-ground campaign",
        "NVA & Soviet armored doctrine AI",
        "Warsaw Pact co-op & Firefight launch",
      ],
      gate: "PART I GOLD · M22",
    },
    {
      n: "03",
      title: "PART II · MARITIME",
      range: "M23–36",
      duration: 14,
      shareLabel: "39%",
      startPct: 61.11,
      widthPct: 38.89,
      colorKey: "phase-3",
      copy: "Atlantic, Cuba, Korea, Iran ’88 & Crimea→Kyiv fleet campaign.",
      milestones: [
        "Carrier, cruiser & sub warfare suite",
        "Cuba, KPA, IRGC & Ukraine theaters",
        "Shared duology save & Vault sync",
      ],
      gate: "DUOLOGY COMPLETE · M36",
    },
  ];
  const ticks = [
    { label: "M01", pos: 0 },
    { label: "M06", pos: 16.67 },
    { label: "M12", pos: 33.33 },
    { label: "M22", pos: 61.11 },
    { label: "M30", pos: 83.33 },
    { label: "M36", pos: 100 },
  ];

  return (
    <article className="slide roadmap-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker87>Duology release cadence &amp; prototype ask</Kicker87>
          <h2>
            SHIPPING THE
            <br />
            <em>COLD WAR DUOLOGY</em>
          </h2>
        </div>
        <p>
          Focused 5-Hero Architecture: Part I Warsaw Pact Liberation Followed by
          Part II Naval-Air-Amphibious
        </p>
      </header>
      <div className="roadmap-layout">
        <div className="roadmap-copy">
          {phases.map((phase) => (
            <div className={`phase-card ${phase.colorKey}`} key={phase.n}>
              <div className="phase-card-top">
                <div className="phase-card-head">
                  <span className="phase-index">{phase.n}</span>
                  <small className="phase-range">
                    {phase.range} · {phase.duration} MO
                  </small>
                </div>
                <b className="phase-title">{phase.title}</b>
                <p className="phase-copy">{phase.copy}</p>
              </div>
              <div className="phase-meter-block">
                <div className="phase-meter-meta">
                  <span>TIME SHARE</span>
                  <strong>{phase.shareLabel}</strong>
                </div>
                <div className="phase-meter-track" aria-hidden="true">
                  <i
                    className={`phase-meter-fill ${phase.colorKey}`}
                    style={{ width: `${phase.widthPct}%` }}
                  />
                </div>
              </div>
              <ul className="phase-milestones">
                {phase.milestones.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="phase-gate">
                <span>GATE</span>
                <strong>{phase.gate}</strong>
              </div>
            </div>
          ))}
        </div>
        <div className="ask-card">
          <span>{duologyTitle === "europe" ? "PART I LEAD SLICE" : "PART II LEAD SLICE"}</span>
          <b>$12M</b>
          <h3>DUOLOGY VERTICAL SLICE</h3>
          <p>
            Build two playable 15-minute benchmarks—Mortimer &amp; Goofy’s
            M60A3/Warthog/Apache holdout in Germany plus Donald, CIA Trio,
            Panchito, Bugs &amp; SEAL Drake in the Gulf/Crimea—proving shared
            2.5D pipeline velocity before full production.
          </p>
          <div>
            <strong>DELIVERABLE</strong>
            <small>NVG SHADER + 5-HERO EUROPE &amp; 5-HERO MARITIME SLICES</small>
          </div>
        </div>
      </div>
      <div className="gantt" aria-label="36-month duology schedule">
        <div className="gantt-header">
          <span className="gantt-caption">36-MONTH DUOLOGY SCHEDULE</span>
          <div className="gantt-legend">
            {phases.map((phase) => (
              <span className="gantt-legend-item" key={phase.n}>
                <i className={`gantt-swatch ${phase.colorKey}`} aria-hidden="true" />
                {phase.n} · {phase.duration} MO
              </span>
            ))}
          </div>
        </div>
        <div className="gantt-years">
          {ticks.map((tick) => (
            <span
              key={tick.label}
              className={
                tick.pos === 0 ? "is-start" : tick.pos === 100 ? "is-end" : undefined
              }
              style={{ left: `${tick.pos}%` }}
            >
              {tick.label}
            </span>
          ))}
        </div>
        {phases.map((phase) => (
          <div className="gantt-row" key={phase.n}>
            <div className="gantt-label">
              <b>
                <em>{phase.n}</em> {phase.title}
              </b>
              <small>{phase.range}</small>
            </div>
            <div className="gantt-track">
              {ticks.map((tick) => (
                <u
                  key={tick.label}
                  className="gantt-tick-line"
                  style={{ left: `${tick.pos}%` }}
                  aria-hidden="true"
                />
              ))}
              <i
                className={`gantt-bar ${phase.colorKey}`}
                style={{ left: `${phase.startPct}%`, width: `${phase.widthPct}%` }}
              >
                <span>
                  {phase.duration} MO · {phase.shareLabel}
                </span>
              </i>
            </div>
          </div>
        ))}
      </div>
      <div className="roadmap-footer">
        <div className="studio-mark">
          <b>I&amp;I II</b>
          <span>COLD WAR DUOLOGY // 1987–89</span>
        </div>
        <div className="production-stamp">
          <span>DEFCON 2</span>
          <b>GREENLIGHT</b>
          <small>DUOLOGY // 1987–89</small>
        </div>
        <SlideNumber87 n="12" label="ROADMAP & ASK" />
      </div>
    </article>
  );
}

const SLIDES_1987 = [
  Slide01_1987,
  Slide02_1987_Crawl,
  Slide02_1987,
  Slide03_1987,
  Slide04_1987,
  Slide05_1987,
  Slide06_1987_Enemies,
  Slide07_1987,
  Slide08_1987,
  Slide09_1987_Vault,
  Slide10_1987_Firefight,
  Slide11_1987_Roadmap,
];

export function ColdWar1987Deck({
  onSwitchTo1941,
}: {
  onSwitchTo1941: () => void;
}) {
  const [current, setCurrent] = useState(0);
  const [duologyTitle, setDuologyTitle] = useState<Deck1987TheaterKey>("europe");
  const [transitioning, setTransitioning] = useState(false);
  const [lightbox, setLightbox] = useState<Lightbox1987Item | null>(null);
  const [activeVariantId, setActiveVariantId] = useState<string | null>(null);
  const [armoryOpen, setArmoryOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [scorePlaying, setScorePlaying] = useState(
    () => coldWarAudio.getState().scorePlaying
  );
  const [scoreTrack, setScoreTrack] = useState<ColdWarScoreTrack>(
    () => coldWarAudio.getState().scoreTrack
  );
  const [scoreSlots, setScoreSlots] = useState<
    Record<ColdWarScoreTrack, CustomScoreSlotState>
  >(() => coldWarAudio.getState().scoreSlots);
  const [trackPopoverOpen, setTrackPopoverOpen] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const scoreWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      "Ink & Iron II: Cold War Duology (1987–1989) — Pitch Deck";
    void coldWarAudio.initScoreStorage();
    return () => {
      document.title = prevTitle;
      coldWarAudio.shutdown();
    };
  }, []);

  useEffect(() => {
    return coldWarAudio.subscribe(() => {
      const next = coldWarAudio.getState();
      setScorePlaying(next.scorePlaying);
      setScoreTrack(next.scoreTrack);
      setScoreSlots(next.scoreSlots);
    });
  }, []);

  useEffect(() => {
    if (!trackPopoverOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        scoreWrapRef.current &&
        event.target instanceof Node &&
        !scoreWrapRef.current.contains(event.target)
      ) {
        setTrackPopoverOpen(false);
      }
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [trackPopoverOpen]);

  const goTo = (index: number) => {
    const next = Math.max(0, Math.min(SLIDES_1987.length - 1, index));
    if (next === current) return;
    setTransitioning(true);
    window.setTimeout(() => {
      setCurrent(next);
      stageRef.current?.scrollTo({ top: 0, behavior: "auto" });
      setTransitioning(false);
    }, 170);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (armoryOpen) return;
      if (trackPopoverOpen && event.key === "Escape") {
        setTrackPopoverOpen(false);
        return;
      }
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (lightbox) {
        if (event.key === "Escape") {
          setLightbox(null);
          setActiveVariantId(null);
        }
        return;
      }
      if (["ArrowRight", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        goTo(current + 1);
      }
      if (["ArrowLeft", "PageUp"].includes(event.key)) {
        event.preventDefault();
        goTo(current - 1);
      }
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(SLIDES_1987.length - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, lightbox, armoryOpen, trackPopoverOpen]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const CurrentSlide = SLIDES_1987[current];
  const activeMeta = COLD_WAR_SCORE_TRACK_META[scoreTrack];
  const activeSlot = scoreSlots[scoreTrack];
  const activeHasSource = Boolean(activeSlot.url || activeSlot.youtubeId);

  return (
    <main className={`deck-shell deck-1987 is-duology-${duologyTitle}`}>
      <header className="topbar">
        <div className="mini-brand">
          <b>I&amp;I II</b>
          <span>DUOLOGY ’87–89</span>
        </div>

        <div
          className="cw87-duology-switch"
          role="group"
          aria-label="Toggle 1987–1989 Duology Title"
        >
          {(["europe", "maritime"] as const).map((tid) => {
            const meta = DECK_1987_DUOLOGY_META[tid];
            const isSelected = duologyTitle === tid;
            return (
              <button
                key={tid}
                type="button"
                aria-pressed={isSelected}
                className={`cw87-duology-pill is-${tid} ${
                  isSelected ? "is-active" : ""
                }`}
                onClick={() => setDuologyTitle(tid)}
                title={`${meta.title} (${meta.routeSummary})`}
              >
                <span className="cw87-duology-full">{meta.shortTabLabel}</span>
                <span className="cw87-duology-compact">
                  {tid === "europe" ? "PT I · EUR" : "PT II · SEA"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="deck-switch-btn"
            onClick={onSwitchTo1941}
            title="Return to original 1941–1945 Ink & Iron WWII Pitch Deck"
          >
            <ShieldAlert className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>1941–45 ORIGINAL</span>
          </button>
          <div className="score-control-wrap" ref={scoreWrapRef}>
            <div
              className={`score-control-group is-${scoreTrack} ${scorePlaying ? "is-playing" : ""}`}
              role="group"
              aria-label="1986–1987 soundtrack player"
            >
              <button
                type="button"
                aria-pressed={scorePlaying}
                className={`score-btn is-${scoreTrack} ${scorePlaying ? "is-playing" : ""} ${
                  activeHasSource ? "has-source" : "is-empty"
                }`}
                onClick={() => coldWarAudio.toggleScore()}
                title={`${activeMeta.fullTitle} (${activeSlot.label})`}
              >
                {scorePlaying ? (
                  <Square className="w-3 h-3 shrink-0" aria-hidden="true" />
                ) : (
                  <Music className="w-3 h-3 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {scorePlaying ? activeMeta.activeLabel : activeMeta.playLabel}
                </span>
              </button>
              <div
                className="score-track-pill"
                role="group"
                aria-label="Switch soundtrack era mode"
              >
                {COLD_WAR_SCORE_TRACKS.map((trackId) => {
                  const meta = COLD_WAR_SCORE_TRACK_META[trackId];
                  const isSelected = scoreTrack === trackId;
                  const slotLoaded = Boolean(
                    scoreSlots[trackId].url || scoreSlots[trackId].youtubeId
                  );
                  return (
                    <button
                      key={trackId}
                      type="button"
                      aria-pressed={isSelected}
                      className={`score-track-btn is-${trackId} ${isSelected ? "is-active" : ""}`}
                      onClick={() => coldWarAudio.setScoreTrack(trackId)}
                      title={meta.fullTitle}
                    >
                      <span
                        className={`score-slot-dot ${slotLoaded ? "is-loaded" : ""}`}
                        aria-hidden="true"
                      />
                      <span>{meta.pillLabel}</span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                aria-expanded={trackPopoverOpen}
                aria-label="Manage YouTube or custom audio sources"
                className={`score-loader-toggle ${trackPopoverOpen ? "is-open" : ""}`}
                onClick={() => setTrackPopoverOpen((open) => !open)}
                title="Swap YouTube URL or upload your own MP3 for The Final Countdown & S.D.I."
              >
                <SlidersHorizontal className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span className="score-loader-label">TRACKS</span>
              </button>
            </div>

            {scorePlaying &&
              activeSlot.sourceType === "youtube" &&
              activeSlot.youtubeId && (
                <YouTubeScoreDock
                  trackId={scoreTrack}
                  slot={activeSlot}
                  popoverOpen={trackPopoverOpen}
                  onStop={() => {
                    if (coldWarAudio.getState().scorePlaying) {
                      coldWarAudio.toggleScore();
                    }
                  }}
                  onEmbedError={(trackId, msg) => coldWarAudio.setTrackError(trackId, msg)}
                />
              )}

            {trackPopoverOpen && (
              <ScoreTrackPopover
                activeTrack={scoreTrack}
                slots={scoreSlots}
                onClose={() => setTrackPopoverOpen(false)}
                onSelectTrack={(trackId) => {
                  coldWarAudio.setScoreTrack(trackId);
                  if (!coldWarAudio.getState().scorePlaying) {
                    coldWarAudio.toggleScore();
                  }
                }}
                onUploadFile={(trackId, file) => coldWarAudio.setTrackFile(trackId, file)}
                onSubmitUrl={(trackId, url) => coldWarAudio.setTrackUrl(trackId, url)}
                onResetTrack={(trackId) => coldWarAudio.resetTrackToDefault(trackId)}
              />
            )}
          </div>
          <button
            type="button"
            className="fullscreen"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            <span />
            <em className="fullscreen-label">
              {isFullscreen ? "EXIT FULLSCREEN" : "FULLSCREEN"}
            </em>
          </button>
        </div>
      </header>

      <div
        className={`stage ${transitioning ? "is-transitioning" : ""}`}
        ref={stageRef}
      >
        <CurrentSlide
          active={!transitioning}
          duologyTitle={duologyTitle}
          onSelectDuology={setDuologyTitle}
          onInspect={setLightbox}
          onOpenArmory={() => setArmoryOpen(true)}
          onGoToSlide={goTo}
        />
      </div>

      <nav className="deck-nav" aria-label="1987 Sequel slide navigation">
        <button
          type="button"
          className="nav-arrow prev"
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          aria-label="Previous slide"
        >
          ←
        </button>
        <div className="nav-center">
          <div className="nav-title">
            <b>{String(current + 1).padStart(2, "0")}</b>
            <span>{DECK_1987_SLIDE_NAMES[current]}</span>
          </div>
          <div className="progress">
            {SLIDES_1987.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => goTo(i)}
                className={
                  i === current ? "active" : i < current ? "visited" : ""
                }
                aria-label={`Go to slide ${i + 1}: ${DECK_1987_SLIDE_NAMES[i]}`}
              >
                <i />
              </button>
            ))}
          </div>
          <span className="nav-count">{SLIDES_1987.length}</span>
        </div>
        <button
          type="button"
          className="nav-arrow next"
          onClick={() => goTo(current + 1)}
          disabled={current === SLIDES_1987.length - 1}
          aria-label="Next slide"
        >
          →
        </button>
      </nav>

      {lightbox && (() => {
        const activeVariant = lightbox.variants?.length
          ? lightbox.variants.find((v) => v.id === activeVariantId) ??
            lightbox.variants[0]
          : null;
        const displaySrc = activeVariant?.src ?? lightbox.src;
        const displayAlt = activeVariant?.alt ?? lightbox.alt;
        const displayCaption = activeVariant?.caption ?? lightbox.caption;

        return (
          <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
            onClick={() => {
              setLightbox(null);
              setActiveVariantId(null);
            }}
          >
            <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox-header">
                <span>{lightbox.title}</span>
                {lightbox.variants && lightbox.variants.length > 1 && (
                  <div
                    className="cw87-optic-toggle"
                    role="group"
                    aria-label="Toggle goggles and night-vision mode"
                  >
                    {lightbox.variants.map((variant) => {
                      const isSelected = activeVariant?.id === variant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          aria-pressed={isSelected}
                          className={`cw87-optic-btn ${
                            variant.tone === "nvg" ? "is-nvg" : "is-day"
                          } ${isSelected ? "is-active" : ""}`}
                          onClick={() => setActiveVariantId(variant.id)}
                        >
                          {variant.label}
                        </button>
                      );
                    })}
                  </div>
                )}
                <button
                  type="button"
                  className="lightbox-close"
                  onClick={() => {
                    setLightbox(null);
                    setActiveVariantId(null);
                  }}
                >
                  CLOSE (ESC)
                </button>
              </div>
              <div
                className={`lightbox-media ${lightbox.secondarySrc ? "is-split" : ""}`}
              >
                {lightbox.customSvg === "abrams" ? (
                  <div className="w-[min(760px,84vw)] aspect-[16/9]">
                    <AbramsTacticalPlateSvg className="w-full h-full" />
                  </div>
                ) : lightbox.secondarySrc && displaySrc ? (
                  <div className="lightbox-pair">
                    <figure>
                      <img
                        src={displaySrc}
                        alt={displayAlt}
                        referrerPolicy="no-referrer"
                      />
                      {lightbox.primaryLabel && (
                        <figcaption>{lightbox.primaryLabel}</figcaption>
                      )}
                    </figure>
                    <figure>
                      <img
                        src={lightbox.secondarySrc}
                        alt={lightbox.secondaryAlt ?? displayAlt}
                        referrerPolicy="no-referrer"
                      />
                      {lightbox.secondaryLabel && (
                        <figcaption>{lightbox.secondaryLabel}</figcaption>
                      )}
                    </figure>
                  </div>
                ) : (
                  displaySrc && (
                    <img
                      src={displaySrc}
                      alt={displayAlt}
                      referrerPolicy="no-referrer"
                    />
                  )
                )}
              </div>
              <div className="lightbox-caption">{displayCaption}</div>
            </div>
          </div>
        );
      })()}

      <Armory1987Modal open={armoryOpen} onClose={() => setArmoryOpen(false)} />
    </main>
  );
}
