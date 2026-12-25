import { useEffect, useRef, useState } from "react";
import {
  Crosshair,
  ExternalLink,
  Film,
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
import { ArmoryCustomizer3D } from "./components/ArmoryCustomizer3D";
import { CampaignWorldMap } from "./components/CampaignWorldMap";
import { FirefightSlidePanel } from "./components/FirefightSlidePanel";
import { ColdWar1987Deck } from "./decks/ColdWar1987Deck";
import { CAMPAIGN_MAPS } from "./data/campaignMapData";
import {
  getArchivalReelEmbedUrl,
  getArchivalReelSourceUrl,
  getEnemyTheaterBriefing,
  type EnemyTheaterId,
} from "./data/knowYourEnemies";
import {
  buildDeckUrl,
  detectDeckFromLocation,
  type DeckId,
} from "./utils/deckRoute";
import { deckScore, type DeckScoreState } from "./utils/deckScore";
import {
  NEWSREEL_CLIPS,
  newsreelAudio,
  type NewsreelClipId,
} from "./utils/newsreelAudio";
import {
  CHARACTER_VOICES,
  characterVoiceEngine,
} from "./utils/characterVoice";
import {
  BRANCH_SFX_PRESETS,
  makeSfxKey,
  theaterSfx,
  type SfxCategory,
  type SfxKey,
  type TheaterBranchId,
} from "./utils/theaterSfx";

type SlideProps = {
  active: boolean;
  onInspect?: (item: LightboxItem) => void;
  onOpenArmory?: () => void;
};

type LightboxItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  primaryLabel?: string;
  secondarySrc?: string;
  secondaryAlt?: string;
  secondaryLabel?: string;
};

const GENERATED_ASSETS = {
  slide1OkinawaBugs: "/src/assets/images/hero_okinawa_bugs_clean_1797257207793.jpg",
  slide1NinthIdJose: "/src/assets/images/hero_ninth_id_jose_1797257212830.jpg",
  slide2DraftPhysical: "/src/assets/images/slide2_bugs_draft_physical_1797235275144.jpg",
  slide2Beachhead: "/assets/aistudio/image_be774414.jpg",
  slide4LandPeleliu: "/src/assets/images/slide4_bugs_peleliu_shadow_fix_1797251988266.jpg",
  slide4LandNinthId: "/src/assets/images/slide4_jose_ninth_id_scaled_1797238301405.jpg",
  slide4PanchitoAir: "/src/assets/images/slide4_panchito_dogfight_1797234416233.jpg",
  slide6Piano: "/src/assets/images/slide6_archival_piano_drop_1797237703289.jpg",
  slide6Anvil: "/src/assets/images/slide6_archival_acme_anvil_1797237734300.jpg",
  slide6Payload: "/src/assets/images/slide6_archival_ap_bomb_1797237704446.jpg",
  shaderRawCel: "/src/assets/images/shader_raw_cel_m1a1_fixed_1797252918899.jpg",
  shaderContactLayer: "/src/assets/images/shader_contact_bugs_m1a1_1797252843732.jpg",
  slide8BugsDossier: "/src/assets/images/slide8_bugs_usmc_dossier_clean_1797253978857.jpg",
  slide8JoseDossier: "/assets/aistudio/image_024c63b7.jpg",
  slide3Elmer1stCav: "/src/assets/images/elmer_1st_cav_portrait_1797944863501.jpg",
  slide3CecilSherman: "/src/assets/images/cecil_sherman_portrait_1797944868420.jpg",
};

function ArchivalImage({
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
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2b2e24] via-[#1c1f18] to-[#11130f] p-4 text-center ${className}`}
      >
        <span className="font-mono text-[10px] tracking-widest text-[#c8583e] uppercase">
          Archival Plate
        </span>
        <strong className="mt-1 text-sm font-bold text-[#e6dcc0]">{fallbackTitle}</strong>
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

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="kicker">
      <span className="kicker-line" />
      {children}
    </div>
  );
}

function SlideNumber({ n, label }: { n: string; label: string }) {
  return (
    <div className="slide-number">
      <b>{n}</b>
      <span>{label}</span>
    </div>
  );
}

function Bullet({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bullet">
      <span className="bullet-mark" />
      <p>
        <strong>{title}</strong> {children}
      </p>
    </div>
  );
}

function PosterImage() {
  return (
    <div className="poster-image">
      <div className="poster-split">
        <div className="poster-panel poster-panel-left">
          <ArchivalImage
            src={GENERATED_ASSETS.slide1OkinawaBugs}
            alt="Battle of Okinawa USMC firing line with Bugs Bunny carrying an M1 rifle"
            className="poster-split-img poster-split-img-okinawa"
            fallbackTitle="Okinawa Marine Ridge · Bugs Bunny"
          />
        </div>
        <div className="poster-panel poster-panel-right">
          <ArchivalImage
            src={GENERATED_ASSETS.slide1NinthIdJose}
            alt="9th Infantry Division Sherman tank column with José Carioca"
            className="poster-split-img poster-split-img-ninth"
            fallbackTitle="9th Infantry Division · José Carioca"
          />
        </div>
      </div>
      <div className="poster-seam" />
      <div className="poster-vignette" />
      <div className="poster-caption">OKINAWA · 9TH INFANTRY ARCHIVE // 1944–1945</div>
    </div>
  );
}

function Slide01(_: SlideProps) {
  return (
    <article className="slide hero-slide">
      <PosterImage />
      <div className="hero-wash" />
      <div className="hero-content">
        <Kicker>A combined-arms WWII anthology</Kicker>
        <h1 className="hero-title">
          INK <i>&amp;</i> IRON
        </h1>
        <div className="hero-subtitle">
          DRAWN TO WAR <span>—</span> 1941–1945
        </div>
        <p className="tagline">
          “Above and Beyond the Call of Duty—
          <br />
          when 2D Toons do what mortal soldiers couldn't.”
        </p>
        <div className="elevator">
          <span>HIGH CONCEPT</span>
          <p>
            A gritty, late-2000s-style combined-arms WWII shooter anthology inspired by Steven
            Spielberg’s unmade <em>Who Framed Roger Rabbit</em> prequel (<em>Toon Platoon</em>) and{" "}
            <em>Call of Duty: World at War</em>—splicing drafted 1940s animation icons into
            authentic campaigns across the Pacific and European Theaters.
          </p>
        </div>
        <div className="hero-specs" aria-label="Standout pitch pillars">
          <div className="hero-spec-cell">
            <span>STANDOUT USP</span>
            <strong>2D Toon × WWII Realism</strong>
            <small>Gritty tactical warfare collides with ink-drawn slapstick physics.</small>
          </div>
          <div className="hero-spec-cell">
            <span>AGE RATING</span>
            <strong>ESRB M · PEGI 18</strong>
            <small>Gritty, realistic graphical violence, blood, gore &amp; dark WWII combat.</small>
          </div>
          <div className="hero-spec-cell">
            <span>TARGET AUDIENCE</span>
            <strong>Millennials &amp; Gen X</strong>
            <small>Retro animation fans &amp; tactical WWII shooter veterans.</small>
          </div>
        </div>
      </div>
      <div className="hero-stamp">
        <span>CAMPAIGN</span>
        <b>CLASSIFIED</b>
        <small>CONCEPT DECK // 2025</small>
      </div>
      <SlideNumber n="01" label="HIGH CONCEPT" />
    </article>
  );
}

function Slide02({ active, onInspect }: SlideProps) {
  const [playingClipId, setPlayingClipId] = useState<NewsreelClipId | null>(null);
  const [audioStatus, setAudioStatus] = useState<string>("");

  useEffect(() => {
    return newsreelAudio.subscribe(({ playingId, statusText }) => {
      setPlayingClipId(playingId);
      setAudioStatus(statusText);
    });
  }, []);

  useEffect(() => {
    if (!active) {
      newsreelAudio.stop();
    }
  }, [active]);

  useEffect(() => {
    return () => newsreelAudio.stop();
  }, []);

  const activeClip = NEWSREEL_CLIPS.find((c) => c.id === playingClipId) ?? null;

  const frames = [
    {
      src: GENERATED_ASSETS.slide2DraftPhysical,
      alt: "1940s black-and-white archival draft physical photograph showing Bugs Bunny standing in line beside shirtless recruits at the induction scale.",
      stamp: "SELECTIVE SERVICE\n1942",
      caption: "DRAFT PHYSICAL // REEL 04",
      title: "Reel 04 · Selective Service Draft Physical (1942)",
      detail:
        "Archival induction-board photograph with Bugs Bunny integrated into the draft physical line beside real recruits—proportionally scaled, silver-gelatin shaded, and grounded on the scale platform.",
    },
    {
      src: GENERATED_ASSETS.slide2Beachhead,
      alt: "1944 U.S. Marine Corps Pacific beachhead archival photograph of two Marines in a shell-pocked foxhole with Bugs Bunny in a camouflaged helmet eating a carrot between them.",
      stamp: "PACIFIC BEACHHEAD\n1944",
      caption: "THE DRAFTEE BETWEEN FRAMES",
      title: "Combat Reel · Pacific Beachhead (1944)",
      detail:
        "Archival Pacific beachhead photograph splicing Bugs Bunny into a frontline USMC foxhole alongside real Marines under shattered trees.",
    },
  ];

  return (
    <article className="slide paper-slide">
      <div className="paper-grid" />
      <header className="slide-head">
        <Kicker>The hook</Kicker>
        <h2>
          NOT JUST WALLPAPER.
          <br />
          <em>A LIVING ERA.</em>
        </h2>
        <p>Why 1940s Toons Belong on the Front Lines</p>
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
              <ArchivalImage
                src={frame.src}
                alt={frame.alt}
                className="film-frame-img"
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
          <div className="film-label">THE CAMERA DOESN’T BLINK.</div>
        </div>
        <div className="hook-copy">
          <Bullet title="Stand-Ins for Their Creators:">
            In 1941, the U.S. Army stationed anti-aircraft batteries on the Walt Disney Studios lot
            while hundreds of Disney and Warner Bros. animators were drafted. Our Toons walk the
            exact combat boots their creators wore.
          </Bullet>
          <Bullet title="Blink-and-You’ll-Miss-It Archival Integration:">
            Like <em>World at War’s</em> haunting newsreel briefings, flat-shaded 2D Toons are
            seamlessly spliced into real 1940s combat footage—grounding them in history before the
            first shot is fired.
          </Bullet>
          <Bullet title="Zero Modern Revisionism:">
            No “Avengers of WWII” superhero bios or time-traveling red-dot sights. Every unit,
            weapon, and vehicle respects real 1941–1945 military history.
          </Bullet>
          <div className="newsreel-audio-bar">
            <div className="newsreel-audio-head">
              <b>1940S NEWSREEL VOICEOVER ARCHIVE</b>
              <span>{audioStatus || "OPTICAL SOUNDTRACK · READY"}</span>
            </div>
            <div className="newsreel-audio-buttons" role="group" aria-label="1940s newsreel voiceover toggles">
              {NEWSREEL_CLIPS.map((clip) => {
                const isPlaying = playingClipId === clip.id;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    aria-pressed={isPlaying}
                    className={`newsreel-btn ${isPlaying ? "is-playing" : ""}`}
                    onClick={() => {
                      theaterSfx.stopAll();
                      newsreelAudio.toggle(clip);
                    }}
                  >
                    {isPlaying ? (
                      <Square className="w-3 h-3 shrink-0" />
                    ) : (
                      <Volume2 className="w-3 h-3 shrink-0" />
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
      <SlideNumber n="02" label="THE HOOK" />
    </article>
  );
}

const SFX_CATEGORIES: Array<{
  category: SfxCategory;
  label: string;
  Icon: typeof Crosshair;
}> = [
  { category: "gunfire", label: "GUNFIRE", Icon: Crosshair },
  { category: "engine", label: "ENGINE", Icon: Gauge },
  { category: "artillery", label: "ARTILLERY", Icon: Flame },
  { category: "comms", label: "COMMS", Icon: Radio },
];

function RosterCard({
  branchId,
  name,
  unit,
  copy,
  accent,
  portrait,
  portraitAlt,
  insignia,
  insigniaAlt,
  activeSfx,
  activeVoiceId,
  onToggleSfx,
  onPlayVoice,
  onInspect,
}: {
  branchId: TheaterBranchId;
  name: string;
  unit: string;
  copy: string;
  accent: string;
  portrait: string;
  portraitAlt: string;
  insignia: string;
  insigniaAlt: string;
  activeSfx: Set<SfxKey>;
  activeVoiceId: string | null;
  onToggleSfx: (branchId: TheaterBranchId, category: SfxCategory) => void;
  onPlayVoice: (branchId: string) => void;
  onInspect?: (item: LightboxItem) => void;
}) {
  const presets = BRANCH_SFX_PRESETS[branchId];
  const voicePreset = CHARACTER_VOICES[branchId];
  const isVoicePlaying = activeVoiceId === branchId;

  return (
    <div
      className="roster-card"
      style={{ "--accent": accent, borderTop: `2px solid ${accent}` } as React.CSSProperties}
    >
      <div className="rank-tab">
        <img src={insignia} alt={insigniaAlt} className="rank-insignia" loading="lazy" />
        <span>{unit}</span>
      </div>
      <button
        type="button"
        className="roster-photo"
        onClick={() =>
          onInspect?.({
            src: portrait,
            alt: portraitAlt,
            title: `${unit} · ${name}`,
            caption: `${name} (${unit}) — ${copy}`,
          })
        }
        aria-label={`Inspect archival portrait of ${name}`}
      >
        <img src={portrait} alt={portraitAlt} loading="lazy" />
      </button>
      <div className="roster-info">
        <div className="roster-info-top">
          <h4>{name}</h4>
          <button
            type="button"
            aria-pressed={isVoicePlaying}
            className={`roster-voice-btn ${isVoicePlaying ? "is-playing" : ""}`}
            onClick={() => onPlayVoice(branchId)}
            title={`Play 1940s character voiceover (${voicePreset?.actor ?? "1940s Cast"})`}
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
        <p>{copy}</p>
        <div
          className="roster-sfx-row"
          role="group"
          aria-label={`${unit} WWII combat sound effects`}
        >
          {SFX_CATEGORIES.map(({ category, label, Icon }) => {
            const key = makeSfxKey(branchId, category);
            const isPlaying = activeSfx.has(key);
            const hw = presets[category].hardwareLabel;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isPlaying}
                title={`${hw} (${isPlaying ? "Click to stop" : "Click to toggle"})`}
                className={`roster-sfx-btn ${isPlaying ? "is-playing" : ""}`}
                onClick={() => onToggleSfx(branchId, category)}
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
      </div>
    </div>
  );
}

function Slide03({ active, onInspect }: SlideProps) {
  const base = import.meta.env.BASE_URL || "/";
  const [activeSfx, setActiveSfx] = useState<Set<SfxKey>>(new Set());
  const [activeLabels, setActiveLabels] = useState<string[]>([]);
  const [activeVoiceId, setActiveVoiceId] = useState<string | null>(null);

  useEffect(() => {
    return theaterSfx.subscribe((keys, labels) => {
      setActiveSfx(keys);
      setActiveLabels(labels);
    });
  }, []);

  useEffect(() => {
    return characterVoiceEngine.subscribe((voiceId) => {
      setActiveVoiceId(voiceId);
    });
  }, []);

  useEffect(() => {
    if (!active) {
      theaterSfx.stopAll();
      characterVoiceEngine.stop();
    }
  }, [active]);

  useEffect(() => {
    return () => {
      theaterSfx.stopAll();
      characterVoiceEngine.stop();
    };
  }, []);

  const handleToggleSfx = (branchId: TheaterBranchId, category: SfxCategory) => {
    newsreelAudio.stop();
    characterVoiceEngine.stop();
    theaterSfx.toggle(branchId, category);
  };

  const handlePlayVoice = (branchId: string) => {
    newsreelAudio.stop();
    theaterSfx.stopAll();
    const preset = CHARACTER_VOICES[branchId];
    if (preset) {
      characterVoiceEngine.play(preset);
    }
  };

  const handleToggleTheaterComms = (theater: "pacific" | "europe") => {
    newsreelAudio.stop();
    characterVoiceEngine.stop();
    theaterSfx.toggleTheaterComms(theater);
  };

  const pacCommsActive =
    activeSfx.has("1st_mar:comms") ||
    activeSfx.has("usn:comms") ||
    activeSfx.has("1st_cav:comms") ||
    activeSfx.has("cav_sherman:comms");
  const etoCommsActive =
    activeSfx.has("9th_inf:comms") || activeSfx.has("2nd_armd:comms");
  const activeVoicePreset = activeVoiceId ? CHARACTER_VOICES[activeVoiceId] : undefined;

  return (
    <article className="slide theater-slide">
      <header className="center-head">
        <Kicker>The two-theater duology</Kicker>
        <h2>
          TWO FRONTS. <em>TWO DISTINCT TONES.</em>
        </h2>
        <div className="theater-sfx-bar" aria-live="polite">
          <button
            type="button"
            aria-pressed={pacCommsActive}
            className={`theater-comms-btn ${pacCommsActive ? "is-playing" : ""}`}
            onClick={() => handleToggleTheaterComms("pacific")}
            title="Toggle 1945 Pacific archival radio chatter & USMC beachhead combat shouts"
          >
            <Radio className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>PACIFIC RADIO &amp; SHOUTS</span>
          </button>
          {activeVoicePreset ? (
            <>
              <span className="theater-sfx-status is-active">
                <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                <b>{activeVoicePreset.name.toUpperCase()}</b>
                <small>
                  {activeVoicePreset.actor} · “{activeVoicePreset.quote}”
                </small>
              </span>
              <button
                type="button"
                className="theater-sfx-stop"
                onClick={() => characterVoiceEngine.stop()}
              >
                <VolumeX className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>SILENCE</span>
              </button>
            </>
          ) : activeSfx.size > 0 ? (
            <>
              <span className="theater-sfx-status is-active">
                <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                <b>{activeSfx.size} ACTIVE</b>
                <small>{activeLabels.join(" · ")}</small>
              </span>
              <button
                type="button"
                className="theater-sfx-stop"
                onClick={() => theaterSfx.stopAll()}
              >
                <VolumeX className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>SILENCE ALL</span>
              </button>
            </>
          ) : (
            <span className="theater-sfx-status">
              <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>ARCHIVAL FIELD AUDIO · GUNFIRE, ENGINES, ARTILLERY &amp; COMMS</span>
            </span>
          )}
          <button
            type="button"
            aria-pressed={etoCommsActive}
            className={`theater-comms-btn is-europe ${etoCommsActive ? "is-playing" : ""}`}
            onClick={() => handleToggleTheaterComms("europe")}
            title="Toggle 1944 Normandy archival combat shouts & field artillery commands"
          >
            <Radio className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>ETO RADIO &amp; SHOUTS</span>
          </button>
        </div>
      </header>
      <div className="theater-columns">
        <section className="theater pacific">
          <div className="map-lines" />
          <div className="theater-title">
            <span>01 // SURVIVAL-HORROR ATTRITION</span>
            <h3>
              INK &amp; IRON:
              <br />
              <b>PACIFIC</b>
            </h3>
          </div>
          <p className="tone">
            <b>TONE</b> <em>World at War’s</em> claustrophobic dread—115°F coral caves, monsoon mud,
            Banzai ambushes, and Kamikaze waves.
          </p>
          <div className="roster is-five-cards">
            <RosterCard
              branchId="usn"
              accent="#c95436"
              unit="USN"
              name="Seaman Donald Duck"
              copy="Everyman vulnerability from Pearl Harbor to Okinawa."
              portrait={`${base}assets/slide3/donald_usn_portrait.jpg`}
              portraitAlt="Archival portrait of Seaman Donald Duck in WWII U.S. Navy sailor uniform"
              insignia={`${base}assets/slide5/patch_pac_fleet.svg`}
              insigniaAlt="U.S. Pacific Fleet WWII insignia"
              activeSfx={activeSfx}
              activeVoiceId={activeVoiceId}
              onToggleSfx={handleToggleSfx}
              onPlayVoice={handlePlayVoice}
              onInspect={onInspect}
            />
            <RosterCard
              branchId="cv6"
              accent="#c95436"
              unit="CV-6"
              name="Capt. Panchito Pistoles"
              copy="Aerial ace across Midway, Leyte Gulf, and Ten-Go."
              portrait={`${base}assets/slide3/panchito_cv6_portrait.jpg`}
              portraitAlt="Archival portrait of Capt. Panchito Pistoles in an F6F Hellcat cockpit aboard USS Enterprise CV-6"
              insignia={`${base}assets/slide5/patch_navy_wings.png`}
              insigniaAlt="U.S. Naval Aviator wings insignia"
              activeSfx={activeSfx}
              activeVoiceId={activeVoiceId}
              onToggleSfx={handleToggleSfx}
              onPlayVoice={handlePlayVoice}
              onInspect={onInspect}
            />
            <RosterCard
              branchId="1st_mar"
              accent="#c95436"
              unit="1ST MAR"
              name="MSgt. Bugs Bunny"
              copy="Indestructible point man from Peleliu to Shuri Castle."
              portrait={`${base}assets/slide3/bugs_usmc_portrait.jpg`}
              portraitAlt="Archival combat portrait of MSgt. Bugs Bunny in P42 frogskin helmet at Peleliu"
              insignia={`${base}assets/slide5/patch_1st_marines.svg`}
              insigniaAlt="1st Marine Division Guadalcanal diamond insignia"
              activeSfx={activeSfx}
              activeVoiceId={activeVoiceId}
              onToggleSfx={handleToggleSfx}
              onPlayVoice={handlePlayVoice}
              onInspect={onInspect}
            />
            <RosterCard
              branchId="1st_cav"
              accent="#c95436"
              unit="1ST CAV"
              name="Pvt. Elmer Fudd"
              copy="6th Army infantry fighting onto Luzon to liberate Manila."
              portrait={GENERATED_ASSETS.slide3Elmer1stCav}
              portraitAlt="Archival 1945 Pacific field portrait of Pvt. Elmer Fudd in U.S. Army 1st Cavalry Division helmet and fatigues on Luzon"
              insignia={`${base}assets/slide5/patch_1st_cavalry.svg`}
              insigniaAlt="1st Cavalry Division WWII First Team insignia"
              activeSfx={activeSfx}
              activeVoiceId={activeVoiceId}
              onToggleSfx={handleToggleSfx}
              onPlayVoice={handlePlayVoice}
              onInspect={onInspect}
            />
            <RosterCard
              branchId="cav_sherman"
              accent="#c95436"
              unit="M4 TANK"
              name="Cpl. Cecil Turtle"
              copy="Armored cav M4 Sherman tanker—unhurried & fighting in shorts."
              portrait={GENERATED_ASSETS.slide3CecilSherman}
              portraitAlt="Archival 1945 Luzon field portrait of Cpl. Cecil Turtle lounging in his shorts atop an M4 Sherman tank in 1st Cavalry Division service"
              insignia={`${base}assets/slide5/patch_1st_cavalry.svg`}
              insigniaAlt="1st Cavalry Division WWII First Team insignia"
              activeSfx={activeSfx}
              activeVoiceId={activeVoiceId}
              onToggleSfx={handleToggleSfx}
              onPlayVoice={handlePlayVoice}
              onInspect={onInspect}
            />
          </div>
        </section>
        <section className="theater europe">
          <div className="map-lines" />
          <div className="theater-title">
            <span>02 // BROTHERHOOD UNDER FIRE</span>
            <h3>
              INK &amp; IRON:
              <br />
              <b>EUROPE</b>
            </h3>
          </div>
          <p className="tone">
            <b>TONE</b> <em>Big Red One’s</em> squad camaraderie from North Africa to the Rhine.
          </p>
          <div className="roster">
            <RosterCard
              branchId="9th_inf"
              accent="#c69d58"
              unit="9TH INF"
              name="Zé, Mickey, Mortimer & Daffy"
              copy="Zé serves as an early Brazilian liaison before the FEB; the squad fights from Casablanca to Remagen."
              portrait={`${base}assets/slide3/jose_ninth_id_portrait.jpg`}
              portraitAlt="Archival portrait of Pvt. José Carioca in 9th Infantry Division field uniform in Normandy"
              insignia={`${base}assets/slide5/patch_9th_id.svg`}
              insigniaAlt="9th Infantry Division WWII octofoil insignia"
              activeSfx={activeSfx}
              activeVoiceId={activeVoiceId}
              onToggleSfx={handleToggleSfx}
              onPlayVoice={handlePlayVoice}
              onInspect={onInspect}
            />
            <RosterCard
              branchId="2nd_armd"
              accent="#c69d58"
              unit="2ND ARMD"
              name="Sgt. Goofy"
              copy="High-speed tank warfare under Patton."
              portrait={`${base}assets/slide3/goofy_armored_portrait.jpg`}
              portraitAlt="1943 archival wartime frame of Goofy serving in WWII victory vehicle operations"
              insignia={`${base}assets/slide5/patch_2nd_armored.svg`}
              insigniaAlt="2nd Armored Division Hell on Wheels insignia"
              activeSfx={activeSfx}
              activeVoiceId={activeVoiceId}
              onToggleSfx={handleToggleSfx}
              onPlayVoice={handlePlayVoice}
              onInspect={onInspect}
            />
            <RosterCard
              branchId="8th_af"
              accent="#c69d58"
              unit="8TH AF"
              name="Capt. Porky Pig"
              copy="Fighter-bomber and escort sweeps into Germany."
              portrait={`${base}assets/slide3/porky_8th_af_portrait.jpg`}
              portraitAlt="Archival portrait of Capt. Porky Pig beside a P-47 Thunderbolt in the Eighth Air Force"
              insignia={`${base}assets/slide5/patch_8th_af.png`}
              insigniaAlt="U.S. Eighth Air Force WWII shoulder patch"
              activeSfx={activeSfx}
              activeVoiceId={activeVoiceId}
              onToggleSfx={handleToggleSfx}
              onPlayVoice={handlePlayVoice}
              onInspect={onInspect}
            />
          </div>
        </section>
      </div>
      <SlideNumber n="03" label="TWO THEATERS" />
    </article>
  );
}

function ModePanel({
  id,
  title,
  cast,
  copy,
  icon,
  scene,
  source,
  onInspect,
}: {
  id: string;
  title: string;
  cast: string;
  copy: React.ReactNode;
  icon: string;
  scene: "land" | "sea-armor" | "air";
  source: string;
  onInspect?: (item: LightboxItem) => void;
}) {
  const getSceneMeta = (): LightboxItem => {
    if (scene === "land") {
      return {
        src: GENERATED_ASSETS.slide4LandPeleliu,
        alt: "1944 Battle of Peleliu archival photograph with Bugs Bunny in USMC frogskin helmet crouching beside Marines behind coral cover.",
        primaryLabel: "PACIFIC · BUGS BUNNY (PELELIU, 1944)",
        secondarySrc: GENERATED_ASSETS.slide4LandNinthId,
        secondaryAlt:
          "WWII 9th Infantry Division archival photograph beneath the Chimay-Trelon-Bailièvre signpost with José Carioca in 9th ID combat gear scaled to cartoon height conversing with a local boy.",
        secondaryLabel: "EUROPE · JOSÉ CARIOCA (9TH INFANTRY DIV.)",
        title: `${id} · ${title} (${cast})`,
        caption:
          "Dual-Front Infantry Composites: Bugs Bunny crouching with 1st Marines behind Peleliu coral ridges (left) paired with José Carioca in 9th Infantry Division gear scaled to Three Caballeros proportions chatting with a local boy beneath the Chimay–Trelon–Bailièvre signpost (right).",
      };
    }
    if (scene === "air") {
      return {
        src: GENERATED_ASSETS.slide4PanchitoAir,
        alt: "Action-packed WWII Pacific dogfight view into an F6F Hellcat cockpit with Panchito Pistoles gripping the stick amidst flak bursts and tracer fire.",
        title: `${id} · ${title} (${cast})`,
        caption:
          "Pacific Air Combat — Capt. Panchito Pistoles (VF-1 / CV-6): Dramatic gun-camera composite with canopy glass reflections, directional sunlight across his feathers, and cockpit shadow falloff.",
      };
    }
    return {
      src: "/assets/archive/naval-gunfire.jpg",
      alt: "USS New Mexico shelling Guam, July 1944.",
      primaryLabel: "PACIFIC · USS NEW MEXICO (GUAM, 1944)",
      secondarySrc: "/assets/archive/sherman-hedgerow.jpg",
      secondaryAlt: "M4 Sherman tank pushing through a Normandy hedgerow.",
      secondaryLabel: "EUROPE · M4 SHERMAN (NORMANDY, 1944)",
      title: `${id} · ${title} (${cast})`,
      caption:
        "Sea & Armor Combined Arms: Fletcher-class destroyer 5-inch naval barrage paired with M4 Sherman hedgerow breakthrough.",
    };
  };

  const meta = getSceneMeta();

  return (
    <section className="mode-panel">
      <button
        type="button"
        className={`hud-image scene-${scene}`}
        onClick={() => onInspect?.(meta)}
        aria-label={`Inspect ${title} combat illustration`}
      >
        {scene === "land" ? (
          <div className="hud-photo-split hud-photo-split-land">
            <ArchivalImage
              src={GENERATED_ASSETS.slide4LandPeleliu}
              alt="1944 Battle of Peleliu archival photograph with Bugs Bunny behind coral cover alongside USMC Marines"
              className="split-img-peleliu"
              fallbackTitle="Bugs · Peleliu"
            />
            <ArchivalImage
              src={GENERATED_ASSETS.slide4LandNinthId}
              alt="9th Infantry Division archival photograph with José Carioca conversing with a local boy beneath the Chimay-Trelon-Bailièvre signpost"
              className="split-img-ninth"
              fallbackTitle="José · 9th ID"
            />
            <div className="split-divider">
              <span>PELELIU // 9TH ID</span>
            </div>
          </div>
        ) : scene === "sea-armor" ? (
          <div className="hud-photo-split">
            <ArchivalImage
              src="/assets/archive/naval-gunfire.jpg"
              alt="USS New Mexico shelling Guam, July 1944"
              fallbackTitle="Naval Gunfire"
            />
            <ArchivalImage
              src="/assets/archive/sherman-hedgerow.jpg"
              alt="M4 Sherman pushing through a Normandy hedgerow"
              fallbackTitle="Sherman Armor"
            />
            <div className="split-divider">
              <span>SEA // ARMOR</span>
            </div>
          </div>
        ) : (
          <ArchivalImage
            src={meta.src}
            alt={meta.alt}
            className="hud-photo hud-photo-air"
            fallbackTitle={title}
          />
        )}
        <div className="hud-scrim" />
        <span className="hud-corner tl" />
        <span className="hud-corner tr" />
        <span className="hud-corner bl" />
        <span className="hud-corner br" />
        <div className="hud-icon">{icon}</div>
        {scene !== "air" && (
          <div className="hud-crosshair">
            <i />
            <i />
          </div>
        )}
        <div className="hud-ammo">
          {id === "01" ? "087 / 240" : id === "02" ? "AP 06 · HE 14" : "20MM · 320"}
        </div>
        <div className="hud-name">{cast}</div>
        <div className="archive-id">{source}</div>
      </button>
      <div className="mode-copy">
        <div className="mode-id">{id}</div>
        <div>
          <h3>{title}</h3>
          <p>{copy}</p>
        </div>
      </div>
    </section>
  );
}

function Slide04({ onInspect }: SlideProps) {
  return (
    <article className="slide mode-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker>Symmetrical sea–air–land gameplay</Kicker>
          <h2>
            BREAKING THE
            <br />
            <em>INFANTRY GRIND</em>
          </h2>
        </div>
        <p>
          Rotating perspectives eliminate shooter fatigue. Every theater is a machine; every mission
          lets the player operate a different part.
        </p>
      </header>
      <div className="gameplay-loop-banner" aria-label="Core gameplay loop summary">
        <div className="gameplay-loop-lead">
          <span>CORE GAMEPLAY LOOP · WWII (1941–1945)</span>
          <p>
            Built on <strong>Call of Duty</strong>-style <strong>run-and-gun</strong> infantry
            combat—punctuated by occasional <strong>vehicle levels</strong> that reset pacing and
            reveal the same theater from land, sea, and sky, with <em>Toon physics</em> woven in.
          </p>
        </div>
        <div className="gameplay-loop-right">
          <div className="gameplay-loop-pillars">
            <div className="gameplay-loop-pillar">
              <b>01 · RUN &amp; GUN CORE</b>
              <small>Fast cover gunplay on foot with Bugs, Zé, Elmer &amp; squad banter.</small>
            </div>
            <div className="gameplay-loop-pillar">
              <b>02 · VEHICLE SET-PIECES</b>
              <small>Shermans, Fletcher destroyers &amp; Hellcat/P-47 sorties break fatigue.</small>
            </div>
            <div className="gameplay-loop-pillar">
              <b>03 · ONE THEATER · TOON TWIST</b>
              <small>Each perspective aids the same front—with slapstick Toon logic.</small>
            </div>
          </div>
          <div className="gameplay-loop-cadence" aria-label="Mission pacing rhythm">
            <div className="cadence-labels">
              <span>INFANTRY RUN &amp; GUN (~70%)</span>
              <span>VEHICLE SET-PIECES (~30%)</span>
            </div>
            <div className="cadence-track" aria-hidden="true">
              <i className="is-foot" style={{ flex: 3 }} />
              <i className="is-vehicle" style={{ flex: 1.4 }} />
              <i className="is-foot" style={{ flex: 2.6 }} />
              <i className="is-vehicle" style={{ flex: 1.2 }} />
              <i className="is-foot" style={{ flex: 2.2 }} />
              <i className="is-vehicle" style={{ flex: 1.1 }} />
            </div>
          </div>
        </div>
      </div>
      <div className="mode-grid">
        <ModePanel
          id="01"
          icon="◢"
          scene="land"
          source="USMC PELELIU / 9TH ID"
          title="LAND"
          cast="BUGS // ZÉ"
          onInspect={onInspect}
          copy={
            <>
              Tactical infantry &amp; squad banter. Clear coral spider-holes with a Browning .30-cal
              and hand-primed 60mm mortars—or sweep mines and breach bunkers with the 9th.
            </>
          }
        />
        <ModePanel
          id="02"
          icon="▰"
          scene="sea-armor"
          source="USN PACIFIC / ETO ARMOR"
          title="SEA & ARMOR"
          cast="DONALD // GOOFY"
          onInspect={onInspect}
          copy={
            <>
              Crew-as-vehicle combat. Command a Fletcher-class destroyer across 5-inch guns, 40mm AA,
              depth charges and damage control—or drive a Sherman “Thunder Run.”
            </>
          }
        />
        <ModePanel
          id="03"
          icon="⌁"
          scene="air"
          source="VF-1 HELLCATS / MAY 1944"
          title="AIR"
          cast="PANCHITO // PORKY"
          onInspect={onInspect}
          copy={
            <>
              Dogfights &amp; close air support. Dive-bomb battleships or strafe Tiger tanks—directly
              clearing the path for the ground squad fighting below.
            </>
          }
        />
      </div>
      <SlideNumber n="04" label="GAMEPLAY" />
    </article>
  );
}

function Slide05({ onInspect }: SlideProps) {
  type TheaterKey = "pacific" | "europe";
  type Milestone = {
    year: string;
    label: string;
    brief: string;
    colStart: number;
    colSpan: number;
    photo: string;
    photoCaption: string;
    epilogue?: boolean;
  };
  type ProgressionRow = {
    theater: TheaterKey;
    unit: string;
    cast: string;
    insignia: string;
    insigniaAlt: string;
    trackStart: number;
    trackEnd: number;
    milestones: Milestone[];
  };

  const base = import.meta.env.BASE_URL || "/";
  const [viewMode, setViewMode] = useState<"map" | "timeline">("map");
  const [activeTheater, setActiveTheater] = useState<TheaterKey>("pacific");
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const progressions: ProgressionRow[] = [
    {
      theater: "pacific",
      unit: "U.S. NAVY · DESTROYER FLEET",
      cast: "DONALD DUCK",
      insignia: `${base}assets/slide5/patch_pac_fleet.svg`,
      insigniaAlt: "U.S. Pacific Fleet WWII command seal",
      trackStart: 2,
      trackEnd: 10,
      milestones: [
        {
          year: "DEC 1941–MAY 42",
          label: "Pearl Harbor DD · Coral Sea",
          colStart: 2,
          colSpan: 2,
          photo: `${base}assets/slide5/op_pearl_harbor.jpg`,
          photoCaption: "Pearl Harbor torpedo run over Battleship Row & harbor destroyers (7 Dec 1941)",
          brief:
            "Opens Dec 7, 1941 aboard a Pearl Harbor patrol destroyer before screening carriers at Coral Sea; players helm the ship while Donald's iconic barks erupt over the 1MC intercom.",
        },
        {
          year: "AUG 1942–43",
          label: "Fletcher-Class · Guadalcanal",
          colStart: 4,
          colSpan: 3,
          photo: `${base}assets/slide5/op_guadalcanal.jpg`,
          photoCaption: "Night surface action during the Naval Battle of Guadalcanal (Nov 1942)",
          brief:
            "Transfers to a newly commissioned Fletcher-class destroyer for Ironbottom Sound night runs, shore bombardment, and carrier AA screens with Donald cursing across deck speakers.",
        },
        {
          year: "OCT 1944",
          label: "Leyte Gulf · Samar Run",
          colStart: 7,
          colSpan: 2,
          photo: `${base}assets/slide5/op_leyte_samar.jpg`,
          photoCaption: "Destroyers laying smoke to shield CVE Gambier Bay off Samar (25 Oct 1944)",
          brief:
            "Player maneuvers through smoke screens and torpedo spreads off Samar while Donald barks firing bearings and damage-control alerts over shipboard comms.",
        },
        {
          year: "APR–JUN 1945",
          label: "Okinawa · Radar Picket",
          colStart: 9,
          colSpan: 2,
          photo: `${base}assets/slide5/op_okinawa.jpg`,
          photoCaption: "Okinawa amphibious & radar picket operations under air attack (Spring 1945)",
          brief:
            "Sustained kamikaze AA defense on isolated Okinawa picket stations—ship-steering combat backed by Donald's frantic intercom chatter through war's end.",
        },
      ],
    },
    {
      theater: "pacific",
      unit: "NAVAL AVIATION · USS ENTERPRISE CV-6",
      cast: "PANCHITO",
      insignia: `${base}assets/slide5/patch_navy_wings.png`,
      insigniaAlt: "U.S. Naval Aviator Wings of Gold WWII insignia",
      trackStart: 3,
      trackEnd: 10,
      milestones: [
        {
          year: "1942",
          label: "F4F-4 Wildcat · Midway & Solomons",
          colStart: 3,
          colSpan: 2,
          photo: `${base}assets/slide5/op_enterprise_cv6.jpg`,
          photoCaption: "USS Enterprise (CV-6), backbone of Pacific carrier fighter & strike wings",
          brief:
            "Flies carrier Combat Air Patrol, strike escort, and low-level strafing Close Air Support off USS Enterprise (CV-6) from Midway through Guadalcanal.",
        },
        {
          year: "1943–44",
          label: "F6F-3/5 Hellcat · Marianas & Leyte",
          colStart: 5,
          colSpan: 4,
          photo: `${base}assets/slide5/op_leyte_samar.jpg`,
          photoCaption: "Fast carrier task force sweeps during Philippine Sea & Leyte Gulf (1944)",
          brief:
            "Upgrades to the F6F Hellcat for fighter sweeps, bomber escorts, and amphibious CAS runs over the Marianas, Philippine Sea, and Leyte Gulf.",
        },
        {
          year: "1945",
          label: "F4U-1D Corsair · Okinawa CAS",
          colStart: 9,
          colSpan: 2,
          photo: `${base}assets/slide5/op_okinawa.jpg`,
          photoCaption: "Marine & Navy tactical Close Air Support over Okinawa battle lines (1945)",
          brief:
            "Launches gull-winged Corsairs from Enterprise decks to deliver HVAR rocket and bomb Close Air Support over Okinawa ridges and fleet CAP intercepts.",
        },
      ],
    },
    {
      theater: "pacific",
      unit: "1ST MARINE DIVISION",
      cast: "BUGS BUNNY",
      insignia: `${base}assets/slide5/patch_1st_marines.svg`,
      insigniaAlt: "1st Marine Division WWII Guadalcanal diamond insignia",
      trackStart: 5,
      trackEnd: 10,
      milestones: [
        {
          year: "APR 1943",
          label: "Enlists · FMF-PAC Staging",
          colStart: 5,
          colSpan: 2,
          photo: `${base}assets/slide5/op_guadalcanal.jpg`,
          photoCaption: "1st Marine Division Pacific Fleet combat staging & Solomons campaign (1943)",
          brief:
            "Bugs Bunny's April 1943 wartime induction and Fleet Marine Force Pacific staging in Australia following the Guadalcanal campaign.",
        },
        {
          year: "SEP 1944",
          label: "Peleliu · White Beach",
          colStart: 7,
          colSpan: 2,
          photo: `${base}assets/slide5/op_peleliu.jpg`,
          photoCaption: "First wave of LVTs moving toward Peleliu invasion beaches (15 Sep 1944)",
          brief:
            "Coral-ridge infantry assault alongside 1st Marine Division rifle squads across White Beach and Bloody Nose Ridge under naval gunfire and carrier air support.",
        },
        {
          year: "APR–JUN 1945",
          label: "Okinawa · Shuri Castle",
          colStart: 9,
          colSpan: 2,
          photo: `${base}assets/slide5/op_okinawa.jpg`,
          photoCaption: "1st Marine Division advancing across Okinawa toward Shuri Castle (1945)",
          brief:
            "Final Pacific infantry offensive breaching Wana Ridge and Shuri Castle fortifications in lockstep with Panchito's Corsair CAS and Donald's destroyer fire.",
        },
      ],
    },
    {
      theater: "pacific",
      unit: "1ST CAVALRY DIVISION · 6TH ARMY",
      cast: "ELMER FUDD · CECIL TURTLE",
      insignia: `${base}assets/slide5/patch_1st_cavalry.svg`,
      insigniaAlt: "1st Cavalry Division WWII First Team insignia",
      trackStart: 6,
      trackEnd: 10,
      milestones: [
        {
          year: "1944",
          label: "Admiralties & Leyte Valley",
          colStart: 6,
          colSpan: 2,
          photo: `${base}assets/slide5/op_leyte_samar.jpg`,
          photoCaption: "1st Cavalry & Sixth Army amphibious buildup across the Southwest Pacific (1944)",
          brief:
            "Dismounted 1st Cavalry riflemen under Elmer Fudd clear Admiralties airfields and Leyte coastal trails while Cecil Turtle inspects the troop's Sherman hatches.",
        },
        {
          year: "JAN–MAR 1945",
          label: "Luzon · Drive to Manila",
          colStart: 8,
          colSpan: 2,
          photo: `${base}assets/slide5/op_manila_luzon.jpg`,
          photoCaption: "Battle of Manila across the Pasig River as Sixth Army & 1st Cavalry drive in (Feb 1945)",
          brief:
            "Sixth Army lands at Lingayen Gulf before 1st Cavalry's 'Flying Column' races south to liberate Manila—Elmer sweeps sniper blocks beside Cecil's M4 Sherman crewed in khaki shorts.",
        },
        {
          year: "SPRING 1945",
          label: "Intramuros & Shimbu Line",
          colStart: 10,
          colSpan: 1,
          photo: `${base}assets/slide5/op_manila_walled.jpg`,
          photoCaption: "U.S. infantrymen sweeping Intramuros ruins during Manila liberation (Feb 1945)",
          brief:
            "House-to-house clearing of Intramuros and ridge pushes east against the Shimbu Group, pairing hushed point patrols with direct 75mm Sherman bunker fire.",
        },
      ],
    },
    {
      theater: "europe",
      unit: "9TH INFANTRY DIVISION",
      cast: "ZÉ · MICKEY · MORTIMER · DAFFY",
      insignia: `${base}assets/slide5/patch_9th_id.svg`,
      insigniaAlt: "9th Infantry Division WWII Old Reliables octofoil insignia",
      trackStart: 4,
      trackEnd: 10,
      milestones: [
        {
          year: "NOV 1942–43",
          label: "Casablanca · Kasserine & Sicily",
          colStart: 4,
          colSpan: 3,
          photo: `${base}assets/slide5/op_torch_safi.png`,
          photoCaption: "Western Task Force amphibious unloading at Safi–Casablanca, Morocco (Nov 1942)",
          brief:
            "Opens with Zé's liaison landing near Casablanca (Operation Torch, Nov 1942), fighting across Tunisia's Kasserine sector and into Sicily (1943).",
        },
        {
          year: "1944",
          label: "Utah Beach · Hürtgen Forest",
          colStart: 7,
          colSpan: 2,
          photo: `${base}assets/slide5/op_hurtgen.jpg`,
          photoCaption: "U.S. infantry advancing into shattered timber of the Hürtgen Forest (Nov 1944)",
          brief:
            "Normandy D-Day follow-on assault across Utah Beach, Cherbourg port capture, and bitter autumn–winter attrition along the Hürtgen Forest Siegfried Line.",
        },
        {
          year: "APR 1945",
          label: "Nordhausen · Harz Mtns",
          colStart: 9,
          colSpan: 1,
          photo: `${base}assets/slide5/op_nordhausen.jpg`,
          photoCaption: "Underground Mittelwerk V-weapon tunnels uncovered near Nordhausen (Apr 1945)",
          brief:
            "Ultimate combat climax: breaking Harz Mountain resistance and entering Nordhausen alongside First Army troops to liberate the Mittelbau-Dora camp complex.",
        },
        {
          year: "1945 EPILOGUE",
          label: "Mulde Link-Up · Home",
          colStart: 10,
          colSpan: 1,
          photo: `${base}assets/slide5/op_mulde_linkup.jpg`,
          photoCaption: "American and Soviet soldiers meeting along the Mulde–Elbe sector (Apr 1945)",
          brief:
            "Advancing to the Mulde River demarcation line to make historic contact with Soviet forces near Dessau, closing with the squad mustering out home to civilian life and postwar careers.",
          epilogue: true,
        },
      ],
    },
    {
      theater: "europe",
      unit: "2ND ARMORED DIVISION",
      cast: "GOOFY · HELL ON WHEELS",
      insignia: `${base}assets/slide5/patch_2nd_armored.svg`,
      insigniaAlt: "2nd Armored Division WWII Hell on Wheels armored triangle insignia",
      trackStart: 4,
      trackEnd: 10,
      milestones: [
        {
          year: "NOV 1942",
          label: "M3A1 / M4 · Safi & Casablanca",
          colStart: 4,
          colSpan: 1,
          photo: `${base}assets/slide5/op_torch_safi.png`,
          photoCaption: "USS Seatrain Lakehurst discharging 2nd Armored tanks at Safi dock (Nov 1942)",
          brief:
            "Operation Torch armored debut (8 Nov 1942): Combat Command B unloads M3A1 Stuarts and early M4 Shermans at Safi to crack Vichy batteries and advance on Casablanca.",
        },
        {
          year: "JUL 1943",
          label: "M4A1 · Licata, Gela & Palermo",
          colStart: 5,
          colSpan: 2,
          photo: `${base}assets/slide5/op_sicily_sherman.png`,
          photoCaption: "U.S. Army M4 Sherman advancing across rugged Sicilian terrain (Jul 1943)",
          brief:
            "Operation Husky (10 Jul 1943): CCA lands at Licata while reserves come ashore at Gela to repel Axis Panzer counterattacks before dashing west to capture Palermo.",
        },
        {
          year: "JUN–AUG 1944",
          label: "M4 Rhino · St. Lô & Falaise",
          colStart: 7,
          colSpan: 2,
          photo: `${base}assets/slide5/op_cobra_normandy.jpg`,
          photoCaption: "Armored column pushing through Normandy during Operation Cobra (Jul 1944)",
          brief:
            "Lands on Omaha Beach (9 Jun), welds Culin hedgerow cutters onto M4/M4A3 Shermans for the Operation Cobra breakout at St. Lô, and helps seal the Falaise Pocket.",
        },
        {
          year: "DEC 1944–45",
          label: "M4A3E8 · Celles & Magdeburg",
          colStart: 9,
          colSpan: 2,
          photo: `${base}assets/slide5/op_bulge.jpg`,
          photoCaption: "Ardennes counteroffensive armor & infantry blocking German vanguard (Jan 1945)",
          brief:
            "Up-gunned 76mm Shermans and Easy Eights crush the 2nd Panzer spearhead at Celles (Dec 1944) and capture Magdeburg to become the first U.S. division on the Elbe (Apr 1945).",
        },
      ],
    },
    {
      theater: "europe",
      unit: "8TH AIR FORCE · FIGHTER COMMAND",
      cast: "PORKY PIG",
      insignia: `${base}assets/slide5/patch_8th_af.png`,
      insigniaAlt: "Eighth Air Force WWII winged star insignia",
      trackStart: 5,
      trackEnd: 10,
      milestones: [
        {
          year: "1943",
          label: "P-47C/D · Bremen & Ruhr",
          colStart: 5,
          colSpan: 2,
          photo: `${base}assets/slide5/op_8af_p47.jpg`,
          photoCaption: "56th Fighter Group P-47 Thunderbolt of Eighth Fighter Command in England (1943)",
          brief:
            "Fighter escort duty—never heavy bombers: Porky flies high-altitude P-47 escorts shielding daylight formations over Bremen, Regensburg, and the Ruhr.",
        },
        {
          year: "1944",
          label: "P-47D / P-51 · Berlin & Normandy",
          colStart: 7,
          colSpan: 2,
          photo: `${base}assets/slide5/op_8af_p51.jpg`,
          photoCaption: "Eighth Fighter Command P-51 Mustangs lined up at RAF Debden, England (1944)",
          brief:
            "Extends escort range all the way to Berlin during Big Week before strapping 500-lb bombs and rockets for Close Air Support over Normandy.",
        },
        {
          year: "1945",
          label: "P-51D · Ruhr Pocket & Varsity",
          colStart: 9,
          colSpan: 2,
          photo: `${base}assets/slide5/op_8af_mustangs.jpg`,
          photoCaption: "Eighth Air Force P-51 Mustang fighter flight patrolling over Germany (1945)",
          brief:
            "Hunts retreating Wehrmacht armor and rail convoys across the Ruhr Pocket while flying low-level Rhine crossing cover during Operation Varsity.",
        },
      ],
    },
  ];

  const visibleRows = progressions.filter((row) => row.theater === activeTheater);

  const selectedMilestone = (() => {
    for (const row of visibleRows) {
      for (const m of row.milestones) {
        const key = `${row.unit}::${m.year}`;
        if (selectedKey && key === selectedKey) {
          return { unit: row.unit, cast: row.cast, ...m };
        }
      }
    }
    const firstRow = visibleRows[0];
    const firstM = firstRow?.milestones[0];
    return firstRow && firstM ? { unit: firstRow.unit, cast: firstRow.cast, ...firstM, isDefault: true } : null;
  })();

  return (
    <article className="slide progression-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker>Chronological hardware &amp; unit progression</Kicker>
          <h2>
            EARNED UPGRADES.
            <br />
            <em>ZERO ANACHRONISMS.</em>
          </h2>
        </div>
        <div className="progression-head-meta">
          <p>
            {viewMode === "map"
              ? "Animated real-world campaign routes, distances & archival stops (1941–1945)"
              : "Real 1941–1945 Order-of-Battle, Era Insignia & Archival Operations"}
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
              aria-label="Filter progression view by theater"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTheater === "pacific"}
                className={activeTheater === "pacific" ? "active" : ""}
                onClick={() => {
                  setActiveTheater("pacific");
                  setSelectedKey(null);
                }}
              >
                PACIFIC THEATER · 4
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTheater === "europe"}
                className={activeTheater === "europe" ? "active is-europe" : "is-europe"}
                onClick={() => {
                  setActiveTheater("europe");
                  setSelectedKey(null);
                }}
              >
                EUROPEAN THEATER · 3
              </button>
            </div>
          </div>
        </div>
      </header>
      {viewMode === "map" ? (
        <CampaignWorldMap
          config={
            activeTheater === "pacific"
              ? CAMPAIGN_MAPS.ww2_pacific
              : CAMPAIGN_MAPS.ww2_europe
          }
          onInspectPhoto={onInspect}
        />
      ) : (
        <>
          <div className="progression-scroll">
            <div className="timeline-years-row">
              <div className="timeline-axis-label">UNIT &amp; INSIGNIA</div>
          <div className="timeline-years">
            {["1941", "1942", "1943", "1944", "1945"].map((year) => (
              <span key={year}>{year}</span>
            ))}
          </div>
        </div>
        <div className="unit-timelines">
          {visibleRows.map((row, rowIdx) => {
            const isActiveUnit = selectedMilestone?.unit === row.unit;
            const glowId = `rail-glow-${activeTheater}-${rowIdx}`;
            const beamGradId = `rail-beam-${activeTheater}-${rowIdx}`;
            const baseStroke = activeTheater === "pacific" ? "#5d4c42" : "#5e5742";
            const accentStroke = activeTheater === "pacific" ? "#df6848" : "#d8ab54";
            const coreStroke = activeTheater === "pacific" ? "#ffd2b3" : "#fff0c4";

            return (
            <div
              className={`unit-row ${isActiveUnit ? "is-active-row" : ""}`}
              key={row.unit}
            >
              <div className="unit-label">
                <div className="unit-insignia" title={`${row.unit} WWII Insignia`}>
                  <img src={row.insignia} alt={row.insigniaAlt} loading="lazy" />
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
                  style={{ gridColumn: `${row.trackStart} / ${row.trackEnd + 1}` }}
                  aria-hidden="true"
                >
                  <svg
                    className="unit-rail-svg"
                    viewBox="0 0 1000 14"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <filter id={glowId} x="-8%" y="-120%" width="116%" height="340%">
                        <feGaussianBlur stdDeviation="2.1" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <linearGradient id={beamGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={accentStroke} stopOpacity="0.15" />
                        <stop offset="50%" stopColor={coreStroke} stopOpacity="1" />
                        <stop offset="100%" stopColor={accentStroke} stopOpacity="0.25" />
                      </linearGradient>
                    </defs>
                    <line
                      x1="0"
                      y1="7"
                      x2="1000"
                      y2="7"
                      stroke={baseStroke}
                      strokeWidth="2"
                      strokeOpacity="0.85"
                    />
                    <line
                      className="unit-rail-halo"
                      x1="0"
                      y1="7"
                      x2="1000"
                      y2="7"
                      stroke={accentStroke}
                      strokeWidth={isActiveUnit ? "3.2" : "2"}
                      strokeOpacity={isActiveUnit ? "0.48" : "0.18"}
                      filter={`url(#${glowId})`}
                    />
                    <line
                      className="unit-rail-pulse"
                      x1="0"
                      y1="7"
                      x2="1000"
                      y2="7"
                      stroke={`url(#${beamGradId})`}
                      strokeWidth={isActiveUnit ? "2.4" : "1.8"}
                      strokeLinecap="round"
                      strokeDasharray="190 810"
                      strokeOpacity={isActiveUnit ? "0.95" : "0.35"}
                      filter={`url(#${glowId})`}
                    />
                  </svg>
                </div>
                {row.milestones.map((m, i) => {
                  const key = `${row.unit}::${m.year}`;
                  const isSelected = selectedKey === key;
                  return (
                    <button
                      type="button"
                      className={`unit-event ${m.epilogue ? "is-epilogue" : ""} ${
                        isSelected ? "is-selected" : ""
                      }`}
                      style={{ gridColumn: `${m.colStart} / span ${m.colSpan}` }}
                      key={key}
                      onClick={() => setSelectedKey(isSelected ? null : key)}
                    >
                      <div className="unit-event-top">
                        <span>{m.year}</span>
                        <img
                          src={m.photo}
                          alt={m.photoCaption}
                          className="unit-event-thumb"
                          loading="lazy"
                        />
                      </div>
                      <i>{m.epilogue ? "★" : i === 0 ? "◀" : i === 1 ? "◆" : "▲"}</i>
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
      <div className="progression-note">
        {selectedMilestone && (
          <>
            <button
              type="button"
              className="progression-photo-preview"
              onClick={() =>
                onInspect?.({
                  src: selectedMilestone.photo,
                  alt: selectedMilestone.photoCaption,
                  title: `${selectedMilestone.unit} · ${selectedMilestone.year}`,
                  caption: `${selectedMilestone.photoCaption} — ${selectedMilestone.brief}`,
                })
              }
              title="Click to inspect archival combat photograph"
            >
              <img src={selectedMilestone.photo} alt={selectedMilestone.photoCaption} />
              <span>ENLARGE</span>
            </button>
            <div className="progression-note-copy">
              <b>
                {selectedMilestone.unit} · {selectedMilestone.year}
              </b>
              <span>{selectedMilestone.brief}</span>
            </div>
          </>
        )}
      </div>
      </>
      )}
      <SlideNumber n="05" label="PROGRESSION" />
    </article>
  );
}

function Slide06({ onInspect }: SlideProps) {
  const panels = [
    {
      n: "01",
      title: "PIANO",
      object: "BABY GRAND",
      note: "Stuns the bridge crew",
      src: GENERATED_ASSETS.slide6Piano,
      alt: "Archival WWII photograph of a diving SBD-3 Dauntless releasing a cel-animated baby grand piano with slapstick motion lines.",
      detail:
        "Stage 01 · Acoustic Suppression: SBD-3 Dauntless dive-bomber drops an ACME baby grand piano into the attack run to stun AA gunners and bridge spotters.",
    },
    {
      n: "02",
      title: "ANVIL",
      object: "ACME 2-TON",
      note: "Buckles the fire director",
      src: GENERATED_ASSETS.slide6Anvil,
      alt: "Archival WWII photograph of an Imperial Japanese aircraft carrier struck midships by a giant ACME 2-Ton cartoon anvil with comic impact bursts.",
      detail:
        "Stage 02 · Structural Disable: Heavy ACME 2-Ton ironwork slams onto the warship's bridge island and flight deck, buckling fire-control directors before the lethal pass.",
    },
    {
      n: "03",
      title: "PAYLOAD",
      object: "2,000-LB AP",
      note: "History finishes the punchline",
      src: GENERATED_ASSETS.slide6Payload,
      alt: "Archival WWII photograph of a smoking Japanese battleship with a real 2,000-lb armor-piercing bomb plunging through flak smoke toward its superstructure.",
      detail:
        "Stage 03 · Lethal Resolution: Authentic 2,000-lb armor-piercing ordnance finishes the run—slapstick sets up the gag, real history lands the blow.",
    },
  ];

  return (
    <article className="slide slapstick-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker>Roger Rabbit’s golden rule of Toon physics</Kicker>
          <h2>
            SLAPSTICK ONLY
            <br />
            <em>WHEN IT’S FUNNY</em>
          </h2>
        </div>
        <p>Balancing Lethal Stakes With Classic Cartoon Payoffs</p>
      </header>
      <div className="slapstick-body">
        <div className="slapstick-copy">
          <Bullet title="Grounded Core Combat:">
            Players still use cover, suppressive fire, armor angling, and flanking—preserving full
            tension on Veteran difficulty.
          </Bullet>
          <Bullet title="Contextual Toon Physics:">
            Physics-defying gags trigger only at peak comedic moments. The joke punctuates the
            danger; it never replaces combat mastery.
          </Bullet>
          <div className="sneeze-card">
            <span>SECONDARY GAG // GOOFY</span>
            <b>THE “SNEEZE SHOT”</b>
            <p>
              A dust-induced main-gun sneeze ricochets harmlessly off a Panzer IV—until the ammo
              rack detonates three beats later.
            </p>
          </div>
        </div>
        <div className="storyboard">
          <div className="story-label">
            <b>THE THREE-STAGE DIVE RUN</b>
            <span>MUSASHI · 24 OCT 1944</span>
          </div>
          {panels.map((panel) => (
            <button
              type="button"
              className="story-panel"
              key={panel.n}
              onClick={() =>
                onInspect?.({
                  src: panel.src,
                  alt: panel.alt,
                  title: `Stage ${panel.n} · ${panel.title} (${panel.object})`,
                  caption: panel.detail,
                })
              }
              aria-label={`Inspect storyboard panel ${panel.n}: ${panel.title}`}
            >
              <div className="story-art-frame">
                <ArchivalImage src={panel.src} alt={panel.alt} fallbackTitle={panel.object} />
                <div className="story-art-scrim" />
                <span className="story-step-num">{panel.n}</span>
              </div>
              <div className="story-panel-caption">
                <div className="story-panel-caption-head">
                  <b>{panel.title}</b>
                  <small>{panel.object}</small>
                </div>
                <p>{panel.note}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      <SlideNumber n="07" label="TOON PHYSICS" />
    </article>
  );
}

function Slide07({ onInspect, onOpenArmory }: SlideProps) {
  const budget = [
    ["CORE DEVELOPMENT", "$45–55M", "44%"],
    ["CO-LICENSING / REV-SHARE", "$35–45M", "36%"],
    ["TOON ANIMATION / AUDIO", "$15–20M", "16%"],
    ["RETRO MARKETING", "$10–15M", "12%"],
  ];

  const rawItem: LightboxItem = {
    src: GENERATED_ASSETS.shaderRawCel,
    alt: "Unlit flat 2D cel Bugs Bunny in a USMC frogskin helmet holding an M1A1 Thompson with a 30-round box magazine, pasted unshaded into a dark rainy 3D WWII trench.",
    title: "Before · Raw Unlit Cel Pass",
    caption:
      "Flat daytime animation colors on Bugs Bunny in USMC frogskin gear with an M1A1 Thompson pasted straight onto a dark 3D trench—zero directional shadows, zero muzzle-flash rim light, and zero rain or mud contact grounding.",
  };

  const contactItem: LightboxItem = {
    src: GENERATED_ASSETS.shaderContactLayer,
    alt: "2.5D contact-shaded Bugs Bunny in a USMC frogskin helmet firing an M1A1 Thompson with a 30-round box magazine in a rainy WWII night trench with muzzle-flash rim lighting, mud splatter, and contact shadows.",
    title: "After · 2.5D Contact Shader (Roger Rabbit / Back in Action Reference)",
    caption:
      "Inspired by Who Framed Roger Rabbit, The Three Caballeros, and Looney Tunes: Back in Action—warm M1A1 muzzle-flash rim lighting, cool moonlight shadow bounce, rain sheen, mud splatter, and duckboard contact shadows lock Bugs Bunny into a 3D late-2000s engine.",
  };

  return (
    <article className="slide budget-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker>Art direction &amp; the $125M budget advantage</Kicker>
          <h2>
            ART DIRECTION OVER
            <br />
            <em>$500M PHOTOREALISM</em>
          </h2>
        </div>
        <p>Late-2000s Visual Fidelity Cuts Costs by 75% and Solves Visual Clash</p>
      </header>
      <div className="budget-layout">
        <div className="shader-demo">
          <div
            className="shader-before"
            role="button"
            tabIndex={0}
            aria-label="Inspect Raw Cel before comparison"
            onClick={() => onInspect?.(rawItem)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onInspect?.(rawItem);
              }
            }}
          >
            <ArchivalImage
              src={rawItem.src}
              alt={rawItem.alt}
              className="shader-img"
              fallbackTitle="RAW CEL"
            />
            <div className="shader-scrim" />
            <span>RAW CEL</span>
          </div>
          <div
            className="shader-after"
            role="button"
            tabIndex={0}
            aria-label="Inspect Contact Shader after comparison"
            onClick={() => onInspect?.(contactItem)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onInspect?.(contactItem);
              }
            }}
          >
            <ArchivalImage
              src={contactItem.src}
              alt={contactItem.alt}
              className="shader-img"
              fallbackTitle="CONTACT SHADER"
            />
            <div className="shader-scrim" />
            <span>CONTACT SHADER</span>
          </div>
          <div className="shader-specs">
            <b>2.5D CONTACT LAYER</b>
            <span>RIM LIGHT</span>
            <span>RAIN MASK</span>
            <button
              type="button"
              className="armory-open-btn"
              onClick={() => onOpenArmory?.()}
            >
              <SlidersHorizontal className="w-3 h-3 shrink-0" />
              <span>ORDNANCE &amp; SHADER LAB</span>
            </button>
          </div>
        </div>
        <div className="budget-copy">
          <p>
            <b>WHY 2008–2010 FIDELITY WINS.</b> Chasing 8K hyper-realism costs $400M–$500M and
            makes 2D characters look pasted-on. A painterly <em>World at War / Hell’s Highway</em>{" "}
            target unifies cel-shaded Toons and the world.
          </p>
          <p>
            <b>LOCKED 60–120 FPS &amp; DESTRUCTIBILITY.</b> Lighter polygon budgets free resources
            for destructible bunkers, massive naval formations, and custom rim-lighting shaders.
          </p>
          <div className="budget-total">
            <span>TARGET PRODUCTION BUDGET</span>
            <b>$100M–$125M</b>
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
      <SlideNumber n="08" label="BUDGET & ART" />
    </article>
  );
}

function Slide08({ onInspect }: SlideProps) {
  const [vaultTab, setVaultTab] = useState<"usmc" | "ninth" | "vmail" | "film">("usmc");

  const tabData = {
    usmc: {
      tab: "ARCHIVE // 1943",
      caption: "PFC BUGS BUNNY\n1ST MARINE DIV · 1943",
      title: "DOSSIER 0114",
      sub: "00-1940-WB-USMC · FMF-PAC",
      note: "Melbourne staging & Peleliu combat deployment dossier with Signal Corps portrait.",
      stamp: "CLEARED FOR DUTY",
      src: GENERATED_ASSETS.slide8BugsDossier,
      alt: "1943 United States Marine Corps Personnel & Special Deployment Dossier for PFC Bugs Bunny (00-1940-WB-USMC) with pinned portrait, Eagle Globe & Anchor emblem, and CLEARED FOR DUTY stamp.",
    },
    ninth: {
      tab: "ARCHIVE // 1942",
      caption: "PVT. JOSÉ CARIOCA\n9TH INFANTRY DIV · 1942",
      title: "DOSSIER 0042",
      sub: "09-1942-BR-USA · 9TH INF",
      note: "Operation Torch Casablanca liaison & combat engineering deployment dossier.",
      stamp: "OPERATION TORCH",
      src: GENERATED_ASSETS.slide8JoseDossier,
      alt: "1942 War Department U.S. Army Personnel & Special Deployment Dossier for Pvt. José 'Zé' Carioca (09-1942-BR-USA) with 9th Infantry Division patch, Casablanca map, and CLEARED FOR OPERATION TORCH stamp.",
    },
    vmail: {
      tab: "ARCHIVE // 1942",
      caption: "V-MAIL // USN FPO\nPEARL HARBOR, 1942",
      title: "V-MAIL 0087",
      sub: "DONALD → ZÉ CARIOCA",
      note: "Microfilmed overseas dispatch from Pearl Harbor recovered from Studio Vault 4.",
      stamp: "DECLASSIFIED",
      src: undefined,
      alt: "",
    },
    film: {
      tab: "VAULT // REEL 04",
      caption: "THE THREE CABALLEROS\n1944–1945",
      title: "REEL 1945-B",
      sub: "UNCUT WARTIME SHORT",
      note: "Restored 16mm print with historical wartime studio production notes.",
      stamp: "RESTORED",
      src: undefined,
      alt: "",
    },
  }[vaultTab];

  const inspectDossier = () => {
    if (!tabData.src) return;
    const isUsmc = vaultTab === "usmc";
    onInspect?.({
      src: isUsmc ? GENERATED_ASSETS.slide8BugsDossier : GENERATED_ASSETS.slide8JoseDossier,
      alt: tabData.alt,
      primaryLabel: isUsmc
        ? "USMC // PFC BUGS BUNNY (00-1940-WB-USMC)"
        : "9TH INFANTRY DIV // PVT. JOSÉ CARIOCA (09-1942-BR-USA)",
      secondarySrc: isUsmc
        ? GENERATED_ASSETS.slide8JoseDossier
        : GENERATED_ASSETS.slide8BugsDossier,
      secondaryAlt: isUsmc
        ? "1942 War Department U.S. Army Personnel & Special Deployment Dossier for Pvt. José 'Zé' Carioca (09-1942-BR-USA)."
        : "1943 United States Marine Corps Personnel & Special Deployment Dossier for PFC Bugs Bunny (00-1940-WB-USMC).",
      secondaryLabel: isUsmc
        ? "9TH INFANTRY DIV // PVT. JOSÉ CARIOCA (09-1942-BR-USA)"
        : "USMC // PFC BUGS BUNNY (00-1940-WB-USMC)",
      title: `${tabData.title} · Personnel & Deployment Dossiers`,
      caption:
        "Archival Personnel Dossiers: 1st Marine Division clearance file for PFC Bugs Bunny (14 May 1943, Melbourne / FMF-PAC staging) and 9th Infantry Division Operation Torch liaison dossier for Pvt. José 'Zé' Carioca (12 October 1942, Casablanca Sector).",
    });
  };

  return (
    <article className="slide vault-slide">
      <header className="slide-head horizontal">
        <div>
          <Kicker>The home front &amp; unlockable archival vault</Kicker>
          <h2>
            BEYOND THE TRENCHES:
            <br />
            <em>A LIVING 1940s MUSEUM</em>
          </h2>
        </div>
        <p>Home-Front Intermissions &amp; Curated Studio History</p>
      </header>
      <div className="vault-layout">
        <div className="vault-ui">
          <div className="vault-tabs" role="tablist" aria-label="Archival vault categories">
            <button
              type="button"
              role="tab"
              aria-selected={vaultTab === "usmc"}
              className={`vault-tab ${vaultTab === "usmc" ? "active" : ""}`}
              onClick={() => setVaultTab("usmc")}
            >
              USMC DOSSIER
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={vaultTab === "ninth"}
              className={`vault-tab ${vaultTab === "ninth" ? "active" : ""}`}
              onClick={() => setVaultTab("ninth")}
            >
              9TH ID DOSSIER
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={vaultTab === "vmail"}
              className={`vault-tab ${vaultTab === "vmail" ? "active" : ""}`}
              onClick={() => setVaultTab("vmail")}
            >
              V-MAIL
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={vaultTab === "film"}
              className={`vault-tab ${vaultTab === "film" ? "active" : ""}`}
              onClick={() => setVaultTab("film")}
            >
              FILM VAULT
            </button>
          </div>
          <div className="vault-file">
            <div className="file-tab">{tabData.tab}</div>
            <div
              className={`file-photo ${tabData.src ? "is-dossier" : ""}`}
              role={tabData.src ? "button" : undefined}
              tabIndex={tabData.src ? 0 : undefined}
              aria-label={tabData.src ? `Inspect ${tabData.title} in full resolution` : undefined}
              onClick={tabData.src ? inspectDossier : undefined}
              onKeyDown={
                tabData.src
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        inspectDossier();
                      }
                    }
                  : undefined
              }
            >
              {tabData.src ? (
                <>
                  <ArchivalImage
                    src={tabData.src}
                    alt={tabData.alt}
                    className="file-photo-img"
                    fallbackTitle={tabData.title}
                  />
                  <span className="inspect-hint">ENLARGE</span>
                </>
              ) : (
                <svg viewBox="0 0 160 190" className="h-[88%] w-[88%]" aria-hidden="true">
                  <rect x="0" y="0" width="160" height="190" fill="none" />
                  {vaultTab === "film" ? (
                    <g fill="none" stroke="#e4dac0" strokeWidth="3">
                      <circle cx="80" cy="88" r="46" fill="#23251f" />
                      <circle cx="80" cy="88" r="12" fill="#b9aa82" />
                      <circle cx="80" cy="55" r="8" fill="#77796d" />
                      <circle cx="80" cy="121" r="8" fill="#77796d" />
                      <circle cx="47" cy="88" r="8" fill="#77796d" />
                      <circle cx="113" cy="88" r="8" fill="#77796d" />
                    </g>
                  ) : (
                    <g>
                      {/* 1942 V-Mail Microfilm Letter-Sheet Backdrop */}
                      <rect x="12" y="14" width="136" height="148" rx="2" fill="#ebe2c7" stroke="#534d3d" strokeWidth="1.5" />
                      {/* Red & Navy Airmail Border Ticks */}
                      <path d="M12 18 H148 M12 158 H148" stroke="#9b3e2f" strokeWidth="3" strokeDasharray="8 6" />
                      <path d="M16 14 V162 M144 14 V162" stroke="#2c3a47" strokeWidth="2.5" strokeDasharray="7 7" />

                      {/* Top V-MAIL Header Strip */}
                      <text
                        x="80"
                        y="38"
                        textAnchor="middle"
                        fill="#232620"
                        fontFamily="monospace"
                        fontSize="13"
                        fontWeight="800"
                        letterSpacing="2.5"
                      >
                        V · MAIL
                      </text>
                      <line x1="28" y1="44" x2="132" y2="44" stroke="#766d56" strokeWidth="1" />

                      {/* Iconic WWII Winged Victory 'V' Emblem */}
                      <path
                        d="M28 72 L64 78 L67 84 L34 80 Z M32 84 L66 87 L68 92 L39 90 Z M132 72 L96 78 L93 84 L126 80 Z M128 84 L94 87 L92 92 L121 90 Z"
                        fill="#2c3a47"
                      />
                      <path
                        d="M61 54 L80 105 L99 54 H89 L80 82 L71 54 Z"
                        fill="#9b3e2f"
                        stroke="#232620"
                        strokeWidth="1"
                      />
                      {/* Morse Code V (...-) */}
                      <circle cx="63" cy="115" r="2.2" fill="#232620" />
                      <circle cx="71" cy="115" r="2.2" fill="#232620" />
                      <circle cx="79" cy="115" r="2.2" fill="#232620" />
                      <rect x="85" y="113" width="12" height="4" rx="1" fill="#232620" />

                      {/* Naval Censor / FPO Postmark Stamp */}
                      <g opacity="0.82" transform="translate(108, 48) rotate(-10)">
                        <circle cx="0" cy="0" r="18" fill="none" stroke="#9b3e2f" strokeWidth="1.4" strokeDasharray="3 1.5" />
                        <circle cx="0" cy="0" r="13" fill="none" stroke="#9b3e2f" strokeWidth="0.9" />
                        <text x="0" y="-2" textAnchor="middle" fill="#9b3e2f" fontFamily="monospace" fontSize="5" fontWeight="700">
                          USN FPO
                        </text>
                        <text x="0" y="6" textAnchor="middle" fill="#9b3e2f" fontFamily="monospace" fontSize="4.5" fontWeight="700">
                          PASSED
                        </text>
                      </g>
                      <path
                        d="M114 54 Q122 51 130 54 T142 54 M114 60 Q122 57 130 60 T142 60 M114 66 Q122 63 130 66 T142 66"
                        fill="none"
                        stroke="#2c3a47"
                        strokeWidth="1"
                        opacity="0.7"
                      />

                      {/* Dispatch Address Lines */}
                      <line x1="28" y1="129" x2="132" y2="129" stroke="#8c8369" strokeWidth="1" />
                      <text x="28" y="139" fill="#36382d" fontFamily="monospace" fontSize="6.5" fontWeight="700">
                        FROM: SEAMAN DONALD DUCK
                      </text>
                      <text x="28" y="149" fill="#5e5743" fontFamily="monospace" fontSize="6" fontWeight="700">
                        TO: ZÉ CARIOCA · 9TH INF
                      </text>
                    </g>
                  )}
                </svg>
              )}
              <span>
                {tabData.caption.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </div>
            <div className="file-meta">
              <b>{tabData.title}</b>
              <span>{tabData.sub}</span>
              <p>{tabData.note}</p>
              <i>{tabData.stamp}</i>
            </div>
          </div>
          <div className="vault-progress">
            <span>ARCHIVE COMPLETION</span>
            <div>
              <i />
            </div>
            <b>42%</b>
          </div>
        </div>
        <div className="vault-copy">
          <div>
            <b>01</b>
            <h3>THE HOME FRONT HUB</h3>
            <p>
              Unlockable bonus features featuring vintage Disney wartime shorts like{" "}
              <em>Out of the Frying Pan into the Firing Line</em> (1942), earned by completing game
              missions.
            </p>
          </div>
          <div>
            <b>02</b>
            <h3>UNCUT ANIMATION VAULT</h3>
            <p>
              Death Cards and Intel unlock{" "}
              <em>
                Super-Rabbit, Donald Gets Drafted, Commando Duck, Saludos Amigos
              </em>
              , and <em>The Three Caballeros</em> with historical context cards.
            </p>
          </div>
          <div>
            <b>03</b>
            <h3>TOON VETERAN INTERVIEWS</h3>
            <p>
              Mockumentary sit-downs with Bugs Bunny, Donald Duck, and Panchito—joined by side
              characters like Daisy and Zé—selling the illusion of real wartime veterans.
            </p>
          </div>
        </div>
      </div>
      <SlideNumber n="09" label="ARCHIVAL VAULT" />
    </article>
  );
}

function Slide09(_: SlideProps) {
  const [theater, setTheater] = useState<EnemyTheaterId>("pacific");
  const [selectedFactionId, setSelectedFactionId] = useState<string>("ija");
  const [selectedReelId, setSelectedReelId] = useState<string>("kye_japan");

  const briefing = getEnemyTheaterBriefing(theater);
  const activeFaction =
    briefing.combatants.find((f) => f.id === selectedFactionId) ?? briefing.combatants[0];
  const activeReel =
    briefing.reels.find((r) => r.id === selectedReelId) ?? briefing.reels[0];

  const handleSelectTheater = (nextTheater: EnemyTheaterId) => {
    setTheater(nextTheater);
    const nextBriefing = getEnemyTheaterBriefing(nextTheater);
    setSelectedFactionId(nextBriefing.combatants[0].id);
    setSelectedReelId(nextBriefing.combatants[0].reelId);
  };

  const handleSelectFaction = (factionId: string, reelId: string) => {
    setSelectedFactionId(factionId);
    setSelectedReelId(reelId);
  };

  return (
    <article className={`slide kye-slide is-${theater}`}>
      <header className="slide-head horizontal kye-head">
        <div>
          <Kicker>War Department orientation · Two-front adversaries</Kicker>
          <h2>
            KNOW YOUR
            <br />
            <em>ENEMIES</em>
          </h2>
        </div>
        <div className="kye-head-controls">
          <div className="kye-theater-tabs" role="tablist" aria-label="Select enemy theater">
            {(["pacific", "europe"] as const).map((tid) => {
              const t = getEnemyTheaterBriefing(tid);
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
            className={`kye-faction-list count-${briefing.combatants.length}`}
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
        </div>

        <section
          className="kye-screening-col"
          aria-label={`Archival documentary screening room: ${activeReel.title}`}
        >
          <div className="kye-screening-bar">
            <div className="kye-screening-title-group">
              <span className="kye-reel-kicker">PERIOD ARCHIVAL DOCUMENTARY</span>
              <h3>{activeReel.title}</h3>
            </div>
            <a
              href={getArchivalReelSourceUrl(activeReel.archiveId)}
              target="_blank"
              rel="noopener noreferrer"
              className="kye-archive-link"
              aria-label={`Open ${activeReel.title} on Internet Archive`}
            >
              <span>ARCHIVE RECORD</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="kye-reel-switcher" role="group" aria-label="Select archival documentary film">
            {briefing.reels.map((reel, idx) => {
              const active = activeReel.id === reel.id;
              return (
                <button
                  key={reel.id}
                  type="button"
                  aria-pressed={active}
                  className={`kye-reel-btn ${active ? "is-active" : ""}`}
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
              src={getArchivalReelEmbedUrl(activeReel.archiveId)}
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
              <span>Dir. {activeReel.director}</span>
              <span aria-hidden="true">·</span>
              <span>{activeReel.duration}</span>
            </div>
            <p>{activeReel.briefingNote}</p>
          </div>
        </section>
      </div>
      <SlideNumber n="06" label="KNOW YOUR ENEMIES" />
    </article>
  );
}

function Slide10_Firefight(_: SlideProps) {
  return (
    <FirefightSlidePanel
      era="1941"
      slideBadge={<SlideNumber n="10" label="FIREFIGHT MODE" />}
    />
  );
}

function Slide10(_: SlideProps) {
  const phases = [
    {
      n: "01",
      title: "VERTICAL SLICE",
      range: "M01–09",
      duration: 9,
      shareLabel: "19%",
      startPct: 0,
      widthPct: 18.75,
      colorKey: "phase-1",
      copy: "Playable Peleliu + Okinawa showcase and dual-IP licensing lock.",
      milestones: [
        "15-min beachhead & bunker slice",
        "2.5D ink-and-iron shader pass",
        "WB & Disney co-licensing review",
      ],
      gate: "SLICE SIGN-OFF · M09",
    },
    {
      n: "02",
      title: "PACIFIC PRODUCTION",
      range: "M10–30",
      duration: 21,
      shareLabel: "44%",
      startPct: 18.75,
      widthPct: 43.75,
      colorKey: "phase-2",
      copy: "17 missions, 4-player co-op, Firefight waves & archival Vault.",
      milestones: [
        "Sea–air–land combined-arms ops",
        "Drop-in co-op & Firefight mode",
        "Period newsreel Vault curation",
      ],
      gate: "PACIFIC LAUNCH · M30",
    },
    {
      n: "03",
      title: "EUROPE SEQUEL",
      range: "M31–48",
      duration: 18,
      shareLabel: "37%",
      startPct: 62.5,
      widthPct: 37.5,
      colorKey: "phase-3",
      copy: "30% lower dev cost reusing core pipeline across Vichy, Italy & ETO.",
      milestones: [
        "Torch, Sicily, Normandy & Rhine",
        "Axis & collaborator enemy sets",
        "Shared Toon physics & UI suite",
      ],
      gate: "EUROPE LAUNCH · M48",
    },
  ];
  const ticks = [
    { label: "M01", pos: 0 },
    { label: "M09", pos: 18.75 },
    { label: "M18", pos: 37.5 },
    { label: "M30", pos: 62.5 },
    { label: "M39", pos: 81.25 },
    { label: "M48", pos: 100 },
  ];
  return (
    <article className="slide roadmap-slide roadmap-has-pillars">
      <header className="slide-head horizontal">
        <div>
          <Kicker>Production roadmap, market strategy &amp; antecedents</Kicker>
          <h2>
            THE ROAD
            <br />
            <em>TO LAUNCH</em>
          </h2>
        </div>
        <p>Phased Anthology Rollout, Market Case, Gameplay Loops &amp; Cultural Lineage</p>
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
          <span>THE ASK</span>
          <b>$15M</b>
          <h3>SEED / VERTICAL SLICE</h3>
          <p>
            Build the playable 15-minute Peleliu / Okinawa showcase and finalize co-licensing
            agreements with Warner Bros. Discovery and The Walt Disney Company.
          </p>
          <div>
            <strong>DELIVERABLE</strong>
            <small>2.5D SHADER + SEA–AIR–LAND COMBAT</small>
          </div>
        </div>
      </div>
      <div className="roadmap-pillars" aria-label="Market analysis, gameplay loops, and antecedents">
        <div className="pillar-card">
          <div className="pillar-card-head">
            <span>01 · MARKET &amp; STANDOUT USP</span>
            <em>TAM · IP SYNERGY</em>
          </div>
          <h4>GOLDEN-AGE IP × TACTICAL SHOOTER</h4>
          <p>
            <strong>White-space hook:</strong> Bridges the $300B+ shooter market with cross-generational
            Disney and Warner Bros. recognition—lowering acquisition cost through surreal 2D-in-3D
            wartime spectacle and viral co-op replayability.
          </p>
        </div>
        <div className="pillar-card">
          <div className="pillar-card-head">
            <span>02 · CORE GAMEPLAY LOOPS</span>
            <em>SEA · AIR · LAND</em>
          </div>
          <h4>ASYMMETRIC TOON–MILITARY SQUAD PLAY</h4>
          <p>
            <strong>Four-role loop:</strong> Bunker-clearing infantry &amp; ACME anvil/dynamite physics,
            M4 Sherman armor pushes, P-51 &amp; Corsair dogfighting, and social-stealth sabotage across
            4-player drop-in campaigns and Firefight waves.
          </p>
        </div>
        <div className="pillar-card">
          <div className="pillar-card-head">
            <span>03 · GAMES &amp; FILM ANTECEDENTS</span>
            <em>DESIGN LINEAGE</em>
          </div>
          <h4>PROVEN HYBRID TOON &amp; WARTIME DNA</h4>
          <p>
            <strong>Lineage:</strong> Pairs the rubber-hose grit of <em>Mouse: P.I. For Hire</em> and
            Steven Spielberg’s unmade <em>Roger Rabbit: Toon Platoon</em> script with{" "}
            <em>The Three Caballeros</em>, <em>Looney Tunes: Back in Action</em>, and{" "}
            <em>Coyote v. Acme</em>.
          </p>
        </div>
      </div>
      <div className="gantt" aria-label="48-month production schedule">
        <div className="gantt-header">
          <span className="gantt-caption">48-MONTH ANTHOLOGY SCHEDULE</span>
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
          <b>I&amp;I</b>
          <span>STUDIO CONTACT // DEVELOPMENT DECK</span>
        </div>
        <div className="production-stamp">
          <span>CLEARED FOR</span>
          <b>PRODUCTION</b>
          <small>INK &amp; IRON // 1941–1945</small>
        </div>
        <SlideNumber n="11" label="ROADMAP & ASK" />
      </div>
    </article>
  );
}

const slideComponents = [
  Slide01,
  Slide02,
  Slide03,
  Slide04,
  Slide05,
  Slide09,
  Slide06,
  Slide07,
  Slide08,
  Slide10_Firefight,
  Slide10,
];

const slideNames = [
  "High concept",
  "The hook",
  "Two theaters",
  "Gameplay",
  "Progression",
  "Know your enemies",
  "Toon physics",
  "Budget & art",
  "Archival vault",
  "Firefight mode",
  "Roadmap & ask",
];

export default function App() {
  const [deck, setDeck] = useState<DeckId>(() =>
    typeof window !== "undefined"
      ? detectDeckFromLocation(
          window.location.pathname,
          window.location.search,
          window.location.hash
        )
      : "1941"
  );
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const [armoryOpen, setArmoryOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [scoreState, setScoreState] = useState<DeckScoreState>({
    playing: false,
    loading: false,
    ducked: false,
    timecode: "0:00",
  });

  useEffect(() => {
    const onPopState = () => {
      setDeck(
        detectDeckFromLocation(
          window.location.pathname,
          window.location.search,
          window.location.hash
        )
      );
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const switchDeck = (nextDeck: DeckId) => {
    if (nextDeck === deck) return;
    if (nextDeck === "1987") {
      deckScore.stop();
      newsreelAudio.stop();
      theaterSfx.stopAll();
      characterVoiceEngine.stop();
    }
    const base = import.meta.env.BASE_URL || "/";
    window.history.pushState(null, "", buildDeckUrl(nextDeck, base));
    setDeck(nextDeck);
  };

  useEffect(() => {
    return deckScore.subscribe(setScoreState);
  }, []);

  const stageRef = useRef<HTMLDivElement>(null);
  const touchSwipeRef = useRef<{ x: number; y: number; ignore: boolean } | null>(null);

  const goTo = (index: number) => {
    const next = Math.max(0, Math.min(slideComponents.length - 1, index));
    if (next === current) return;
    setTransitioning(true);
    window.setTimeout(() => {
      setCurrent(next);
      stageRef.current?.scrollTo({ top: 0, behavior: "auto" });
      setTransitioning(false);
    }, 170);
  };

  const handleStageTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1 || armoryOpen || lightbox) {
      touchSwipeRef.current = null;
      return;
    }
    const target = e.target as HTMLElement | null;
    const scroller = target?.closest(".progression-scroll") as HTMLElement | null;
    const isHScrollable = scroller ? scroller.scrollWidth > scroller.clientWidth + 4 : false;
    touchSwipeRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      ignore: isHScrollable,
    };
  };

  const handleStageTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchSwipeRef.current;
    touchSwipeRef.current = null;
    if (!start || start.ignore || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
      if (dx < 0) goTo(current + 1);
      else goTo(current - 1);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (armoryOpen) return;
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
      if (event.key === "End") goTo(slideComponents.length - 1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [current, lightbox, armoryOpen]);

  if (deck === "1987") {
    return <ColdWar1987Deck onSwitchTo1941={() => switchDeck("1941")} />;
  }

  const CurrentSlide = slideComponents[current];

  return (
    <main className="deck-shell">
      <header className="topbar">
        <div className="mini-brand">
          <b>I&amp;I</b>
          <span>CONCEPT DECK</span>
        </div>
        <div className="topbar-meta">
          <span>PROJECT // 1941–1945</span>
          <i />
          <span>CAMPAIGN PITCH</span>
        </div>
        <div className="topbar-actions">
          <button
            type="button"
            className="deck-switch-btn"
            onClick={() => switchDeck("1987")}
            title="Open standalone Ink & Iron II: Red Storm '87 (Cold War Gone Hot) sequel pitch deck"
          >
            <ShieldAlert className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>1987 SEQUEL</span>
          </button>
          <button
            type="button"
            aria-pressed={scoreState.playing}
            className={`score-btn ${scoreState.playing ? "is-playing" : ""} ${
              scoreState.loading ? "is-loading" : ""
            }`}
            onClick={() => deckScore.toggle()}
            title="Play or pause Medal of Honor Main Theme across the pitch deck"
          >
            {scoreState.playing ? (
              <Square className="w-3 h-3 shrink-0" aria-hidden="true" />
            ) : (
              <Music className="w-3 h-3 shrink-0" aria-hidden="true" />
            )}
            <span>
              {scoreState.loading
                ? "LOADING THEME..."
                : scoreState.playing
                  ? `MOH THEME · ${scoreState.timecode}`
                  : "PLAY MOH THEME"}
            </span>
          </button>
          <button
            type="button"
            className="fullscreen"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            <span />
            {isFullscreen ? "EXIT FULLSCREEN" : "FULLSCREEN"}
          </button>
        </div>
      </header>

      <div
        className={`stage ${transitioning ? "is-transitioning" : ""}`}
        ref={stageRef}
        onTouchStart={handleStageTouchStart}
        onTouchEnd={handleStageTouchEnd}
      >
        <CurrentSlide
          active={!transitioning}
          onInspect={setLightbox}
          onOpenArmory={() => setArmoryOpen(true)}
        />
      </div>

      <nav className="deck-nav" aria-label="Slide navigation">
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
            <span>{slideNames[current]}</span>
          </div>
          <div className="progress">
            {slideComponents.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => goTo(i)}
                className={i === current ? "active" : i < current ? "visited" : ""}
                aria-label={`Go to slide ${i + 1}: ${slideNames[i]}`}
              >
                <i />
              </button>
            ))}
          </div>
          <span className="nav-count">{slideComponents.length}</span>
        </div>
        <button
          type="button"
          className="nav-arrow next"
          onClick={() => goTo(current + 1)}
          disabled={current === slideComponents.length - 1}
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
            <div className={`lightbox-media ${lightbox.secondarySrc ? "is-split" : ""}`}>
              {lightbox.secondarySrc ? (
                <div className="lightbox-pair">
                  <figure>
                    <img src={lightbox.src} alt={lightbox.alt} referrerPolicy="no-referrer" />
                    {lightbox.primaryLabel && <figcaption>{lightbox.primaryLabel}</figcaption>}
                  </figure>
                  <figure>
                    <img
                      src={lightbox.secondarySrc}
                      alt={lightbox.secondaryAlt ?? lightbox.alt}
                      referrerPolicy="no-referrer"
                    />
                    {lightbox.secondaryLabel && <figcaption>{lightbox.secondaryLabel}</figcaption>}
                  </figure>
                </div>
              ) : (
                <img src={lightbox.src} alt={lightbox.alt} referrerPolicy="no-referrer" />
              )}
            </div>
            <div className="lightbox-caption">{lightbox.caption}</div>
          </div>
        </div>
      )}

      <ArmoryCustomizer3D open={armoryOpen} onClose={() => setArmoryOpen(false)} />
    </main>
  );
}
