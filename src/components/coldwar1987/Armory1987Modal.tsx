import { useEffect, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { DECK_1987_ASSETS } from "../../data/coldWar1987";

type Armory1987PlateId = "nvg-shader" | "armor-evol" | "a10-warthog" | "cas-apache" | "seal-asw";

interface PinSpec {
  id: string;
  num: string;
  x: number;
  y: number;
  title: string;
  detail: string;
}

interface PlateVariant {
  id: "day" | "nvg";
  label: string;
  src: string;
  beforeLabel: string;
  afterLabel: string;
  subtitle: string;
  pinTitle: string;
  pinDetail: string;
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
  portrait?: boolean;
  variants?: PlateVariant[];
  pins: PinSpec[];
}

const PLATES: Record<Armory1987PlateId, PlateSpec> = {
  "nvg-shader": {
    id: "nvg-shader",
    tabLabel: "2.5D NVG & RIM SHADER",
    kicker: "SHADER PIPELINE // 1987–1989 NIGHT OPS",
    title: "2.5D CONTACT & THERMAL / NVG SHADER",
    subtitle:
      "Slide the wipe bar to inspect flat unlit 2D cel animation versus emerald AN/PVS-7 moonlight scatter and 5.56mm muzzle-flash rim light.",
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
          "Micro-texel Woodland camouflage wrap conforms to Bugs Bunny's ear cutouts while preserving crisp hand-inked silhouettes.",
      },
      {
        id: "flash",
        num: "02",
        x: 74,
        y: 52,
        title: "5.56mm Muzzle Rim Key Light",
        detail:
          "Warm amber muzzle discharge wraps Bugs Bunny's gloves and receiver walls in real time across Crimean and Cuban bunkers.",
      },
      {
        id: "nvg",
        num: "03",
        x: 84,
        y: 28,
        title: "AN/PVS-7 Moonlight Bloom & Rain Sheen",
        detail:
          "Emerald phosphorus scatter and puddle ground-contact shadows anchor cel infantry inside a modern tactical engine.",
      },
    ],
  },
  "armor-evol": {
    id: "armor-evol",
    tabLabel: "2ND ARMD · M60A3 → M1A1",
    kicker: "PART I · 2ND ARMORED & 8TH ID MECH",
    title: "2ND ARMORED M60A3 TTS TO LATE-80S M1A1 ABRAMS",
    subtitle:
      "Track Sgt. Goofy's hardware arc from 1987 German M60A3 defense to late-stage M1A1 Abrams variants alongside Mortimer's 8th ID mechanized squads.",
    src: DECK_1987_ASSETS.goofyAbrams1stCav,
    beforeLabel: "1987 M60A3 BASE",
    afterLabel: "1988–89 M1A1 THERMAL",
    pins: [
      {
        id: "turret",
        num: "01",
        x: 42,
        y: 44,
        title: "120mm M256 Smoothbore & Chobham",
        detail:
          "Replaces early-war 105mm gunnery mid-campaign in Czechoslovakia and Hungary to defeat late-Soviet explosive reactive armor.",
      },
      {
        id: "mech",
        num: "02",
        x: 72,
        y: 64,
        title: "8th ID M113 & Bradley Dismount Coordination",
        detail:
          "Mortimer's 8th Infantry Division mechanized squads clear anti-tank teams in Poland and Baltic towns while Goofy locks retreating T-80Us.",
      },
    ],
  },
  "a10-warthog": {
    id: "a10-warthog",
    tabLabel: "354TH FS · A-10A",
    kicker: "PART I · 354TH FIGHTER SQUADRON (BULLDOGS)",
    title: "CAPT. PORKY PIG · 354TH FS A-10A WARTHOG",
    subtitle:
      "Inspect European-One woodland camouflage, Capt. Porky Pig inside the bubble canopy, and dynamic 30mm GAU-8 Avenger muzzle illumination over German Autobahn armor.",
    src: DECK_1987_ASSETS.porkyA10Warthog,
    beforeLabel: "UNSHADED CEL",
    afterLabel: "GAU-8 + RIM LIGHTING",
    pins: [
      {
        id: "gau8",
        num: "01",
        x: 24,
        y: 78,
        title: "30mm GAU-8/A Avenger Burst",
        detail:
          "Seven-barrel rotary cannon firing depleted-uranium rounds casts warm amber rim glow onto snowy Bavarian pines and retreating Soviet T-72s.",
      },
      {
        id: "cockpit",
        num: "02",
        x: 47,
        y: 31,
        title: "Capt. Porky Pig Cockpit Rig",
        detail:
          "Classic cel-animated Porky Pig sits inside the A-10A bubble canopy in a 1980s USAF olive HGU-55/P helmet and oxygen gear calling close air support.",
      },
      {
        id: "euroone",
        num: "03",
        x: 74,
        y: 34,
        title: "European-One Woodland Airframe",
        detail:
          "Authentic dark green woodland camouflage, twin high-mounted TF34 turbofans, twin tails, and underwing AGM-65D Mavericks matched from archival USAF airframes.",
      },
    ],
  },
  "cas-apache": {
    id: "cas-apache",
    tabLabel: "1-6 CAV · AH-64A",
    kicker: "PART I · 1-6 CAVALRY APACHE & 354TH FS",
    title: "1-6 CAVALRY AH-64A APACHE & WARTHOG CAS",
    subtitle:
      "First permanently stationed AH-64 unit in Germany: inspect Elmer Fudd's emerald IHADSS targeting monocle and twin Hellfire launches paired with Porky's 354th FS Warthogs.",
    src: DECK_1987_ASSETS.elmerApacheGermany,
    beforeLabel: "CLEAN CEL COCKPIT",
    afterLabel: "IHADSS + HELLFIRE PLUME",
    pins: [
      {
        id: "ihadss",
        num: "01",
        x: 74,
        y: 44,
        title: "IHADSS Thermal Helmet Monocle",
        detail:
          "Real-time green phosphor targeting rim-lights Elmer Fudd inside the AH-64A canopy while flying nap-of-the-earth over Bavarian pines.",
      },
      {
        id: "hellfire",
        num: "02",
        x: 34,
        y: 46,
        title: "AGM-114 Hellfire Tank Hunt Plumes",
        detail:
          "Dynamic exhaust light illuminates falling snow and armored Soviet T-72 columns as 1-6 Cavalry and 354th FS Warthogs coordinate gun runs.",
      },
    ],
  },
  "seal-asw": {
    id: "seal-asw",
    tabLabel: "SEAL TEAM 1 · NSWG-1",
    kicker: "PART II · SEAL TEAM 1 FLIGHT DECK COMPOSITE",
    title: "SEAL TEAM 1 SOLO TOON INTEGRATION & OPTICS",
    subtitle:
      "Pre-Darkwing Drake Mallard appears as the lone cartoon duck aboard a 1980s US Navy SH-60 Seahawk flight deck—toggle between clear brow goggles and dusk AN/PVS-5 night vision.",
    src: DECK_1987_ASSETS.drakeSeal1Vbss,
    beforeLabel: "OVERCAST RAW",
    afterLabel: "35MM FILM + BRIM SHADOW",
    portrait: true,
    variants: [
      {
        id: "day",
        label: "DAY · BROW GOGGLES",
        src: DECK_1987_ASSETS.drakeSeal1Vbss,
        beforeLabel: "OVERCAST RAW",
        afterLabel: "35MM FILM + BRIM SHADOW",
        subtitle:
          "Daytime overcast deck pass with clear tactical goggles strapped on his boonie hat brow, deeper brim shadow, and sharp classic smirk.",
        pinTitle: "1980s Boonie Hat · Clear Brow Goggles",
        pinDetail:
          "Clear dust goggles sit pushed up on the olive boonie hat crown above a deeper brim shadow, framing wide cheek tufts, narrow heavy-lidded eyes, and a sharp smirk.",
      },
      {
        id: "nvg",
        label: "NVG · AN/PVS-5",
        src: DECK_1987_ASSETS.drakeSeal1Nvg,
        beforeLabel: "DUSK BASE",
        afterLabel: "AN/PVS-5 PHOSPHOR GLOW",
        subtitle:
          "Dusk night-ops deck with twin-tube matte-black AN/PVS-5 binocular goggles pulled down and emerald phosphor light spilling across his bill and cheeks.",
        pinTitle: "AN/PVS-5 Night-Vision Binoculars",
        pinDetail:
          "Twin-tube 1980s AN/PVS-5 goggles strapped over the olive boonie hat emit soft emerald phosphor light across Drake's bill ridge and white cheek tufts under dusk mast lamps.",
      },
    ],
    pins: [
      {
        id: "boonie",
        num: "01",
        x: 68,
        y: 46,
        title: "1980s Boonie Hat · Clear Brow Goggles",
        detail:
          "Clear dust goggles sit pushed up on the olive boonie hat crown above a deeper brim shadow, framing wide cheek tufts, narrow heavy-lidded eyes, and a sharp smirk.",
      },
      {
        id: "deck",
        num: "02",
        x: 52,
        y: 79,
        title: "Deck Contact Shadows & Webbed Feet",
        detail:
          "Orange webbed feet and white duck tail feathers rest directly on the wet non-skid carrier deck with cool ambient shadows matching the parked SH-60 Seahawk.",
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
  const [opticMode, setOpticMode] = useState<"day" | "nvg">("day");
  const [wipe, setWipe] = useState(64);
  const [selectedPinId, setSelectedPinId] = useState<string>("pasgt");
  const [showPins, setShowPins] = useState(true);

  const plate = PLATES[plateId];
  const activeVariant = plate.variants?.find((v) => v.id === opticMode) ?? plate.variants?.[0];
  const activeSrc = activeVariant?.src ?? plate.src;
  const activeBeforeLabel = activeVariant?.beforeLabel ?? plate.beforeLabel;
  const activeAfterLabel = activeVariant?.afterLabel ?? plate.afterLabel;
  const activeSubtitle = activeVariant?.subtitle ?? plate.subtitle;
  const rawSelectedPin =
    plate.pins.find((p) => p.id === selectedPinId) ?? plate.pins[0];
  const selectedPin =
    rawSelectedPin && activeVariant && rawSelectedPin.id === "boonie"
      ? {
          ...rawSelectedPin,
          title: activeVariant.pinTitle,
          detail: activeVariant.pinDetail,
        }
      : rawSelectedPin;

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
      aria-label="1987–1989 Cold War Ordnance and Shader Lab"
    >
      <div className="cw87-armory-shell">
        <header className="cw87-armory-head">
          <div>
            <span>{plate.kicker}</span>
            <h3>{plate.title}</h3>
            <p>{activeSubtitle}</p>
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
            {activeSrc && (
              <>
                <img
                  src={activeSrc}
                  alt={plate.title}
                  referrerPolicy="no-referrer"
                  className={`cw87-armory-img cw87-armory-img-base${plate.portrait ? " is-portrait" : ""}`}
                />
                <div
                  className="cw87-armory-wipe-layer"
                  style={{ clipPath: `inset(0 ${100 - wipe}% 0 0)` }}
                >
                  <img
                    src={activeSrc}
                    alt={`${plate.title} unshaded comparison`}
                    referrerPolicy="no-referrer"
                    className={`cw87-armory-img cw87-armory-img-raw${plate.portrait ? " is-portrait" : ""}`}
                  />
                </div>
                <div className="cw87-wipe-divider" style={{ left: `${wipe}%` }}>
                  <span>{wipe}%</span>
                </div>
              </>
            )}

            <span className="cw87-tag-left">{activeBeforeLabel}</span>
            <span className="cw87-tag-right">{activeAfterLabel}</span>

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
            {plate.variants && plate.variants.length > 1 && (
              <div
                className="cw87-optic-toggle is-stacked"
                role="group"
                aria-label="Toggle goggles and night-vision mode"
              >
                {plate.variants.map((variant) => {
                  const isSelected = activeVariant?.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      aria-pressed={isSelected}
                      className={`cw87-optic-btn ${
                        variant.id === "nvg" ? "is-nvg" : "is-day"
                      } ${isSelected ? "is-active" : ""}`}
                      onClick={() => setOpticMode(variant.id)}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            )}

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
                <span>CALLOUT · {selectedPin.num}</span>
                <h4>{selectedPin.title}</h4>
                <p>{selectedPin.detail}</p>
              </div>
            )}

            <div className="cw87-armory-tabs" role="tablist" aria-label="1987 Duology Armory plates">
              {(Object.keys(PLATES) as Armory1987PlateId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={plateId === id}
                  className={plateId === id ? "active" : ""}
                  onClick={() => {
                    setPlateId(id);
                    setOpticMode("day");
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
