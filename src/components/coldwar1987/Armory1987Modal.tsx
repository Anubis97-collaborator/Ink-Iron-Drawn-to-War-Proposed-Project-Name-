import { useEffect, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { DECK_1987_ASSETS } from "../../data/coldWar1987";

type Armory1987PlateId = "nvg-shader" | "m16a2" | "f117-stealth" | "aegis-vls";

interface PinSpec {
  id: string;
  num: string;
  x: number;
  y: number;
  title: string;
  detail: string;
}

interface PlateSpec {
  id: Armory1987PlateId;
  tabLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  src?: string;
  beforeLabel: string;
  afterLabel: string;
  pins: PinSpec[];
}

const PLATES: Record<Armory1987PlateId, PlateSpec> = {
  "nvg-shader": {
    id: "nvg-shader",
    tabLabel: "2.5D NVG & RIM SHADER",
    kicker: "SHADER PIPELINE // 1987 NIGHT OPS",
    title: "2.5D CONTACT & THERMAL / NVG SHADER",
    subtitle:
      "Slide the wipe bar to inspect flat unlit 2D cel animation versus emerald AN/PVS-7 moonlight scatter and 5.56 muzzle-flash rim light.",
    src: DECK_1987_ASSETS.shaderNvgMarines,
    beforeLabel: "UNSHADED CEL",
    afterLabel: "2.5D NVG + MUZZLE RIM",
    pins: [
      {
        id: "pasgt",
        num: "01",
        x: 34,
        y: 22,
        title: "Woodland M81 PASGT Kevlar Dome",
        detail:
          "Micro-texel Woodland camouflage wrap conforms to cartoon ear cutouts while preserving crisp hand-inked silhouettes.",
      },
      {
        id: "flash",
        num: "02",
        x: 74,
        y: 52,
        title: "5.56mm Muzzle Rim Key Light",
        detail:
          "Warm amber muzzle discharge wraps Bugs Bunny's gloves and receiver walls in real time against dark concrete.",
      },
      {
        id: "nvg",
        num: "03",
        x: 84,
        y: 28,
        title: "AN/PVS-7 Moonlight Bloom & Rain Sheen",
        detail:
          "Emerald phosphorus scatter and puddle ground-contact shadows anchor cel characters inside a late-2000s tactical engine.",
      },
    ],
  },
  m16a2: {
    id: "m16a2",
    tabLabel: "COLT M16A2 / CAR-15",
    kicker: "STANDARD & DELTA SMALL ARMS // 1987",
    title: "U.S. M16A2 RIFLE & CAR-15 CARBINE",
    subtitle:
      "Zero WWII anachronisms—every Ranger, Marine, and Delta operative carries authentic 1987 5.56mm rifles, 30-rd curved STANAG mags, and ribbed handguards.",
    src: DECK_1987_ASSETS.hookBerlinOps,
    beforeLabel: "BASE PLATE",
    afterLabel: "NVG CONTRAST GRADE",
    pins: [
      {
        id: "bdu",
        num: "01",
        x: 33,
        y: 58,
        title: "Woodland M81 BDU & Ranger Black Beret",
        detail:
          "Daffy Duck sports authentic 1987 75th Ranger fatigues with unit flash—shaded by sodium Berlin streetlights.",
      },
      {
        id: "nomex",
        num: "02",
        x: 61,
        y: 56,
        title: "1st SFOD-D Black Nomex Assault Rig",
        detail:
          "Wile E. Coyote wears 1987 Delta Force matte-black chest webbing and parachute leg harnesses for Berlin corridor raids.",
      },
    ],
  },
  "f117-stealth": {
    id: "f117-stealth",
    tabLabel: "F-117A & HORNET / TOMCAT",
    kicker: "BLACK PROJECT & CARRIER WINGS // 1987",
    title: "TONOPAH STEALTH & NAVY FLEET AIR",
    subtitle:
      "Faceted radar-absorbing F-117A panels (Marvin) paired with carrier-deck F/A-18 Hornet (Panchito) and variable-sweep F-14 Tomcat (Launchpad).",
    src: DECK_1987_ASSETS.heroMaritimeStealth,
    beforeLabel: "STUDIO CLEAN PASS",
    afterLabel: "COMBAT RIM & EXHAUST",
    pins: [
      {
        id: "nighthawk",
        num: "01",
        x: 37,
        y: 23,
        title: "F-117A Faceted RAM Canopy & Marvin",
        detail:
          "Still classified in real-world 1987, Marvin's Nighthawk drops into our alternate Red Storm timeline with baffled slot exhausts.",
      },
      {
        id: "hornet",
        num: "02",
        x: 68,
        y: 20,
        title: "F/A-18 Hornet Multi-Role Strike",
        detail:
          "Panchito toggles Sidewinders and Harpoons seamlessly between fleet air defense and fjord close air support.",
      },
      {
        id: "tomcat",
        num: "03",
        x: 84,
        y: 34,
        title: "F-14 Tomcat Rookie Handling (Launchpad)",
        detail:
          "Variable-sweep wings react dynamically to Launchpad's chaotic stick inputs and last-second carrier wave-offs.",
      },
    ],
  },
  "aegis-vls": {
    id: "aegis-vls",
    tabLabel: "MISSILE-AGE DESTROYER",
    kicker: "USN SURFACE COMBATANT // 1987",
    title: "MODERN MISSILE-AGE DESTROYER SYSTEMS",
    subtitle:
      "Donald Duck trades 1940s 5-inch manual turrets for SPY-1 phased-array radar, SM-2 Standard missiles, Harpoons, and 20mm Phalanx CIWS.",
    src: DECK_1987_ASSETS.heroMaritimeStealth,
    beforeLabel: "SEA STATE RAW",
    afterLabel: "VLS PLUME LIGHTING",
    pins: [
      {
        id: "vls",
        num: "01",
        x: 24,
        y: 44,
        title: "Standard Missile & Tomahawk Ignition",
        detail:
          "Amber rocket plumes cast dynamic warm bounce light across the destroyer superstructure and storm swells.",
      },
      {
        id: "spy1",
        num: "02",
        x: 53,
        y: 54,
        title: "Phased-Array Bridge & Phalanx CIWS",
        detail:
          "Tracking sea-skimming Backfire bombers in real time while Donald yells damage-control orders over the 1MC.",
      },
    ],
  },
};

export function Armory1987Modal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [plateId, setPlateId] = useState<Armory1987PlateId>("nvg-shader");
  const [wipe, setWipe] = useState(64);
  const [selectedPinId, setSelectedPinId] = useState<string>("pasgt");
  const [showPins, setShowPins] = useState(true);

  const plate = PLATES[plateId];
  const selectedPin =
    plate.pins.find((p) => p.id === selectedPinId) ?? plate.pins[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="armory-modal deck-1987-modal"
      role="dialog"
      aria-modal="true"
      aria-label="1987 Cold War Ordnance and Shader Lab"
    >
      <div className="cw87-armory-shell">
        <header className="cw87-armory-head">
          <div>
            <span>{plate.kicker}</span>
            <h3>{plate.title}</h3>
            <p>{plate.subtitle}</p>
          </div>
          <div className="cw87-armory-actions">
            <button
              type="button"
              className="armory-action-btn"
              onClick={() => setShowPins((s) => !s)}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showPins ? "HIDE PINS" : "SHOW PINS"}</span>
            </button>
            <button
              type="button"
              className="armory-close-btn"
              onClick={onClose}
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>CLOSE LAB (ESC)</span>
            </button>
          </div>
        </header>

        <div className="cw87-armory-stage">
          <div className="cw87-armory-canvas">
            {plate.src && (
              <>
                <img
                  src={plate.src}
                  alt={plate.title}
                  referrerPolicy="no-referrer"
                  className="cw87-armory-img cw87-armory-img-base"
                />
                <div
                  className="cw87-armory-wipe-layer"
                  style={{ clipPath: `inset(0 ${100 - wipe}% 0 0)` }}
                >
                  <img
                    src={plate.src}
                    alt={`${plate.title} unshaded comparison`}
                    referrerPolicy="no-referrer"
                    className="cw87-armory-img cw87-armory-img-raw"
                  />
                </div>
                <div className="cw87-wipe-divider" style={{ left: `${wipe}%` }}>
                  <span>{wipe}%</span>
                </div>
              </>
            )}

            <span className="cw87-tag-left">{plate.beforeLabel}</span>
            <span className="cw87-tag-right">{plate.afterLabel}</span>

            {showPins &&
              plate.pins.map((pin) => {
                const active = selectedPin?.id === pin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    className={`cw87-pin-btn ${active ? "is-active" : ""}`}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    onClick={() => setSelectedPinId(pin.id)}
                    aria-label={`Inspect ${pin.title}`}
                  >
                    {pin.num}
                  </button>
                );
              })}
          </div>

          <aside className="cw87-armory-sidebar">
            <div className="cw87-armory-slider-box">
              <label htmlFor="cw87-wipe-range">
                <span>SHADER WIPE COMPARISON</span>
                <b>{wipe}%</b>
              </label>
              <input
                id="cw87-wipe-range"
                type="range"
                min={5}
                max={95}
                value={wipe}
                onChange={(e) => setWipe(Number(e.target.value))}
              />
            </div>

            {selectedPin && (
              <div className="cw87-armory-callout">
                <span>CALLOUT // {selectedPin.num}</span>
                <h4>{selectedPin.title}</h4>
                <p>{selectedPin.detail}</p>
              </div>
            )}

            <div className="cw87-armory-tabs" role="tablist" aria-label="1987 Armory plates">
              {(Object.keys(PLATES) as Armory1987PlateId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={plateId === id}
                  className={plateId === id ? "active" : ""}
                  onClick={() => {
                    setPlateId(id);
                    setSelectedPinId(PLATES[id].pins[0].id);
                  }}
                >
                  {PLATES[id].tabLabel}
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
