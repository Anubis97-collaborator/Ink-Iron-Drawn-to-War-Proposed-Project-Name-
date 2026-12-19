import { useState } from "react";
import { ChevronLeft, ChevronRight, Clapperboard, Crosshair, Music } from "lucide-react";
import {
  CABALLEROS_MISSIONS,
  CABALLEROS_SIDE_CAMPAIGN_META,
} from "../data/caballerosSideOps";

export function CaballerosSideOpsPanel() {
  const [missionIndex, setMissionIndex] = useState(0);
  const mission = CABALLEROS_MISSIONS[missionIndex] ?? CABALLEROS_MISSIONS[0];

  const isSaludos = mission.filmBeat.startsWith("Saludos");

  return (
    <div className="ff-layout cab-layout">
      {/* Left Column: 6-Mission Campaign Route Stepper */}
      <div className="cab-stepper-col">
        <div className="cab-banner">
          <div>
            <span className="cab-banner-kicker">{CABALLEROS_SIDE_CAMPAIGN_META.kicker}</span>
            <h3>{CABALLEROS_SIDE_CAMPAIGN_META.title}</h3>
            <p>{CABALLEROS_SIDE_CAMPAIGN_META.subtitle}</p>
          </div>
          <div className="cab-progress-badge">
            <span>MISSION</span>
            <b>
              {mission.number} / 0{CABALLEROS_MISSIONS.length}
            </b>
          </div>
        </div>

        <div className="cab-mission-list" role="group" aria-label="Select Caballeros side mission">
          {CABALLEROS_MISSIONS.map((m, idx) => {
            const active = idx === missionIndex;
            const beatShort = m.filmBeat.startsWith("Saludos")
              ? "Saludos Amigos · 1942"
              : "Three Caballeros · 1944";
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                className={`cab-mission-btn ${active ? "is-active" : ""}`}
                onClick={() => setMissionIndex(idx)}
              >
                <div className="cab-mission-btn-head">
                  <span className="cab-mission-num">{m.number}</span>
                  <span className="cab-mission-beat">{beatShort}</span>
                </div>
                <strong>“{m.title}”</strong>
                <small>{m.location}</small>
              </button>
            );
          })}
        </div>

        <div className="cab-stepper-footer">
          <span className="cab-trio-note">{CABALLEROS_SIDE_CAMPAIGN_META.trioLabel}</span>
          <div className="cab-nav-pair">
            <button
              type="button"
              className="ff-action-btn"
              disabled={missionIndex === 0}
              onClick={() => setMissionIndex((prev) => Math.max(0, prev - 1))}
            >
              <ChevronLeft className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>PREV</span>
            </button>
            <button
              type="button"
              className="ff-action-btn is-primary"
              disabled={missionIndex === CABALLEROS_MISSIONS.length - 1}
              onClick={() =>
                setMissionIndex((prev) =>
                  Math.min(CABALLEROS_MISSIONS.length - 1, prev + 1)
                )
              }
            >
              <span>NEXT</span>
              <ChevronRight className="w-3 h-3 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Active Mission Beats (Movie Callback + Historical WWII Action) */}
      <section
        className={`cab-dossier-col ${isSaludos ? "is-saludos" : "is-caballeros"}`}
        aria-label={`Mission ${mission.number}: ${mission.title} dossier`}
      >
        <div className="cab-dossier-head">
          <div>
            <div className="cab-dossier-meta">
              <span>MISSION {mission.number}</span>
              <span aria-hidden="true">·</span>
              <span>{mission.location}</span>
              <span aria-hidden="true">·</span>
              <span>{mission.filmBeat}</span>
            </div>
            <h3>“{mission.title}”</h3>
          </div>
          <div className="cab-hist-anchor">
            <span>HISTORICAL TIE</span>
            <b>{mission.historicalHook}</b>
          </div>
        </div>

        <div className="cab-beats-grid">
          <div className="cab-beat-card is-movie">
            <div className="cab-beat-label">
              <Clapperboard className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>THE MOVIE CALLBACK · {mission.filmBeat.toUpperCase()}</span>
            </div>
            <p>{mission.movieCallback}</p>
          </div>

          <div className="cab-beat-card is-wwii">
            <div className="cab-beat-label">
              <Crosshair className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>THE WWII ACTION · COUNTER-INTELLIGENCE</span>
            </div>
            <p>{mission.wwiiAction}</p>
          </div>
        </div>

        <div className="cab-specs-row">
          <div className="cab-spec-cell">
            <span>PLAYABLE LEADS</span>
            <b>{mission.squad.join(" · ")}</b>
          </div>
          <div className="cab-spec-cell">
            <span>AXIS OBJECTIVE</span>
            <b>{mission.axisTarget}</b>
          </div>
        </div>

        <div className="cab-rhythm-bar">
          <div className="cab-rhythm-title">
            <Music className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>SIGNATURE TOON MECHANIC</span>
          </div>
          <div className="cab-rhythm-body">
            <strong>{mission.toonMechanic}</strong>
            <span>{mission.rhythmBonus}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
