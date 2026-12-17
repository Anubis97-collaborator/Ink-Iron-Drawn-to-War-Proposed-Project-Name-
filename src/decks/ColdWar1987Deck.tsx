import { useEffect, useRef, useState } from "react";
import {
  Crosshair,
  Flame,
  Gauge,
  Music,
  Radio,
  ShieldAlert,
  SlidersHorizontal,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  DECK_1987_ASSETS,
  DECK_1987_BRIEFING_CLIPS,
  DECK_1987_PROGRESSION_AXES,
  DECK_1987_ROSTER,
  DECK_1987_SLIDE_NAMES,
  get1987CoopScenario,
  get1987ProgressionRowsByTheater,
  get1987RosterByTheater,
  type ColdWarSfxCategory,
  type ColdWarUnitId,
  type ColdWarUnitProfile,
  type Deck1987TheaterKey,
} from "../data/coldWar1987";
import {
  coldWarAudio,
  COLD_WAR_SCORE_TRACKS,
  COLD_WAR_SCORE_TRACK_META,
  makeColdWarSfxKey,
  type ColdWarScoreTrack,
  type ColdWarSfxKey,
  type CustomScoreSlotState,
} from "../utils/coldWarAudio";
import { Armory1987Modal } from "../components/coldwar1987/Armory1987Modal";
import { ScoreTrackPopover } from "../components/coldwar1987/ScoreTrackPopover";
import { YouTubeScoreDock } from "../components/coldwar1987/YouTubeScoreDock";
import {
  AbramsTacticalPlateSvg,
  UnitBadge1987,
} from "../components/coldwar1987/UnitArtwork1987";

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
}

type Slide1987Props = {
  active: boolean;
  onInspect?: (item: Lightbox1987Item) => void;
  onOpenArmory?: () => void;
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
          1987 Recon Plate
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

/* -------------------------------------------------------------------------- */
/* SLIDE 01 · HIGH CONCEPT                                                    */
/* -------------------------------------------------------------------------- */
function Slide01_1987() {
  return (
    <article className="slide hero-slide">
      <div className="poster-image">
        <div className="poster-split">
          <div className="poster-panel poster-panel-left">
            <PlateImage
              src={DECK_1987_ASSETS.hookBerlinOps}
              alt="1987 Berlin Wall night recon showing Daffy Duck as an Army Ranger alongside Delta Force Wile E. Coyote and Road Runner"
              className="poster-split-img cw87-hero-left-img"
              fallbackTitle="Berlin Wall · Delta & 75th Ranger"
            />
          </div>
          <div className="poster-panel poster-panel-right">
            <PlateImage
              src={DECK_1987_ASSETS.heroMaritimeStealth}
              alt="1987 North Atlantic missile destroyer launching SM-2 missile under Marvin the Martian's F-117 Nighthawk, Panchito's F/A-18 Hornet, and Launchpad McQuack's F-14 Tomcat"
              className="poster-split-img cw87-hero-right-img"
              fallbackTitle="GIUK Gap · F-117, F/A-18 & F-14"
            />
          </div>
        </div>
        <div className="poster-seam" />
        <div className="poster-vignette" />
        <div className="poster-caption">
          FULDA CORRIDOR · GIUK GAP // OCTOBER 1987
        </div>
      </div>
      <div className="hero-wash" />
      <div className="hero-content cw87-hero-content">
        <Kicker87>Standalone Cold War Gone Hot Sequel</Kicker87>
        <h1 className="hero-title cw87-hero-title">
          INK <i>&amp;</i> IRON <em>II</em>
        </h1>
        <div className="hero-subtitle">
          RED STORM <span>—</span> 1987
        </div>
        <p className="tagline">
          “Deterrence just failed—and the Toons just got missile clearance.”
        </p>
        <div className="elevator">
          <span>HIGH CONCEPT</span>
          <p>
            A standalone late-Cold-War combined-arms sequel in the spirit of{" "}
            <em>World in Conflict</em> and <em>Call of Duty: Black Ops</em>.
            Fulda Gap M1A1 tank charges, Delta sabotage, CIA Havana &amp;
            Cienfuegos recon, Aegis destroyers, stealth F-117 strikes, and 1987{" "}
            <em>DuckTales</em> rookie Launchpad McQuack learning the F-14 Tomcat.
          </p>
        </div>
      </div>
      <div className="hero-stamp">
        <span>DEFCON 2</span>
        <b>RED STORM</b>
        <small>SEQUEL DECK // 1987</small>
      </div>
      <SlideNumber87 n="01" label="HIGH CONCEPT" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 02 · THE HOOK                                                        */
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
      src: DECK_1987_ASSETS.hookBerlinOps,
      alt: "1987 Berlin Wall checkpoint recon photo with Army Ranger Daffy Duck and Delta Force Wile E. Coyote and Road Runner",
      stamp: "BERLIN SECTOR\nOCT 1987",
      caption: "TAPE 01 // CHECKPOINT ALPHA",
      title: "Tape 01 · Berlin Corridor Recon (Oct 1987)",
      detail:
        "35mm sodium-vapor reconnaissance plate splicing 75th Ranger SSgt. Daffy Duck and 1st SFOD-D operatives Wile E. Coyote & Road Runner along the Berlin concrete wall.",
    },
    {
      src: DECK_1987_ASSETS.ciaZeDossier,
      alt: "1987 CIA Cartoon Intelligence Agency operative Zé Carioca in Havana overlooking the Soviet naval base at Cienfuegos Bay, Cuba",
      stamp: "CIA // HAVANA\nOCT 1987",
      caption: "DOSSIER // CIENFUEGOS RECON",
      title: "UMBRA File · CIA Havana & Cienfuegos Station (1987)",
      detail:
        "Agent Zé Carioca on covert balcony watch in Havana—photographing Soviet submarines and guided-missile warships docked at Cienfuegos Bay.",
    },
  ];

  return (
    <article className="slide paper-slide">
      <div className="paper-grid" />
      <header className="slide-head">
        <Kicker87>The Cold War hook</Kicker87>
        <h2>
          NOT JUST RETRO.
          <br />
          <em>DETERRENCE GONE HOT.</em>
        </h2>
        <p>Why Classic Toons &amp; 1987 Rookie Icons Fit the Brink of WWIII</p>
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
          <div className="film-label">VHS ARCHIVE // KY-57 ENCRYPTED</div>
        </div>
        <div className="hook-copy">
          <Bullet87 title="Generational Continuity (1945 → 1987):">
            Veterans like Donald, Bugs, Panchito, Daffy, Zé, and Goofy move
            into 1987 billets—joined by Space-Age Marvin, Delta’s Coyote &amp;
            Road Runner, and rookie aviator Launchpad McQuack straight from the
            1987 <em>DuckTales</em> era.
          </Bullet87>
          <Bullet87 title="Analog-to-Digital Contrast:">
            Grounded 2D ink characters fight beneath CRT radar sweeps, green
            AN/PVS-7 night vision, VHS gun-camera static, and glowing Aegis VLS
            plumes.
          </Bullet87>
          <Bullet87 title="Authentic 1987 Doctrine Only:">
            F-117A black-project sorties, M1A1 turbine thrusts, M16A2 3-round
            bursts, and Standard Missiles—zero futuristic sci-fi clutter.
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
      <SlideNumber87 n="02" label="THE HOOK" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 03 · TWO THEATERS (ALL 9 CAST MEMBERS)                               */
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

  const inspectItem: Lightbox1987Item = {
    src:
      profile.id === "abrams"
        ? DECK_1987_ASSETS.goofyAbrams1stCav
        : profile.id === "aegis_dd"
          ? DECK_1987_ASSETS.donaldVirginiaCruiser
          : profile.id === "fa18"
            ? DECK_1987_ASSETS.panchitoHornetHarpoon
            : profile.id === "f14"
              ? DECK_1987_ASSETS.launchpadTomcatNimitz
              : profile.id === "f117"
                ? DECK_1987_ASSETS.marvinF117Poland
                : profile.id === "cia"
                  ? DECK_1987_ASSETS.ciaZeDossier
                  : profile.id === "delta"
                    ? DECK_1987_ASSETS.hookBerlinOps
                    : profile.id === "ranger"
                      ? DECK_1987_ASSETS.daffyRangerTehran
                      : profile.id === "usmc87"
                        ? DECK_1987_ASSETS.bugsCubaLanding
                        : DECK_1987_ASSETS.heroMaritimeStealth,
    alt:
      profile.id === "abrams"
        ? `${profile.name} (${profile.unit}) 1987 Cold War 1st Cavalry M1A1 Abrams archival photograph`
        : profile.id === "aegis_dd"
          ? `${profile.name} (${profile.unit}) 1987 Virginia-class nuclear missile cruiser CGN-38 with PO1 Donald Duck`
          : profile.id === "fa18"
            ? `${profile.name} (${profile.unit}) 1987 F/A-18 Hornet anti-ship strike with AGM-84 Harpoon missiles against Soviet fleet`
            : profile.id === "f14"
              ? `${profile.name} (${profile.unit}) 1987 F-14 Tomcat catapult launch off USS Nimitz in 1986 Top Gun style`
              : profile.id === "f117"
                ? `${profile.name} (${profile.unit}) 1987 F-117 stealth night bombing over Poland dropping ACME piano, anvil, safe, and Illudium Q-36 bomb`
                : profile.id === "ranger"
                  ? `${profile.name} (${profile.unit}) in full 1980s Ranger combat gear on the streets of Tehran during the Iran-Iraq Tanker War escalation`
                  : profile.id === "usmc87"
                    ? `${profile.name} (${profile.unit}) 1987 amphibious beach landing at Cuba in an AAV-7 to liberate the island from Fidel Castro`
                    : `${profile.name} (${profile.unit}) 1987 Cold War operational visual`,
    title: `${profile.unit} · ${profile.name}`,
    caption: `${profile.eraTag} — ${profile.copy} Signature Comms: "${profile.quote}"`,
  };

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
            title={`${profile.voiceProfile} · Click to hear tactical voice cue`}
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
            aria-label={`${profile.unit} 1987 combat audio controls`}
          >
            {CW_SFX_BUTTONS.map(({ category, label, Icon }) => {
              const key = makeColdWarSfxKey(profile.id, category);
              const isPlaying = activeSfx.has(key);
              const hw = profile.hardware[category];
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isPlaying}
                  title={`${hw} (${isPlaying ? "Click to stop" : "Click to toggle"})`}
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

function Slide03_1987({ active, onInspect }: Slide1987Props) {
  const [audioState, setAudioState] = useState(() => coldWarAudio.getState());

  useEffect(() => {
    return coldWarAudio.subscribe(() => setAudioState(coldWarAudio.getState()));
  }, []);

  useEffect(() => {
    if (!active) coldWarAudio.stopAll();
  }, [active]);

  const centralUnits = get1987RosterByTheater("central");
  const maritimeUnits = get1987RosterByTheater("maritime");

  const activeVoiceUnit = audioState.activeVoiceId
    ? DECK_1987_ROSTER.find((u) => u.id === audioState.activeVoiceId)
    : undefined;

  return (
    <article className="slide theater-slide cw87-theater-slide">
      <header className="center-head">
        <Kicker87>Nine-Unit Cold War Order of Battle · Official Heraldry</Kicker87>
        <h2>
          FULDA GAP. <em>GIUK MARITIME.</em>
        </h2>
        <div className="theater-sfx-bar" aria-live="polite">
          {activeVoiceUnit ? (
            <>
              <span className="theater-sfx-status is-active">
                <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                <b>{activeVoiceUnit.name.toUpperCase()}</b>
                <small>
                  {activeVoiceUnit.voiceProfile} · “{activeVoiceUnit.quote}”
                </small>
              </span>
              <button
                type="button"
                className="theater-sfx-stop"
                onClick={() => coldWarAudio.stopAll()}
              >
                <VolumeX className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>SILENCE</span>
              </button>
            </>
          ) : audioState.activeSfx.size > 0 ? (
            <>
              <span className="theater-sfx-status is-active">
                <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                <b>{audioState.activeSfx.size} ACTIVE</b>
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
                1987 HARDWARE &amp; VOICE COMMS · CLICK UNIT INSIGNIA FOR DOSSIERS
              </span>
            </span>
          )}
        </div>
      </header>
      <div className="theater-columns cw87-theater-columns">
        <section className="theater cw87-central">
          <div className="map-lines" />
          <div className="theater-title cw87-theater-title">
            <span>01 // CENTRAL FRONT &amp; COVERT · FULDA GAP · BERLIN · HAVANA</span>
            <h3>
              1ST CAVALRY, STEALTH &amp; <b>SPEC-OPS</b>
            </h3>
          </div>
          <div className="cw87-roster cw87-roster-5">
            {centralUnits.map((u) => (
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
        <section className="theater cw87-maritime">
          <div className="map-lines" />
          <div className="theater-title cw87-theater-title">
            <span>02 // MARITIME &amp; AMPHIBIOUS · GIUK GAP · CUBA BEACHHEAD</span>
            <h3>
              AEGIS FLEET, AIR WING &amp; <b>1ST MARINES</b>
            </h3>
          </div>
          <div className="cw87-roster cw87-roster-4">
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
      <SlideNumber87 n="03" label="TWO THEATERS" />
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
          <Kicker87>1987 Combined-Arms Tri-Domain Loop</Kicker87>
          <h2>
            FROM FOXHOLES TO
            <br />
            <em>SUPERSONIC INTERCEPT</em>
          </h2>
        </div>
        <p>
          Every theater rotates perspective across Special Forces covert raids,
          120mm armor &amp; missile destroyers, and stealth / carrier wings.
        </p>
      </header>
      <div className="mode-grid">
        <section className="mode-panel">
          <button
            type="button"
            className="hud-image scene-land"
            onClick={() =>
              onInspect?.({
                src: DECK_1987_ASSETS.hookBerlinOps,
                alt: "Berlin Wall Delta Force Wile E. Coyote, Road Runner and Army Ranger Daffy Duck",
                primaryLabel: "BERLIN // DELTA COYOTE & RANGER DAFFY",
                secondarySrc: DECK_1987_ASSETS.bugsCubaLanding,
                secondaryAlt: "1st Marines GySgt. Bugs Bunny landing at Cuba in an AAV-7 to liberate the island from Fidel Castro",
                secondaryLabel: "CUBA LIBERATION // 1ST MARINES BUGS BUNNY",
                title: "01 · LAND & COVERT SPEC-OPS (1987)",
                caption:
                  "Rotate between Delta Force laser designation (Wile E. & Road Runner), 75th Ranger Tehran Tanker War & Berlin raids (Daffy), CIA Havana & Cienfuegos espionage (Zé Carioca), and 1st Marine Division amphibious beach landings in Cuba (Bugs Bunny).",
              })
            }
          >
            <div className="hud-photo-split">
              <PlateImage
                src={DECK_1987_ASSETS.hookBerlinOps}
                alt="Delta Coyote, Road Runner, and Ranger Daffy at Berlin Wall"
                fallbackTitle="Delta & Ranger Berlin"
              />
              <PlateImage
                src={DECK_1987_ASSETS.bugsCubaLanding}
                alt="1st Marines Bugs Bunny landing in Cuba with AAV-7 amtrac"
                fallbackTitle="1st Marines Cuba Landing"
              />
              <div className="split-divider">
                <span>DELTA // 1ST MARINES</span>
              </div>
            </div>
            <div className="hud-scrim" />
            <span className="hud-corner tl" />
            <span className="hud-corner tr" />
            <span className="hud-corner bl" />
            <span className="hud-corner br" />
            <div className="hud-ammo">5.56 · 30/210</div>
            <div className="hud-name">COYOTE // DAFFY // BUGS // ZÉ</div>
            <div className="archive-id">SFOD-D / CIA / USMC</div>
          </button>
          <div className="mode-copy">
            <div className="mode-id">01</div>
            <div>
              <h3>LAND &amp; COVERT</h3>
              <p>
                Delta laser painting, Ranger airfield drops, CIA Havana &amp;
                Cienfuegos recon, and USMC M16A2 night-vision trench assaults.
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
                alt: "1987 Virginia-class nuclear guided missile cruiser CGN-38 commanded by PO1 Donald Duck alongside Sgt. Goofy's M1A1 Abrams",
                title: "02 · SEA & ARMOR (DONALD · GOOFY)",
                caption:
                  "Command PO1 Donald Duck aboard the Virginia-class nuclear cruiser (CGN-38) firing SM-2 from twin Mk 26 launchers offshore—or drive Sgt. Goofy's 63-ton M1A1 Abrams across the Fulda Gap.",
              })
            }
          >
            <div className="hud-photo-split">
              <PlateImage
                src={DECK_1987_ASSETS.donaldVirginiaCruiser}
                alt="Virginia-class nuclear guided missile cruiser CGN-38 with Donald Duck"
                className="cw87-crop-destroyer"
                fallbackTitle="Virginia-Class Cruiser"
              />
              <PlateImage
                src={DECK_1987_ASSETS.goofyAbrams1stCav}
                alt="1987 1st Cavalry Division M1A1 Abrams commanded by Sgt. Goofy"
                className="cw87-crop-abrams"
                fallbackTitle="1st Cav M1A1 Abrams"
              />
              <div className="split-divider">
                <span>CGN-38 // M1A1</span>
              </div>
            </div>
            <div className="hud-scrim" />
            <span className="hud-corner tl" />
            <span className="hud-corner tr" />
            <span className="hud-corner bl" />
            <span className="hud-corner br" />
            <div className="hud-ammo">SM-2 · SABOT</div>
            <div className="hud-name">DONALD // GOOFY</div>
            <div className="archive-id">AEGIS DD / 1ST CAV</div>
          </button>
          <div className="mode-copy">
            <div className="mode-id">02</div>
            <div>
              <h3>SEA &amp; ARMOR</h3>
              <p>
                Intercept Backfire missiles with Donald’s CIWS &amp; VLS
                batteries, or punch T-80 columns open in Goofy’s turbine M1A1
                Abrams.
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
                src: DECK_1987_ASSETS.panchitoHornetHarpoon,
                primaryLabel: "VFA-113 // PANCHITO HORNET HARPOON",
                secondarySrc: DECK_1987_ASSETS.launchpadTomcatNimitz,
                secondaryAlt: "Ens. Launchpad McQuack catapult launch in F-14 Tomcat off USS Nimitz (CVN-68)",
                secondaryLabel: "VF-84 // LAUNCHPAD F-14 NIMITZ TOP GUN CATAPULT",
                alt: "Cdr. Panchito Pistoles launching F/A-18 Hornet with Harpoon missiles alongside rookie Ens. Launchpad McQuack's F-14 Tomcat catapult launch off USS Nimitz",
                title: "03 · CARRIER AIR WING (PANCHITO · LAUNCHPAD · MARVIN)",
                caption:
                  "Cdr. Panchito's F/A-18 Hornet Harpoon anti-ship sweeps paired with rookie Ens. Launchpad McQuack's F-14 Tomcat catapult launch off the USS Nimitz in high-octane 1986 Top Gun naval style.",
              })
            }
          >
            <div className="hud-photo-split">
              <PlateImage
                src={DECK_1987_ASSETS.panchitoHornetHarpoon}
                alt="Panchito F/A-18 Hornet launching with Harpoon missiles against Soviet fleet"
                className="cw87-crop-destroyer"
                fallbackTitle="F/A-18 Hornet Anti-Ship Strike"
              />
              <PlateImage
                src={DECK_1987_ASSETS.launchpadTomcatNimitz}
                alt="Launchpad McQuack F-14 Tomcat launch off USS Nimitz"
                className="cw87-crop-abrams"
                fallbackTitle="F-14 Tomcat Nimitz Catapult"
              />
              <div className="split-divider">
                <span>F/A-18 // F-14</span>
              </div>
            </div>
            <div className="hud-scrim" />
            <span className="hud-corner tl" />
            <span className="hud-corner tr" />
            <span className="hud-corner bl" />
            <span className="hud-corner br" />
            <div className="hud-ammo">GBU-27 · AIM-54</div>
            <div className="hud-name">MARVIN // PANCHITO // LAUNCHPAD</div>
            <div className="archive-id">4450TH / CVW-87</div>
          </button>
          <div className="mode-copy">
            <div className="mode-id">03</div>
            <div>
              <h3>STEALTH &amp; AIR</h3>
              <p>
                Radar-blind F-117 strikes under Marvin, Hornet CAS sweeps with
                Panchito, and chaotic swing-wing F-14 sorties under rookie
                Launchpad.
              </p>
            </div>
          </div>
        </section>
      </div>
      <SlideNumber87 n="04" label="GAMEPLAY" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 05 · 1987 ESCALATION TIMELINE                                        */
/* -------------------------------------------------------------------------- */
function Slide05_1987() {
  const [activeTheater, setActiveTheater] =
    useState<Deck1987TheaterKey>("central");
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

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
          <Kicker87>21-Day Cold War Escalation Arc</Kicker87>
          <h2>
            EARNED CLEARANCE.
            <br />
            <em>1987 HARDWARE ONLY.</em>
          </h2>
        </div>
        <div className="progression-head-meta">
          <p>
            Click any milestone node to inspect 1987 Order-of-Battle deployments
          </p>
          <div
            className="coop-seg progression-theater-tabs"
            role="tablist"
            aria-label="Filter 1987 escalation timeline by theater"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTheater === "central"}
              className={activeTheater === "central" ? "active" : ""}
              onClick={() => {
                setActiveTheater("central");
                setSelectedKey(null);
              }}
            >
              CENTRAL FRONT · 3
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
              NORTHERN FLANK · 3
            </button>
          </div>
        </div>
      </header>
      <div className="progression-scroll">
        <div className="timeline-years-row">
          <div className="timeline-axis-label">1987 COMMAND &amp; CAST</div>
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
              activeTheater === "central" ? "#e29a3b" : "#4bb8a9";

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
      <SlideNumber87 n="05" label="ESCALATION" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 06 · 1987 TOON PHYSICS                                               */
/* -------------------------------------------------------------------------- */
function Slide06_1987({ onInspect }: Slide1987Props) {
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
      title: "ACME LASER TRAP",
      tag: "DELTA // FULDA",
      src: DECK_1987_ASSETS.physicsAcmeDelta,
      alt: "Wile E. Coyote in Delta Force vest aiming a laser designator beside an oversized red ACME magnet pulling Soviet shells while Road Runner speeds past",
      caption:
        "ACME super-magnets yank incoming T-80 rounds off trajectory while Coyote & Road Runner laser-paint bunkers.",
    },
    {
      step: "02",
      title: "ANY CRASH COUNTS",
      tag: "F-14 // LAUNCHPAD",
      src: DECK_1987_ASSETS.launchpadTomcatNimitz,
      alt: "Launchpad McQuack launching his F-14 Tomcat off the USS Nimitz in 1986 Top Gun style",
      caption:
        "Launchpad launches his F-14 Tomcat off the USS Nimitz in high-octane 1986 Top Gun style, surviving chaotic carrier traps with pure 1987 DuckTales cartoon elasticity.",
    },
    {
      step: "03",
      title: "DEAD-DROP DECOY",
      tag: "CIA & RANGERS // COVERT",
      src: DECK_1987_ASSETS.hookBerlinOps,
      alt: "Daffy Ranger and Delta team operating along the Berlin Wall",
      caption:
        "Daffy’s cardboard decoy drops & Zé’s Cienfuegos microfilm dead-drops pull Pact & Soviet naval patrols out of position.",
    },
  ];

  return (
    <article className="slide slapstick-slide">
      <div className="paper-grid" />
      <header className="slide-head horizontal">
        <div>
          <Kicker87>Weaponized cartoon logic · missile age</Kicker87>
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
          <Bullet87 title="The 1987 Roger Rabbit Rule:">
            Enemy shells and Sam sites are lethal—so Delta’s Coyote deploys
            oversized ACME magnets and springboards only when real 1987 hardware
            can’t break an ambush.
          </Bullet87>
          <Bullet87 title="Rookie Aviator Elasticity:">
            Launchpad McQuack learns the F-14 Tomcat through survivable belly
            skids and accidental flare dumps that somehow distract incoming
            heat-seekers.
          </Bullet87>
          <div className="sneeze-card">
            <span>MECHANICAL GAG CASE STUDY</span>
            <b>“ACME ANTI-TANK MAGNET + PAVEWAY”</b>
            <p>
              Delta lures a T-80 platoon onto a bridge, activates an ACME magnet
              crate to snag incoming shells mid-air, and triggers Marvin’s
              stealth F-117 laser strike.
            </p>
          </div>
        </div>
        <div className="storyboard">
          <div className="story-label">
            <b>THREE-BEAT 1987 GADGET CHAIN</b>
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
      <SlideNumber87 n="06" label="TOON PHYSICS" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 07 · BUDGET & ART (THERMAL / NVG SHADER)                             */
/* -------------------------------------------------------------------------- */
function Slide07_1987({ onInspect, onOpenArmory }: Slide1987Props) {
  const budget = [
    ["2.5D NVG & RIM SHADER", "$18M", "42%"],
    ["ARMOR, AEGIS & FLIGHT SIM", "$26M", "66%"],
    ["2D CEL ANIMATION & VOICE", "$24M", "58%"],
    ["CO-OP & FULDA HOLDOUT", "$17M", "38%"],
    ["AUDIO, VHS & QA POLISH", "$15M", "32%"],
  ];

  return (
    <article className="slide budget-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker87>Sequel engine efficiency &amp; 1987 shader upgrades</Kicker87>
          <h2>
            SHARED 2.5D CORE.
            <br />
            <em>30% SEQUEL SAVINGS.</em>
          </h2>
        </div>
        <p>
          Adding AN/PVS-7 Night Vision, Thermal FLIR &amp; Missile Plume Lighting
          on the Proven Ink &amp; Iron Pipeline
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
                  "Unlit 2D cel animation without emerald AN/PVS-7 scatter or 5.56 muzzle rim lighting floats off dark 1987 bunkers.",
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
                  "Real-time emerald night-vision bounce + amber 5.56mm flash rim lighting grounds Bugs inside a rain-soaked 1987 coastal bunker.",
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
            <b>1987 SHADER SUITE</b>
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
            <b>ENGINE LEVERAGE OVER $450M BLOAT.</b> Building on the first
            game’s 2.5D cel-integration pipeline cuts sequel R&amp;D by a
            third—putting funds straight into F-117 stealth, Aegis ships, and
            destructible German towns.
          </p>
          <p>
            <b>1987 TELEMETRY &amp; DESTRUCTION.</b> Reactive M1A1 turbine
            exhaust, radar chaff clouds, and laser-designated airstrikes run at a
            locked 60–120 FPS.
          </p>
          <div className="budget-total">
            <span>SEQUEL PRODUCTION TARGET</span>
            <b>$85M–$100M</b>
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
      <SlideNumber87 n="07" label="BUDGET & ART" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 08 · 1987 INTEL VAULT                                                */
/* -------------------------------------------------------------------------- */
function Slide08_1987({ onInspect }: Slide1987Props) {
  const [vaultTab, setVaultTab] = useState<
    "cia" | "tonopah" | "teletype" | "vhs"
  >("cia");

  const current = {
    cia: {
      tab: "UMBRA // HAVANA",
      caption: "AGENT ZÉ CARIOCA\nHAVANA · CIENFUEGOS",
      title: "FILE CU-1987-001",
      sub: "CIA SPECIAL ACTIVITIES // HAVANA & CIENFUEGOS",
      note: "Cienfuegos Soviet naval pier telephoto frames, Havana dead-drops & Cuban V02a shortwave numbers intercepts.",
      stamp: "TOP SECRET // UMBRA",
      src: DECK_1987_ASSETS.ciaZeDossier,
      alt: "1987 CIA Cartoon Intelligence Agency operative Zé Carioca in Havana spying on Cienfuegos naval base",
    },
    tonopah: {
      tab: "BLACK PROJECT // NV",
      caption: "MAJ. MARVIN\n4450TH TAC GP · F-117A",
      title: "TONOPAH LOG 87",
      sub: "SENIOR TREND // NIGHTHAWK",
      note: "Declassified Nevada test-range radar cross-section charts & Paveway targeting tapes.",
      stamp: "NOFORN // EYES ONLY",
      src: undefined,
      alt: "",
    },
    teletype: {
      tab: "LINK-11 // GIUK",
      caption: "PO1 DONALD DUCK\nUSN MISSILE DESTROYER",
      title: "FLASH CABLE 042",
      sub: "DONALD → PANCHITO & LAUNCHPAD",
      note: "High-priority CIC intercept warning carrier wings of incoming Backfire bomber waves.",
      stamp: "PRIORITY FLASH",
      src: undefined,
      alt: "",
    },
    vhs: {
      tab: "BROADCAST // 1987",
      caption: "1987 VHS & STUDIO\nARCHIVAL REELS",
      title: "TAPE VAULT 1987",
      sub: "DUCKTALES & CLASSIC SHORTS",
      note: "Unlockable 1987 DuckTales pilot clips starring Launchpad alongside classic Coyote/Marvin reels.",
      stamp: "HI-FI STEREO",
      src: undefined,
      alt: "",
    },
  }[vaultTab];

  return (
    <article className="slide vault-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker87>Unlockable Cold War museum &amp; CIA dossier hub</Kicker87>
          <h2>
            BLACK-PROJECT ARCHIVES:
            <br />
            <em>A LIVING 1987 BRIEFING ROOM</em>
          </h2>
        </div>
        <p>Between Missions: Tonopah Logs, CIA Cables &amp; 1987 Broadcast Vault</p>
      </header>
      <div className="vault-layout">
        <div className="vault-ui">
          <div className="vault-tabs" role="tablist" aria-label="1987 Intel Vault tabs">
            {(
              [
                ["cia", "CIA DOSSIER"],
                ["tonopah", "F-117 TONOPAH"],
                ["teletype", "AEGIS TELETYPE"],
                ["vhs", "1987 VHS VAULT"],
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
                        title: `${current.title} · Cartoon Intelligence Agency`,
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
                  {vaultTab === "tonopah" && (
                    <g fill="none" stroke="#a8f0e4" strokeWidth="1.5">
                      <rect x="8" y="12" width="144" height="150" fill="#101c22" stroke="#4bb8a9" />
                      <polygon points="80,32 138,108 80,88 22,108" fill="#1e2d34" stroke="#e29a3b" strokeWidth="2" />
                      <circle cx="80" cy="70" r="3.5" fill="#5ce075" stroke="none" />
                      <text x="80" y="132" textAnchor="middle" fill="#a8f0e4" fontFamily="monospace" fontSize="8" fontWeight="700" stroke="none">
                        4450TH TAC GP · F-117A
                      </text>
                      <text x="80" y="145" textAnchor="middle" fill="#e29a3b" fontFamily="monospace" fontSize="6.5" stroke="none">
                        PILOT: MARVIN // RCS: 0.001
                      </text>
                    </g>
                  )}
                  {vaultTab === "teletype" && (
                    <g>
                      <rect x="10" y="14" width="140" height="148" fill="#e7dfc4" stroke="#534d3d" strokeWidth="1.5" />
                      <text x="80" y="34" textAnchor="middle" fill="#1c2224" fontFamily="monospace" fontSize="9.5" fontWeight="800">
                        NAVAL FLASH TELETYPE
                      </text>
                      <line x1="22" y1="42" x2="138" y2="42" stroke="#857c63" />
                      <text x="20" y="60" fill="#23282a" fontFamily="monospace" fontSize="6.5" fontWeight="700">
                        FM: PO1 DONALD DUCK (DDG)
                      </text>
                      <text x="20" y="72" fill="#23282a" fontFamily="monospace" fontSize="6.5" fontWeight="700">
                        TO: CDR PANCHITO / ENS MCQUACK
                      </text>
                      <text x="20" y="92" fill="#903b2c" fontFamily="monospace" fontSize="6.2" fontWeight="700">
                        VAMPIRES INBOUND BRG 040.
                      </text>
                      <text x="20" y="104" fill="#23282a" fontFamily="monospace" fontSize="6.2">
                        SM-2 BATTERIES WEAPONS FREE.
                      </text>
                      <text x="20" y="116" fill="#23282a" fontFamily="monospace" fontSize="6.2">
                        KEEP ROOKIE AWAY FROM WIRE #1!
                      </text>
                    </g>
                  )}
                  {vaultTab === "vhs" && (
                    <g>
                      <rect x="12" y="34" width="136" height="94" rx="4" fill="#181b1e" stroke="#e29a3b" strokeWidth="2" />
                      <circle cx="48" cy="80" r="20" fill="#2a2f34" stroke="#d4ccb4" strokeWidth="1.5" />
                      <circle cx="112" cy="80" r="20" fill="#2a2f34" stroke="#d4ccb4" strokeWidth="1.5" />
                      <rect x="64" y="62" width="32" height="36" fill="#0d1012" stroke="#4bb8a9" />
                      <text x="80" y="144" textAnchor="middle" fill="#e6dcc0" fontFamily="monospace" fontSize="7.5" fontWeight="700">
                        DUCKTALES '87 // LOONEY REELS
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
            <h3>CARTOON INTELLIGENCE AGENCY</h3>
            <p>
              Every covert collectible Zé Carioca photographs in Havana and at
              the Cienfuegos Soviet naval base unlocks redacted Caribbean naval
              dossiers, numbers-station tapes, and radar charts.
            </p>
          </div>
          <div>
            <b>02</b>
            <h3>TONOPAH STEALTH &amp; VHS VAULT</h3>
            <p>
              Unlock classic <em>DuckTales</em> (1987) Launchpad training shorts,
              Marvin space-age reels, and Coyote/Road Runner blueprint archives.
            </p>
          </div>
          <div>
            <b>03</b>
            <h3>OLD BREED &amp; ROOKIE DEBRIEFS</h3>
            <p>
              Mockumentary ready-room interviews pitting grizzled WWII Toon
              veterans Bugs &amp; Donald against wide-eyed 1987 rookie Launchpad
              McQuack.
            </p>
          </div>
        </div>
      </div>
      <SlideNumber87 n="08" label="INTEL VAULT" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 09 · SYNCHRONIZED 1987 CO-OP                                         */
/* -------------------------------------------------------------------------- */
function Slide09_1987() {
  const [theater, setTheater] = useState<Deck1987TheaterKey>("central");
  const [phase, setPhase] = useState<"all" | "mark" | "suppress" | "strike">(
    "all"
  );

  const scenario = get1987CoopScenario(theater);
  const togglePhase = (target: "mark" | "suppress" | "strike") =>
    setPhase((prev) => (prev === target ? "all" : target));

  const isMark = phase === "all" || phase === "mark";
  const isSuppress = phase === "all" || phase === "suppress";
  const isStrike = phase === "all" || phase === "strike";
  const accent = theater === "central" ? "#e29a3b" : "#4bb8a9";

  return (
    <article className="slide coop-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker87>1987 Combined-Arms Tri-Domain Co-Op</Kicker87>
          <h2>
            SYNCHRONIZED
            <br />
            <em>COLD WAR CO-OP</em>
          </h2>
        </div>
        <p>Three Players. Laser Paint → Heavy Suppress → Stealth / Jet Strike.</p>
      </header>
      <div className="coop-layout">
        <div
          className={`battle-map ${
            theater === "maritime" ? "is-europe" : "is-pacific"
          }`}
        >
          <div className="coop-topbar">
            <div className="coop-seg" role="group" aria-label="Select 1987 scenario">
              <button
                type="button"
                aria-pressed={theater === "central"}
                className={theater === "central" ? "active" : ""}
                onClick={() => setTheater("central")}
              >
                CENTRAL · FULDA GAP
              </button>
              <button
                type="button"
                aria-pressed={theater === "maritime"}
                className={theater === "maritime" ? "active" : ""}
                onClick={() => setTheater("maritime")}
              >
                MARITIME · GIUK GAP
              </button>
            </div>
            <div className="coop-seg" role="group" aria-label="Filter co-op phase">
              {(
                [
                  ["all", "OVERVIEW"],
                  ["mark", "01 PAINT"],
                  ["suppress", "02 SUPPRESS"],
                  ["strike", "03 STRIKE"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={phase === key}
                  className={phase === key ? "active" : ""}
                  onClick={() => setPhase(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="coop-svg-stage">
            <svg
              viewBox="0 0 760 350"
              className="coop-svg"
              role="img"
              aria-label="Interactive 1987 co-op diagram showing P01 Laser Paint, P02 Abrams or Aegis Suppress, and P03 F-117 or F/A-18 and F-14 Strike"
            >
              <defs>
                <marker
                  id="cw87-arrow-mark"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#5ce075" />
                </marker>
                <marker
                  id="cw87-arrow-sup"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={accent} />
                </marker>
                <marker
                  id="cw87-arrow-str"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#f3c46b" />
                </marker>
              </defs>

              <g stroke="#85969c" strokeOpacity="0.14" strokeWidth="1">
                <line x1="0" y1="115" x2="760" y2="115" strokeDasharray="4 5" />
                <line x1="0" y1="225" x2="760" y2="225" strokeDasharray="4 5" />
                <line x1="230" y1="0" x2="230" y2="350" />
                <line x1="480" y1="0" x2="480" y2="350" />
              </g>
              <text x="16" y="20" fill="#92a4aa" fontFamily="monospace" fontSize="9" fontWeight="700">
                {scenario.altAltitudeLabel}
              </text>
              <text x="16" y="132" fill="#92a4aa" fontFamily="monospace" fontSize="9" fontWeight="700">
                {scenario.flankZoneLabel}
              </text>

              {/* Terrain Profile */}
              {theater === "central" ? (
                <path
                  d="M0 256 L175 246 L260 228 L355 246 L465 236 L555 210 L760 202 L760 350 L0 350 Z"
                  fill="#1f2822"
                  stroke="#536154"
                  strokeWidth="1.5"
                />
              ) : (
                <g>
                  <path d="M0 264 Q120 258 250 266 L250 350 L0 350 Z" fill="#14262e" />
                  <path
                    d="M235 266 L310 242 L385 246 L495 218 L575 198 L760 198 L760 350 L235 350 Z"
                    fill="#21292e"
                    stroke="#4f6670"
                    strokeWidth="1.5"
                  />
                </g>
              )}

              {/* Hardpoint Target */}
              <g transform="translate(568, 174)">
                <path
                  d="M0 54 L16 18 L108 18 L128 54 Z"
                  fill="#2f373b"
                  stroke="#90a0a6"
                  strokeWidth="1.5"
                />
                <rect x="44" y="2" width="38" height="16" fill="#1e2427" stroke="#85949a" />
                <line
                  x1="63"
                  y1="4"
                  x2={isSuppress ? "84" : "38"}
                  y2={isSuppress ? "10" : "-12"}
                  stroke={isSuppress ? "#7c888c" : "#e65b45"}
                  strokeWidth="2.5"
                />
                <text x="64" y="69" textAnchor="middle" fill="#ced8dc" fontFamily="monospace" fontSize="8" fontWeight="700">
                  {scenario.targetName}
                </text>
              </g>

              {/* Phase 01: Laser Designation */}
              <g style={{ opacity: isMark ? 1 : 0.18, transition: "opacity 0.18s ease" }}>
                <line
                  x1="364"
                  y1="234"
                  x2="582"
                  y2="196"
                  stroke="#5ce075"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                  markerEnd="url(#cw87-arrow-mark)"
                />
                <circle cx="585" cy="195" r="7" fill="#5ce075" fillOpacity="0.32" stroke="#5ce075" />
              </g>

              {/* Phase 02: Suppress */}
              <g style={{ opacity: isSuppress ? 1 : 0.18, transition: "opacity 0.18s ease" }}>
                <path
                  d={theater === "central" ? "M188 228 Q390 194 585 204" : "M162 232 Q365 92 608 182"}
                  fill="none"
                  stroke={accent}
                  strokeWidth="2.6"
                  strokeDasharray="7 4"
                  markerEnd="url(#cw87-arrow-sup)"
                />
                <text x="625" y="160" textAnchor="middle" fill={accent} fontFamily="monospace" fontSize="8.2" fontWeight="800">
                  {scenario.suppressedTag}
                </text>
              </g>

              {/* Phase 03: Stealth / Jet Strike */}
              <g style={{ opacity: isStrike ? 1 : 0.18, transition: "opacity 0.18s ease" }}>
                <line
                  x1="258"
                  y1="78"
                  x2="604"
                  y2="188"
                  stroke="#f3c46b"
                  strokeWidth="2.8"
                  markerEnd="url(#cw87-arrow-str)"
                />
                <text x="488" y="274" textAnchor="middle" fill="#5ce075" fontFamily="monospace" fontSize="8.5" fontWeight="700">
                  {scenario.strikeTag} → SECTOR CLEARED
                </text>
              </g>

              {/* P01 Node */}
              <g
                className="coop-node-btn"
                role="button"
                tabIndex={0}
                onClick={() => togglePhase("mark")}
              >
                <circle cx="356" cy="236" r="8" fill="#e4dcc4" stroke="#111" strokeWidth="2" />
                <rect x="242" y="272" width="198" height="40" fill="#101518" fillOpacity="0.94" stroke="#5ce075" />
                <text x="250" y="288" fill="#5ce075" fontFamily="monospace" fontSize="8" fontWeight="800">
                  {scenario.p1Unit}
                </text>
                <text x="250" y="303" fill="#e4dcc4" fontFamily="sans-serif" fontSize="9.5" fontWeight="600">
                  {scenario.p1Action}
                </text>
              </g>

              {/* P02 Node */}
              <g
                className="coop-node-btn"
                role="button"
                tabIndex={0}
                onClick={() => togglePhase("suppress")}
              >
                <rect x="16" y="148" width="204" height="40" fill="#101518" fillOpacity="0.94" stroke={accent} />
                <text x="24" y="164" fill={accent} fontFamily="monospace" fontSize="8" fontWeight="800">
                  {scenario.p2Unit}
                </text>
                <text x="24" y="179" fill="#e4dcc4" fontFamily="sans-serif" fontSize="9.5" fontWeight="600">
                  {scenario.p2Action}
                </text>
              </g>

              {/* P03 Node */}
              <g
                className="coop-node-btn"
                role="button"
                tabIndex={0}
                onClick={() => togglePhase("strike")}
              >
                <rect x="272" y="24" width="228" height="40" fill="#101518" fillOpacity="0.94" stroke="#f3c46b" />
                <text x="280" y="40" fill="#f3c46b" fontFamily="monospace" fontSize="8" fontWeight="800">
                  {scenario.p3Unit}
                </text>
                <text x="280" y="55" fill="#e4dcc4" fontFamily="sans-serif" fontSize="9.5" fontWeight="600">
                  {scenario.p3Action}
                </text>
              </g>
            </svg>
          </div>

          <div className="coop-readout">
            {phase === "all" ? (
              <div className="coop-readout-grid">
                <div>
                  <b>01 LASER PAINT</b>
                  <span>{scenario.p1Action}</span>
                </div>
                <div>
                  <b>02 SUPPRESS</b>
                  <span>{scenario.p2Action}</span>
                </div>
                <div>
                  <b>03 STRIKE</b>
                  <span>{scenario.p3Action}</span>
                </div>
              </div>
            ) : (
              <div className="coop-readout-detail">
                <b>
                  {phase === "mark"
                    ? "PHASE 01 · PAINT"
                    : phase === "suppress"
                      ? "PHASE 02 · SUPPRESS"
                      : "PHASE 03 · STRIKE"}
                </b>
                <p>
                  {phase === "mark"
                    ? scenario.markDetail
                    : phase === "suppress"
                      ? scenario.suppressDetail
                      : scenario.strikeDetail}
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="coop-copy">
          <div className="coop-feature">
            <span>DROP-IN SQUAD CAMPAIGN</span>
            <b>3</b>
            <p>
              players operate Delta/Marines on the ground, Abrams/Destroyers on
              the flank, and F-117/F/A-18/F-14 wings overhead.
            </p>
          </div>
          <div className="coop-loop">
            <div>
              <b>01</b>
              <span>PAINT</span>
            </div>
            <i>→</i>
            <div>
              <b>02</b>
              <span>SUPPRESS</span>
            </div>
            <i>→</i>
            <div>
              <b>03</b>
              <span>STRIKE</span>
            </div>
          </div>
          <div className="survival-card">
            <span>CO-OP SURVIVAL MODE</span>
            <h3>“FULDA HOLDOUT”</h3>
            <p>
              Endless Pact armored waves &amp; Hind gunships—call in Standard
              Missiles and rare ACME Mystery Crate traps to hold the valley.
            </p>
          </div>
        </div>
      </div>
      <SlideNumber87 n="09" label="CO-OP" />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 10 · ROADMAP & ASK                                                   */
/* -------------------------------------------------------------------------- */
function Slide10_1987() {
  const phases = [
    ["01", "VERTICAL SLICE", "M01–06", "Fulda M1A1 + GIUK Tomcat slice", "6"],
    ["02", "CENTRAL & CARIBBEAN", "M07–22", "Havana CIA, Delta & F-117 campaign", "16"],
    ["03", "MARITIME & CO-OP", "M23–36", "Aegis DD, Hornet/F-14 & Fulda Holdout", "14"],
  ];

  return (
    <article className="slide roadmap-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker87>Standalone sequel production &amp; ask</Kicker87>
          <h2>
            THE ROAD TO
            <br />
            <em>RED STORM ’87</em>
          </h2>
        </div>
        <p>36-Month Accelerated Sequel Pipeline on Proven 2.5D Ink-Shader Tech</p>
      </header>
      <div className="roadmap-layout">
        <div className="roadmap-copy">
          {phases.map(([n, title, months, copy]) => (
            <div className="phase-card" key={n}>
              <span>{n}</span>
              <div>
                <b>{title}</b>
                <small>{months}</small>
                <p>{copy}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="ask-card">
          <span>SEQUEL PROTOTYPE ASK</span>
          <b>$12M</b>
          <h3>VERTICAL SLICE / CO-LICENSE</h3>
          <p>
            Build the 15-minute Fulda Gap &amp; GIUK Gap vertical slice and clear
            expanded 1987 IP tiers—adding Delta Coyote/Road Runner, Marvin, and
            DuckTales’ Launchpad McQuack alongside the returning WWII cast.
          </p>
          <div>
            <strong>DELIVERABLE</strong>
            <small>NVG SHADER + F-14 / M1A1 / F-117 SLICE</small>
          </div>
        </div>
      </div>
      <div className="gantt">
        <div className="gantt-years">
          <span>M01</span>
          <span>06</span>
          <span>12</span>
          <span>22</span>
          <span>30</span>
          <span>36</span>
        </div>
        {phases.map(([n, title, , , duration], i) => (
          <div className="gantt-row" key={n}>
            <b>{title}</b>
            <div>
              <i className={`gantt-bar bar-${i + 1}`}>
                <span>{duration} MO</span>
              </i>
            </div>
          </div>
        ))}
      </div>
      <div className="production-stamp">
        <span>DEFCON 2</span>
        <b>GREENLIGHT</b>
        <small>RED STORM // 1987</small>
      </div>
      <div className="studio-mark">
        <b>I&amp;I II</b>
        <span>STANDALONE SEQUEL PITCH // 1987</span>
      </div>
      <SlideNumber87 n="10" label="ROADMAP & ASK" />
    </article>
  );
}

const SLIDES_1987 = [
  Slide01_1987,
  Slide02_1987,
  Slide03_1987,
  Slide04_1987,
  Slide05_1987,
  Slide06_1987,
  Slide07_1987,
  Slide08_1987,
  Slide09_1987,
  Slide10_1987,
];

export function ColdWar1987Deck({
  onSwitchTo1941,
}: {
  onSwitchTo1941: () => void;
}) {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [lightbox, setLightbox] = useState<Lightbox1987Item | null>(null);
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
    document.title = "Ink & Iron II: Red Storm ’87 — Cold War Gone Hot Pitch Deck";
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
        if (event.key === "Escape") setLightbox(null);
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
      if (event.key === "End") goTo(9);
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
    <main className="deck-shell deck-1987">
      <header className="topbar">
        <div className="mini-brand">
          <b>I&amp;I II</b>
          <span>RED STORM ’87</span>
        </div>
        <div className="topbar-meta">
          <span>PROJECT // 1987 COLD WAR</span>
          <i />
          <span>STANDALONE SEQUEL</span>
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
          onInspect={setLightbox}
          onOpenArmory={() => setArmoryOpen(true)}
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
          <span className="nav-count">10</span>
        </div>
        <button
          type="button"
          className="nav-arrow next"
          onClick={() => goTo(current + 1)}
          disabled={current === 9}
          aria-label="Next slide"
        >
          →
        </button>
      </nav>

      {lightbox && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <span>{lightbox.title}</span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightbox(null)}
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
              ) : lightbox.secondarySrc && lightbox.src ? (
                <div className="lightbox-pair">
                  <figure>
                    <img
                      src={lightbox.src}
                      alt={lightbox.alt}
                      referrerPolicy="no-referrer"
                    />
                    {lightbox.primaryLabel && (
                      <figcaption>{lightbox.primaryLabel}</figcaption>
                    )}
                  </figure>
                  <figure>
                    <img
                      src={lightbox.secondarySrc}
                      alt={lightbox.secondaryAlt ?? lightbox.alt}
                      referrerPolicy="no-referrer"
                    />
                    {lightbox.secondaryLabel && (
                      <figcaption>{lightbox.secondaryLabel}</figcaption>
                    )}
                  </figure>
                </div>
              ) : (
                lightbox.src && (
                  <img
                    src={lightbox.src}
                    alt={lightbox.alt}
                    referrerPolicy="no-referrer"
                  />
                )
              )}
            </div>
            <div className="lightbox-caption">{lightbox.caption}</div>
          </div>
        </div>
      )}

      <Armory1987Modal open={armoryOpen} onClose={() => setArmoryOpen(false)} />
    </main>
  );
}
