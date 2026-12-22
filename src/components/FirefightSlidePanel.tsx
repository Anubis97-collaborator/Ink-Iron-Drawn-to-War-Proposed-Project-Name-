import { useEffect, useState } from "react";
import { RotateCcw, Shield, Sparkles, Swords } from "lucide-react";
import { getFirefightEraConfig } from "../data/firefightMode";
import {
  completeCurrentWave,
  computeFirefightReadiness,
  createFirefightSession,
  getFirefightTheaterHeroes,
  jumpToFirefightWave,
  selectFirefightHero,
  selectFirefightTheater,
  setFirefightPhase,
  toggleFirefightRequisition,
  type FirefightEraId,
} from "../utils/firefightEngine";
import { CaballerosSideOpsPanel } from "./CaballerosSideOpsPanel";

interface FirefightSlidePanelProps {
  era: FirefightEraId;
  slideBadge: React.ReactNode;
  syncTheaterId?: string;
}

export function FirefightSlidePanel({ era, slideBadge, syncTheaterId }: FirefightSlidePanelProps) {
  const config = getFirefightEraConfig(era);
  const [session, setSession] = useState(() =>
    createFirefightSession(config, syncTheaterId)
  );
  const [panelMode, setPanelMode] = useState<"firefight" | "caballeros">("firefight");

  useEffect(() => {
    if (!syncTheaterId || era !== "1987") return;
    setSession((prev) => selectFirefightTheater(config, prev, syncTheaterId));
  }, [syncTheaterId, era, config]);

  const isCaballerosMode = era === "1941" && panelMode === "caballeros";
  const readiness = computeFirefightReadiness(config, session);
  const { wave, theater, hero, coverage, holdoutScorePct, statusLabel } = readiness;
  const theaterHeroes = getFirefightTheaterHeroes(config, theater);
  const gridItemCount = theaterHeroes.length + (theater.dlcTeaser ? 1 : 0);
  const isSixRoster = gridItemCount === 6;
  const isFiveRoster = !isSixRoster && gridItemCount === 5;

  const isNavalFront = theater.id === "pacific" || theater.id === "naval";
  const weaponItems = config.requisitions.filter((item) => item.category === "weapon");
  const toonItems = config.requisitions.filter((item) => item.category === "toon");

  const handleToggleRequisition = (reqId: string) => {
    setSession((prev) => {
      const prepared =
        prev.phase === "intermission" ? prev : setFirefightPhase(prev, "intermission");
      return toggleFirefightRequisition(config, prepared, reqId);
    });
  };

  const statusToneClass =
    statusLabel === "HOLDING STRONG"
      ? "is-strong"
      : statusLabel === "OVERWHELMED"
        ? "is-critical"
        : "is-contested";

  const lanes = [
    {
      id: "infantry",
      label: "INFANTRY WAVES",
      threat: wave.enemyMix.infantry,
      defense: coverage.infantry,
    },
    {
      id: "armor",
      label: "ARMOR / TANKS",
      threat: wave.enemyMix.armor,
      defense: coverage.armor,
    },
    {
      id: "airNaval",
      label: theater.airNavalDomainLabel,
      threat: wave.enemyMix.airNaval,
      defense: coverage.airNaval,
    },
  ];

  const airShort = isNavalFront ? "SEA/AIR" : "AIR";
  const formatBoost = (boost: { infantry: number; armor: number; airNaval: number }) =>
    `+${boost.infantry} INF · +${boost.armor} ARM · +${boost.airNaval} ${airShort}`;

  const squadRegionLabel =
    era === "1987"
      ? theater.id === "naval"
        ? "MARITIME (5 HEROES)"
        : "EUROPEAN (5 HEROES)"
      : theater.id === "pacific"
        ? "PACIFIC (3 LAUNCH + DLC)"
        : "EUROPEAN (6 HEROES)";

  return (
    <article
      className={`slide ff-slide is-${era} ${
        isCaballerosMode
          ? "is-caballeros-mode"
          : isNavalFront
            ? "is-maritime-front"
            : "is-land-front"
      }`}
    >
      <header className="slide-head horizontal ff-head">
        <div>
          <div className="kicker">
            <span className="kicker-line" />
            {isCaballerosMode
              ? "End-game replayability · Saludos Amigos & Three Caballeros side ops"
              : era === "1987"
                ? "End-game replayability · Cold War wave survival"
                : "End-game replayability · Toon Firefight survival"}
          </div>
          {isCaballerosMode ? (
            <h2>
              THREE CABALLEROS
              <br />
              <em>SPY-HUNT OPS</em>
            </h2>
          ) : (
            <h2>
              TOON FIREFIGHT
              <br />
              <em>HORDE MODE</em>
            </h2>
          )}
        </div>

        <div className="ff-head-controls">
          <div
            className="ff-theater-tabs"
            role="tablist"
            aria-label={
              era === "1941"
                ? "Select Firefight theater or Caballeros side campaign"
                : "Select Firefight theater map"
            }
          >
            {config.theaters.map((t) => {
              const selected = !isCaballerosMode && theater.id === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`ff-theater-tab ${selected ? "active" : ""}`}
                  onClick={() => {
                    setPanelMode("firefight");
                    setSession((prev) => selectFirefightTheater(config, prev, t.id));
                  }}
                >
                  {t.tabLabel}
                </button>
              );
            })}
            {era === "1941" && (
              <button
                type="button"
                role="tab"
                aria-selected={isCaballerosMode}
                className={`ff-theater-tab is-cab-tab ${isCaballerosMode ? "active" : ""}`}
                onClick={() => setPanelMode("caballeros")}
              >
                CABALLEROS · SIDE OPS
              </button>
            )}
          </div>
          <p className="ff-subline">
            {isCaballerosMode
              ? "6 MISSIONS · LATIN AMERICA ANTI-NAZI CAMPAIGN (1942–1944)"
              : "HOLD THE LINE · INTERMISSION WEAPONS & TOON POWER-UPS"}
          </p>
        </div>
      </header>

      {isCaballerosMode ? (
        <CaballerosSideOpsPanel />
      ) : (
      <div className="ff-layout">
        {/* Left Column: Playable Toons + Escalating Wave Telemetry */}
        <div className="ff-combat-col">
          <div className="ff-map-bar">
            <div>
              <h3>{theater.mapTitle}</h3>
              <p>{theater.mapSubtitle}</p>
            </div>
            <div className={`ff-readiness-meter ${statusToneClass}`}>
              <span>DEFENSE READINESS</span>
              <b>{holdoutScorePct}%</b>
              <small>{statusLabel}</small>
            </div>
          </div>

          <div className="ff-section-label">
            <span>01 · CHOOSE YOUR {squadRegionLabel} TOON DEFENDER</span>
            <span>{hero.perkLabel}</span>
          </div>
          <div
            className={`ff-hero-grid ${isSixRoster ? "is-six-roster" : ""} ${
              isFiveRoster ? "is-five-roster" : ""
            }`}
            role="group"
            aria-label="Select playable Toon hero"
          >
            {theaterHeroes.map((h) => {
              const active = hero.id === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  aria-pressed={active}
                  className={`ff-hero-card ${active ? "is-active" : ""}`}
                  onClick={() => setSession((prev) => selectFirefightHero(config, prev, h.id))}
                >
                  <strong>{h.name}</strong>
                  <span>{h.unit}</span>
                </button>
              );
            })}
            {theater.dlcTeaser && (
              <div className="ff-hero-dlc" title={theater.dlcTeaser}>
                <strong>+ DLC &amp; Updates</strong>
                <span>Future Pacific Toons</span>
              </div>
            )}
          </div>

          <div className="ff-wave-panel">
            <div className="ff-wave-top">
              <div className="ff-wave-tabs" role="group" aria-label="Select Firefight wave">
                {theater.waves.map((w, idx) => {
                  const active = session.waveIndex === idx;
                  const cleared = session.clearedWaveNumbers.includes(w.waveNumber);
                  return (
                    <button
                      key={w.waveNumber}
                      type="button"
                      aria-pressed={active}
                      className={`ff-wave-pill ${active ? "is-active" : ""} ${
                        cleared ? "is-cleared" : ""
                      }`}
                      onClick={() =>
                        setSession((prev) => jumpToFirefightWave(config, prev, idx))
                      }
                    >
                      WAVE {w.waveNumber}
                    </button>
                  );
                })}
              </div>

              <div className="ff-wave-actions">
                <button
                  type="button"
                  className="ff-action-btn is-primary"
                  onClick={() => setSession((prev) => completeCurrentWave(config, prev))}
                >
                  <Swords className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>
                    {session.waveIndex < theater.waves.length - 1
                      ? `CLEAR WAVE ${wave.waveNumber} (+${wave.rewardCredits} REQ)`
                      : `REPEL FINALE (+${wave.rewardCredits} REQ)`}
                  </span>
                </button>
                <button
                  type="button"
                  className="ff-action-btn"
                  aria-label="Reset Firefight simulation"
                  onClick={() => setSession(createFirefightSession(config, theater.id))}
                >
                  <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>RESET</span>
                </button>
              </div>
            </div>

            <div className="ff-wave-brief">
              <div className="ff-wave-title-row">
                <strong>
                  WAVE 0{wave.waveNumber} · {wave.title}
                </strong>
                <span>{wave.threatsLabel}</span>
              </div>
              <p>{wave.summary}</p>
            </div>

            <div className="ff-threat-lanes" aria-label="Wave threat vs squad defense lanes">
              <div className="ff-lane-legend">
                <span>LANE PRESSURE VS. SQUAD COVERAGE</span>
                <span className="ff-legend-keys">
                  <i className="is-threat" /> ENEMY THREAT
                  <i className="is-defense" /> SQUAD DEFENSE
                </span>
              </div>
              {lanes.map((lane) => {
                const covered = lane.defense >= lane.threat;
                return (
                  <div className="ff-lane-row" key={lane.id}>
                    <div className="ff-lane-head">
                      <b>{lane.label}</b>
                      <span className={covered ? "is-ok" : "is-warn"}>
                        THREAT {lane.threat} · DEFENSE {lane.defense}{" "}
                        {covered ? "· COVERED" : "· REINFORCE"}
                      </span>
                    </div>
                    <div className="ff-lane-bars">
                      <div
                        className="ff-bar-threat"
                        style={{ width: `${Math.min(100, lane.threat)}%` }}
                      />
                      <div
                        className={`ff-bar-defense ${covered ? "is-covered" : ""}`}
                        style={{ width: `${Math.min(100, lane.defense)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Intermission Requisition Bay */}
        <section
          className="ff-req-col"
          aria-label="Firefight Intermission Requisition Bay"
        >
          <div className="ff-req-header">
            <div>
              <span className="ff-req-kicker">HALO FIREFIGHT INTERMISSION LOOP</span>
              <h3>Requisition Bay &amp; Toon Power-Ups</h3>
            </div>
            <div className="ff-req-balance">
              <span>REQ CREDITS</span>
              <b>{session.credits}</b>
            </div>
          </div>

          <div className="ff-phase-bar">
            <button
              type="button"
              aria-pressed={session.phase === "combat"}
              className={`ff-phase-btn ${session.phase === "combat" ? "is-active" : ""}`}
              onClick={() => setSession((prev) => setFirefightPhase(prev, "combat"))}
            >
              ACTIVE WAVE COMBAT
            </button>
            <button
              type="button"
              aria-pressed={session.phase === "intermission"}
              className={`ff-phase-btn is-intermission ${
                session.phase === "intermission" ? "is-active" : ""
              }`}
              onClick={() =>
                setSession((prev) => setFirefightPhase(prev, "intermission"))
              }
            >
              INTERMISSION REQUISITION DROP
            </button>
          </div>

          <div className="ff-req-groups">
            <div className="ff-req-group">
              <div className="ff-req-group-head">
                <Shield className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>PERIOD WEAPONS &amp; SUPPORT REQUISITIONS</span>
              </div>
              <div className="ff-req-list">
                {weaponItems.map((item) => {
                  const equipped = session.equippedIds.includes(item.id);
                  const affordable = session.credits >= item.cost;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={equipped}
                      disabled={!equipped && !affordable}
                      className={`ff-req-card ${equipped ? "is-equipped" : ""}`}
                      onClick={() => handleToggleRequisition(item.id)}
                    >
                      <div className="ff-req-card-top">
                        <strong>{item.name}</strong>
                        <span>{equipped ? "EQUIPPED · REFUND" : `${item.cost} REQ`}</span>
                      </div>
                      <p>{item.effectText}</p>
                      <div className="ff-req-boost">{formatBoost(item.boost)}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ff-req-group">
              <div className="ff-req-group-head">
                <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>TOON TURN-THE-TIDE POWER-UPS</span>
              </div>
              <div className="ff-req-list">
                {toonItems.map((item) => {
                  const equipped = session.equippedIds.includes(item.id);
                  const affordable = session.credits >= item.cost;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={equipped}
                      disabled={!equipped && !affordable}
                      className={`ff-req-card is-toon ${equipped ? "is-equipped" : ""}`}
                      onClick={() => handleToggleRequisition(item.id)}
                    >
                      <div className="ff-req-card-top">
                        <strong>{item.name}</strong>
                        <span>{equipped ? "ACTIVE · REFUND" : `${item.cost} REQ`}</span>
                      </div>
                      <p>{item.effectText}</p>
                      <div className="ff-req-boost">{formatBoost(item.boost)}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="ff-req-footnote">
            {session.phase === "intermission"
              ? `Intermission open — spend earned REQ or click equipped cards to refund. (${session.equippedIds.length} active)`
              : "Click Clear Wave to earn REQ for Intermission, or click any affordable item to open Intermission Requisition."}
          </p>
        </section>
      </div>
      )}

      {slideBadge}
    </article>
  );
}
