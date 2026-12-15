import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Eye, EyeOff, RotateCcw, SlidersHorizontal, X } from "lucide-react";

type PlateId = "shader-bugs" | "thompson" | "helmet" | "webbing";
type WebbingView = "field-kit" | "mag-lineup";
type HelmetSwatch = "eto-steel" | "p42-green" | "p42-tan";

interface CalloutPin {
  id: string;
  num: string;
  x: number; // 0..1 normalized within rendered plate image
  y: number; // 0..1 normalized within rendered plate image
  title: string;
  detail: string;
}

interface PlateSpec {
  id: PlateId;
  tabLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  beforeSrc: string;
  afterSrc: string;
  beforeTag: string;
  afterTag: string;
  pins: CalloutPin[];
}

interface ArmoryCustomizer3DProps {
  open: boolean;
  onClose: () => void;
}

const BASE = import.meta.env.BASE_URL || "/";

const PLATES: Record<PlateId, PlateSpec> = {
  "shader-bugs": {
    id: "shader-bugs",
    tabLabel: "2.5D SHADER · BUGS M1A1",
    kicker: "SHADER PIPELINE // BEFORE & AFTER",
    title: "2.5D CONTACT SHADER & CEL INTEGRATION",
    subtitle:
      "Drag the wipe bar to compare flat 2D cel animation against warm 3200K rim lighting, contact AO, rain specular, and 1940s film grain.",
    beforeSrc: "/src/assets/images/shader_raw_cel_m1a1_fixed_1797252918899.jpg",
    afterSrc: "/src/assets/images/shader_contact_bugs_m1a1_1797252843732.jpg",
    beforeTag: "RAW 2D CEL",
    afterTag: "2.5D CONTACT SHADER",
    pins: [
      {
        id: "cel-silhouette",
        num: "01",
        x: 0.44,
        y: 0.25,
        title: "Clean 2D Ink & P42 Frogskin Integration",
        detail:
          "Hand-inked line weights stay crisp on Bugs Bunny while P42 Frogskin camo texture wraps the M1 helmet dome.",
      },
      {
        id: "rim-key",
        num: "02",
        x: 0.37,
        y: 0.44,
        title: "Directional 3200K Rim Key Light",
        detail:
          "Screen-space rim pass anchors cel-shaded limbs and fur into late-2000s World at War environmental explosions.",
      },
      {
        id: "thompson-contact",
        num: "03",
        x: 0.56,
        y: 0.62,
        title: "M1A1 Contact Shadow & Wet Specular",
        detail:
          "Receives ground-truth ambient occlusion across the walnut forend, side charging handle, and blued 30-rd stick mag.",
      },
    ],
  },
  thompson: {
    id: "thompson",
    tabLabel: "M1A1 THOMPSON (.45 ACP)",
    kicker: "ARCHIVAL ORDNANCE // FORT LEWIS MUSEUM",
    title: "U.S. M1A1 THOMPSON SUBMACHINE GUN",
    subtitle:
      "Authentic museum reference specimen. Wipe right to preview the 2.5D wartime shader grade and click numbered ordnance pins.",
    beforeSrc: `${BASE}assets/armory/m1a1_thompson.jpg`,
    afterSrc: `${BASE}assets/armory/m1a1_thompson.jpg`,
    beforeTag: "MUSEUM PLATE",
    afterTag: "2.5D COMBAT GRADE",
    pins: [
      {
        id: "rear-sight",
        num: "01",
        x: 0.39,
        y: 0.27,
        title: "Protected Rear L-Sight",
        detail:
          "Fixed aperture battle sight shielded by riveted triangular steel ears—replacing complex Lyman ladder sights for wartime speed.",
      },
      {
        id: "charging-handle",
        num: "02",
        x: 0.58,
        y: 0.34,
        title: "Side-Mounted Charging Bolt",
        detail:
          "Moved from top (1928A1) to the right receiver wall on M1/M1A1 models, keeping top sightlines unobstructed.",
      },
      {
        id: "smooth-barrel",
        num: "03",
        x: 0.84,
        y: 0.35,
        title: 'Finless 10.52" Barrel & Front Blade',
        detail:
          "Eliminated cooling fins and Cutts compensator to cut machining hours while maintaining .45 ACP stopping power.",
      },
      {
        id: "box-mag",
        num: "04",
        x: 0.62,
        y: 0.54,
        title: "30-Rd Straight Box Magazine",
        detail:
          "M1A1 receivers omit drum rails—accepting rugged 20-round and 30-round double-stack .45 ACP stick magazines only.",
      },
      {
        id: "walnut-stock",
        num: "05",
        x: 0.22,
        y: 0.43,
        title: "Bolted Walnut Stock & Kerr Sling",
        detail:
          "Permanent cross-bolted walnut buttstock paired with a mustard canvas Kerr 'No-Buckl' sling for amphibious assaults.",
      },
    ],
  },
  helmet: {
    id: "helmet",
    tabLabel: "M1 HELMET & FROGSKIN",
    kicker: "HEADGEAR // HADFIELD MANGANESE STEEL",
    title: "WWII U.S. M1 HELMET & P42 FROGSKIN COVER",
    subtitle:
      "Full steel pot + liner assembly with period chinstrap hardware. Toggle textile swatches to inspect Pacific Frogskin vs ETO olive steel.",
    beforeSrc: `${BASE}assets/armory/m1_helmet_shell.jpg`,
    afterSrc: `${BASE}assets/armory/m1_helmet_shell.jpg`,
    beforeTag: "MUSEUM POT",
    afterTag: "2.5D SHADED SHELL",
    pins: [
      {
        id: "manganese-dome",
        num: "01",
        x: 0.45,
        y: 0.25,
        title: "Deep-Drawn Hadfield Steel Dome",
        detail:
          "Single-piece 1.1mm manganese steel outer shell sprayed in matte OD olive drab mixed with crushed cork to kill glint.",
      },
      {
        id: "front-visor",
        num: "02",
        x: 0.81,
        y: 0.63,
        title: "Flared Front Visor & Stainless Rim",
        detail:
          "Pronounced front visor peak and deep rear nape drop protected the neck while shedding rain off field optics.",
      },
      {
        id: "chinstrap-bail",
        num: "03",
        x: 0.44,
        y: 0.87,
        title: "Swivel Bail & Brass J-Hook Clasp",
        detail:
          "OD web chinstrap anchored to welded rim loops—often unbuckled or hooked behind the nape during beach landings.",
      },
      {
        id: "inner-liner",
        num: "04",
        x: 0.24,
        y: 0.69,
        title: "Internal Phenolic Composite Liner",
        detail:
          "Two-part design: lightweight Westinghouse fiber liner cradling A-yoke webbing nestled cleanly inside the full steel shell.",
      },
    ],
  },
  webbing: {
    id: "webbing",
    tabLabel: "MAGAZINES & WEBBING",
    kicker: "FIELD KIT // SAINTE-MÈRE-ÉGLISE & ORDNANCE",
    title: ".45 ACP MAGAZINES & COMBAT WEBBING",
    subtitle:
      "Compare Normandy M1A1 field webbing pouches against 20-round, 30-round, and 1928A1 50-round drum assemblies.",
    beforeSrc: `${BASE}assets/armory/m1a1_airborne_kit.jpg`,
    afterSrc: `${BASE}assets/armory/m1a1_airborne_kit.jpg`,
    beforeTag: "MUSEUM KIT",
    afterTag: "2.5D SHADED KIT",
    pins: [
      {
        id: "five-cell-pouch",
        num: "01",
        x: 0.14,
        y: 0.64,
        title: "3-Cell / 5-Cell OD Thompson Mag Pouch",
        detail:
          "Heavy khaki/OD#3 duck canvas pockets with Lift-the-Dot brass snaps strapped directly onto the M1936 pistol belt.",
      },
      {
        id: "spare-sticks",
        num: "02",
        x: 0.34,
        y: 0.34,
        title: "Blued & Parkerized 30-Rd / 20-Rd Sticks",
        detail:
          "Soldiers frequently taped two 30-round sticks inverted ('jungle style') for rapid combat reloads under fire.",
      },
      {
        id: "thompson-frame",
        num: "03",
        x: 0.56,
        y: 0.47,
        title: "Normandy Airborne M1A1 Specimen",
        detail:
          "Milled lower frame, paddle safety/fire selector levers, and front-mounted sling swivel preserved at Sainte-Mère-Église.",
      },
    ],
  },
};

const WEBBING_SUBVIEWS: Record<
  WebbingView,
  { src: string; subtitle: string; pins: CalloutPin[] }
> = {
  "field-kit": {
    src: `${BASE}assets/armory/m1a1_airborne_kit.jpg`,
    subtitle:
      "Normandy Airborne Museum display pairing an M1A1 Thompson with canvas 30-rd magazine pouches, .45 ammo boxes, and M1936 webbing.",
    pins: PLATES.webbing.pins,
  },
  "mag-lineup": {
    src: `${BASE}assets/armory/thompson_mags.jpg`,
    subtitle:
      "Side-by-side .45 ACP feed comparison: 1928A1 50-round Type L drum (top, incompatible with M1A1) vs 30-rd and 20-rd straight sticks (bottom right).",
    pins: [
      {
        id: "drum-50",
        num: "01",
        x: 0.25,
        y: 0.27,
        title: "50-Round Type 'L' Drum (1928A1 Only)",
        detail:
          "Clockwork spring drum carrying 50 .45 ACP rounds—heavy, noisy while running, and incompatible with the simplified M1A1 receiver.",
      },
      {
        id: "stick-30",
        num: "02",
        x: 0.70,
        y: 0.66,
        title: "30-Round Straight Stick (1942–45 Std)",
        detail:
          "Primary infantry & USMC issue box magazine—quieter, faster to load in mud, and lighter inside 5-cell belt pouches.",
      },
      {
        id: "stick-20",
        num: "03",
        x: 0.74,
        y: 0.82,
        title: "20-Round Compact Box (Early Issue)",
        detail:
          "Shorter stick prized by paratroopers and vehicle crews when firing prone from shallow foxholes or landing craft.",
      },
    ],
  },
};

export function ArmoryCustomizer3D({ open, onClose }: ArmoryCustomizer3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const topbarRef = useRef<HTMLElement | null>(null);
  const dockWrapRef = useRef<HTMLDivElement | null>(null);

  const [plateId, setPlateId] = useState<PlateId>("thompson");
  const [webbingView, setWebbingView] = useState<WebbingView>("field-kit");
  const [helmetSwatch, setHelmetSwatch] = useState<HelmetSwatch>("p42-green");
  const [wipeX, setWipeX] = useState(0.54);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showPins, setShowPins] = useState(true);
  const [activePinId, setActivePinId] = useState<string | null>("rear-sight");
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const [rimPass, setRimPass] = useState(true);
  const [rainPass, setRainPass] = useState(true);
  const [aoPass, setAoPass] = useState(true);
  const [grainPass, setGrainPass] = useState(true);

  const [loadedMap, setLoadedMap] = useState<Record<string, HTMLImageElement>>({});

  const dragModeRef = useRef<"none" | "wipe" | "pan">("none");
  const lastPtrRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const imageRectRef = useRef<{ x: number; y: number; w: number; h: number }>({
    x: 0,
    y: 0,
    w: 1,
    h: 1,
  });

  const basePlate = PLATES[plateId];
  const activeSrcBefore =
    plateId === "webbing" ? WEBBING_SUBVIEWS[webbingView].src : basePlate.beforeSrc;
  const activeSrcAfter =
    plateId === "webbing" ? WEBBING_SUBVIEWS[webbingView].src : basePlate.afterSrc;
  const activePins =
    plateId === "webbing" ? WEBBING_SUBVIEWS[webbingView].pins : basePlate.pins;
  const activeSubtitle =
    plateId === "webbing" ? WEBBING_SUBVIEWS[webbingView].subtitle : basePlate.subtitle;
  const activePin = activePins.find((p) => p.id === activePinId) ?? activePins[0] ?? null;

  useEffect(() => {
    setActivePinId(activePins[0]?.id ?? null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setWipeX(plateId === "shader-bugs" ? 0.5 : 0.58);
  }, [plateId, webbingView]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const urls = new Set<string>([
      activeSrcBefore,
      activeSrcAfter,
      `${BASE}assets/armory/frogskin_swatch.jpg`,
    ]);
    urls.forEach((src) => {
      if (loadedMap[src]) return;
      const img = new Image();
      img.onload = () => {
        setLoadedMap((prev) => ({ ...prev, [src]: img }));
      };
      img.src = src;
    });
  }, [open, activeSrcBefore, activeSrcAfter, loadedMap]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const drawFrame = (timeMs: number) => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(320, Math.floor(rect.width));
      const ch = Math.max(240, Math.floor(rect.height));

      if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
        canvas.width = cw * dpr;
        canvas.height = ch * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Studio drafting table background
      const bgGrad = ctx.createRadialGradient(cw * 0.5, ch * 0.45, 40, cw * 0.5, ch * 0.5, cw * 0.72);
      bgGrad.addColorStop(0, "#23271e");
      bgGrad.addColorStop(0.65, "#151812");
      bgGrad.addColorStop(1, "#0d0f0b");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cw, ch);

      // Subtle architectural drafting grid
      ctx.strokeStyle = "rgba(182, 173, 138, 0.055)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < cw; gx += 44) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, ch);
        ctx.stroke();
      }
      for (let gy = 0; gy < ch; gy += 44) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(cw, gy);
        ctx.stroke();
      }

      const imgBefore = loadedMap[activeSrcBefore];
      const imgAfter = loadedMap[activeSrcAfter];
      const swatchImg = loadedMap[`${BASE}assets/armory/frogskin_swatch.jpg`];

      if (!imgBefore || !imgAfter) {
        ctx.fillStyle = "#cfc6aa";
        ctx.font = "700 12px monospace";
        ctx.textAlign = "center";
        ctx.fillText("LOADING ARCHIVAL PLATE...", cw / 2, ch / 2);
        return;
      }

      // Dynamically reserve space for topbar & bottom dock across phone, iPad, and desktop
      const topH = topbarRef.current?.offsetHeight ?? 84;
      const dockH = dockWrapRef.current?.offsetHeight ?? (dockCollapsed ? 96 : 228);
      const topReserve = topH + 20;
      const bottomReserve = dockH + 22;
      const sidePad = cw < 640 ? 20 : 64;
      const availW = Math.max(200, cw - sidePad);
      const availH = Math.max(150, ch - topReserve - bottomReserve);
      const imgAspect = imgBefore.naturalWidth / Math.max(1, imgBefore.naturalHeight);

      let baseW = availW;
      let baseH = baseW / imgAspect;
      if (baseH > availH) {
        baseH = availH;
        baseW = baseH * imgAspect;
      }

      const drawW = baseW * zoom;
      const drawH = baseH * zoom;
      const drawX = cw * 0.5 - drawW * 0.5 + pan.x;
      const drawY = topReserve + (availH - drawH) * 0.5 + pan.y;

      imageRectRef.current = { x: drawX, y: drawY, w: drawW, h: drawH };

      // Plate drop shadow + outer ordnance frame
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.65)";
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 12;
      ctx.fillStyle = "#10120e";
      ctx.fillRect(drawX - 4, drawY - 4, drawW + 8, drawH + 8);
      ctx.restore();

      const splitPx = Math.max(drawX, Math.min(drawX + drawW, cw * wipeX));

      // LEFT SIDE: Clean Before / Raw Reference Plate
      ctx.save();
      ctx.beginPath();
      ctx.rect(drawX, drawY, Math.max(0, splitPx - drawX), drawH);
      ctx.clip();
      ctx.drawImage(imgBefore, drawX, drawY, drawW, drawH);
      ctx.restore();

      // RIGHT SIDE: 2.5D Contact Shader Composite
      ctx.save();
      ctx.beginPath();
      ctx.rect(splitPx, drawY, Math.max(0, drawX + drawW - splitPx), drawH);
      ctx.clip();

      if (plateId === "shader-bugs") {
        ctx.filter = aoPass ? "contrast(1.06) saturate(1.04)" : "none";
        ctx.drawImage(imgAfter, drawX, drawY, drawW, drawH);
        ctx.filter = "none";
      } else {
        const contrast = aoPass ? 1.15 : 1.03;
        const sat = rimPass ? 0.88 : 0.78;
        ctx.filter = `contrast(${contrast}) saturate(${sat}) brightness(0.95)`;
        ctx.drawImage(imgAfter, drawX, drawY, drawW, drawH);
        ctx.filter = "none";
      }

      // 3200K Directional Rim Key Light Pass
      if (rimPass) {
        const rimGrad = ctx.createLinearGradient(drawX, drawY, drawX + drawW, drawY + drawH);
        rimGrad.addColorStop(0, "rgba(255, 174, 96, 0.22)");
        rimGrad.addColorStop(0.35, "rgba(255, 146, 70, 0.06)");
        rimGrad.addColorStop(1, "rgba(22, 34, 42, 0.28)");
        ctx.globalCompositeOperation = "soft-light";
        ctx.fillStyle = rimGrad;
        ctx.fillRect(drawX, drawY, drawW, drawH);
        ctx.globalCompositeOperation = "source-over";
      }

      // Contact AO Crevice Vignette Pass
      if (aoPass) {
        const aoGrad = ctx.createRadialGradient(
          drawX + drawW * 0.5,
          drawY + drawH * 0.5,
          Math.min(drawW, drawH) * 0.24,
          drawX + drawW * 0.5,
          drawY + drawH * 0.5,
          Math.max(drawW, drawH) * 0.68
        );
        aoGrad.addColorStop(0, "rgba(0,0,0,0)");
        aoGrad.addColorStop(1, "rgba(7, 9, 7, 0.48)");
        ctx.fillStyle = aoGrad;
        ctx.fillRect(drawX, drawY, drawW, drawH);
      }

      // Wet Rain & Specular Streak Pass
      if (rainPass) {
        ctx.strokeStyle = "rgba(225, 236, 244, 0.24)";
        ctx.lineWidth = 1.15;
        const tick = (timeMs * 0.045) % 180;
        for (let i = 0; i < 38; i++) {
          const rx = drawX + (((i * 97 + 19) % 100) / 100) * drawW;
          const ry = drawY + (((i * 53 + tick) % 100) / 100) * drawH;
          const len = 14 + (i % 4) * 7;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 4, ry + len);
          ctx.stroke();
        }
      }

      // 35mm Celluloid Optical Grain Pass
      if (grainPass) {
        const phase = Math.floor(timeMs / 90);
        for (let g = 0; g < 160; g++) {
          const gx = drawX + (((g * 173 + phase * 31) % 251) / 251) * drawW;
          const gy = drawY + (((g * 119 + phase * 17) % 199) / 199) * drawH;
          ctx.fillStyle = g % 2 === 0 ? "rgba(246, 238, 210, 0.14)" : "rgba(12, 14, 10, 0.18)";
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      ctx.restore();

      // Frogskin Swatch Reference Card on Helmet Plate when selected
      if (plateId === "helmet" && helmetSwatch !== "eto-steel" && swatchImg) {
        const swatchLabel =
          helmetSwatch === "p42-green"
            ? "P42 FROGSKIN · JUNGLE"
            : "P42 FROGSKIN · BEACH TAN";
        ctx.save();
        ctx.font = cw < 560 ? "700 8px monospace" : "700 9px monospace";
        const labelW = Math.ceil(ctx.measureText(swatchLabel).width);
        const pad = 6;
        const targetImgW = Math.min(136, Math.max(88, drawW * 0.25));
        const boxW = Math.min(drawW - 20, Math.max(targetImgW + pad * 2, labelW + pad * 2 + 4));
        const swW = Math.max(40, boxW - pad * 2);
        const swH = Math.round(swW * 0.56);
        const boxH = swH + pad * 2 + 16;
        const swX = drawX + 10;
        const swY = drawY + 10;

        ctx.fillStyle = "rgba(14, 16, 12, 0.94)";
        ctx.fillRect(swX, swY, boxW, boxH);
        ctx.strokeStyle = "#8f835d";
        ctx.lineWidth = 1;
        ctx.strokeRect(swX, swY, boxW, boxH);

        ctx.beginPath();
        ctx.rect(swX + 1, swY + 1, boxW - 2, boxH - 2);
        ctx.clip();

        if (helmetSwatch === "p42-tan") {
          ctx.filter = "sepia(0.55) hue-rotate(-18deg) saturate(1.1) brightness(1.08)";
        }
        ctx.drawImage(swatchImg, swX + pad, swY + pad, swW, swH);
        ctx.filter = "none";

        ctx.fillStyle = "#e6dcc0";
        ctx.textAlign = "left";
        ctx.fillText(swatchLabel, swX + pad, swY + pad + swH + 12, swW);
        ctx.restore();
      }

      // Plate Border
      ctx.strokeStyle = "#5c5f4e";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(drawX, drawY, drawW, drawH);

      // Before / After Tag Badges inside Plate
      const drawBadge = (text: string, bx: number, by: number, accent: boolean) => {
        ctx.font = "700 10px monospace";
        const tw = ctx.measureText(text).width + 16;
        ctx.fillStyle = accent ? "rgba(164, 69, 47, 0.92)" : "rgba(18, 21, 16, 0.9)";
        ctx.fillRect(bx, by, tw, 22);
        ctx.strokeStyle = accent ? "#e06548" : "#686b59";
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, by, tw, 22);
        ctx.fillStyle = "#f5eed9";
        ctx.textAlign = "left";
        ctx.fillText(text, bx + 8, by + 14.5);
      };

      if (splitPx - drawX > 110) {
        drawBadge(basePlate.beforeTag, drawX + 12, drawY + drawH - 34, false);
      }
      if (drawX + drawW - splitPx > 140) {
        const label = basePlate.afterTag;
        ctx.font = "700 10px monospace";
        const tw = ctx.measureText(label).width + 16;
        drawBadge(label, drawX + drawW - tw - 12, drawY + drawH - 34, true);
      }

      // Wipe Divider Line & Handle
      if (splitPx >= drawX && splitPx <= drawX + drawW) {
        ctx.strokeStyle = "#d4a656";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(splitPx, drawY);
        ctx.lineTo(splitPx, drawY + drawH);
        ctx.stroke();

        const handleY = drawY + drawH * 0.5;
        ctx.fillStyle = "#181b14";
        ctx.beginPath();
        ctx.arc(splitPx, handleY, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#d4a656";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#f3e8c8";
        ctx.font = "700 11px monospace";
        ctx.textAlign = "center";
        ctx.fillText("◀▶", splitPx, handleY + 4);
      }

      // Blueprint Callout Pins
      if (showPins) {
        activePins.forEach((pin) => {
          const px = drawX + pin.x * drawW;
          const py = drawY + pin.y * drawH;
          const isActive = pin.id === activePin?.id;

          ctx.beginPath();
          ctx.arc(px, py, isActive ? 13 : 11, 0, Math.PI * 2);
          ctx.fillStyle = isActive ? "#c8583e" : "rgba(20, 23, 18, 0.92)";
          ctx.fill();
          ctx.strokeStyle = isActive ? "#faf3df" : "#d4a656";
          ctx.lineWidth = isActive ? 2 : 1.5;
          ctx.stroke();

          ctx.fillStyle = "#faf3df";
          ctx.font = "700 9px monospace";
          ctx.textAlign = "center";
          ctx.fillText(pin.num, px, py + 3);
        });
      }
    };

    const renderLoop = (t: number) => {
      drawFrame(t);
      if (rainPass || grainPass) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    rafId = requestAnimationFrame(renderLoop);

    const resizeObs = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(renderLoop);
    });
    resizeObs.observe(container);
    if (topbarRef.current) resizeObs.observe(topbarRef.current);
    if (dockWrapRef.current) resizeObs.observe(dockWrapRef.current);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
    };
  }, [
    open,
    plateId,
    webbingView,
    helmetSwatch,
    wipeX,
    zoom,
    pan,
    showPins,
    activePin,
    activePins,
    activeSrcBefore,
    activeSrcAfter,
    basePlate,
    dockCollapsed,
    loadedMap,
    rimPass,
    rainPass,
    aoPass,
    grainPass,
  ]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;

    // 1. Check pin click first
    if (showPins) {
      const ir = imageRectRef.current;
      for (const pin of activePins) {
        const px = ir.x + pin.x * ir.w;
        const py = ir.y + pin.y * ir.h;
        if (Math.hypot(cx - px, cy - py) <= 16) {
          setActivePinId(pin.id);
          return;
        }
      }
    }

    // 2. Check wipe handle or wipe bar vicinity
    const splitPx = rect.width * wipeX;
    if (Math.abs(cx - splitPx) <= 22 || zoom <= 1.02) {
      dragModeRef.current = "wipe";
      setWipeX(Math.max(0.08, Math.min(0.92, cx / Math.max(1, rect.width))));
    } else {
      dragModeRef.current = "pan";
    }
    lastPtrRef.current = { x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (dragModeRef.current === "none") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();

    if (dragModeRef.current === "wipe") {
      const cx = e.clientX - rect.left;
      setWipeX(Math.max(0.08, Math.min(0.92, cx / Math.max(1, rect.width))));
    } else if (dragModeRef.current === "pan") {
      const dx = e.clientX - lastPtrRef.current.x;
      const dy = e.clientY - lastPtrRef.current.y;
      lastPtrRef.current = { x: e.clientX, y: e.clientY };
      setPan((p) => ({ x: p.x + dx, y: p.y + dy }));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragModeRef.current = "none";
    canvasRef.current?.releasePointerCapture?.(e.pointerId);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.16 : -0.16;
    setZoom((z) => {
      const next = Math.max(1, Math.min(2.6, Number((z + delta).toFixed(2))));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  if (!open) return null;

  return (
    <div
      className="armory-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Ordnance and 2.5D Shader Lab"
    >
      <div className="armory-viewport">
        <div className="armory-canvas-mount" ref={containerRef}>
          <canvas
            ref={canvasRef}
            className="armory-canvas"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
          />
        </div>

        <header className="armory-topbar" ref={topbarRef}>
          <div className="armory-title-block">
            <span className="armory-kicker">{basePlate.kicker}</span>
            <h3>{basePlate.title}</h3>
            <p>{activeSubtitle}</p>
          </div>
          <div className="armory-top-actions">
            <button
              type="button"
              className="armory-action-btn"
              onClick={() => setShowPins((v) => !v)}
            >
              {showPins ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showPins ? "HIDE PINS" : "SHOW PINS"}</span>
            </button>
            <button
              type="button"
              className="armory-action-btn"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
                setWipeX(plateId === "shader-bugs" ? 0.5 : 0.58);
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>RESET VIEW</span>
            </button>
            <button
              type="button"
              className="armory-close-btn"
              onClick={onClose}
              aria-label="Close ordnance and shader lab"
            >
              <X className="w-4 h-4" />
              <span>CLOSE</span>
            </button>
          </div>
        </header>

        <div
          className={`armory-dock-wrap ${dockCollapsed ? "is-collapsed" : ""}`}
          ref={dockWrapRef}
        >
          {activePin && (
            <aside className="armory-pin-card" aria-live="polite">
              <div className="armory-pin-card-head">
                <b>
                  PIN {activePin.num} · {activePin.title}
                </b>
                <span>
                  {Math.round(wipeX * 100)}% SHADER WIPE · {zoom.toFixed(1)}×
                </span>
              </div>
              <p>{activePin.detail}</p>
            </aside>
          )}
          <button
            type="button"
            className="armory-dock-toggle"
            onClick={() => setDockCollapsed((v) => !v)}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{dockCollapsed ? "SHOW LAB CONTROLS" : "HIDE LAB CONTROLS"}</span>
            {dockCollapsed ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          {!dockCollapsed && (
            <div className="armory-dock">
              <div className="armory-dock-group">
                <span>INSPECTION PLATE</span>
                <div className="armory-seg">
                  {(Object.keys(PLATES) as PlateId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      className={plateId === id ? "active" : ""}
                      onClick={() => setPlateId(id)}
                    >
                      {PLATES[id].tabLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="armory-dock-group">
                <span>2.5D SHADER PASSES (RIGHT OF WIPE)</span>
                <div className="armory-seg">
                  <button
                    type="button"
                    className={rimPass ? "active" : ""}
                    onClick={() => setRimPass((v) => !v)}
                  >
                    RIM LIGHT 3200K
                  </button>
                  <button
                    type="button"
                    className={aoPass ? "active" : ""}
                    onClick={() => setAoPass((v) => !v)}
                  >
                    CONTACT AO
                  </button>
                  <button
                    type="button"
                    className={rainPass ? "active" : ""}
                    onClick={() => setRainPass((v) => !v)}
                  >
                    RAIN SPECULAR
                  </button>
                  <button
                    type="button"
                    className={grainPass ? "active" : ""}
                    onClick={() => setGrainPass((v) => !v)}
                  >
                    35MM GRAIN
                  </button>
                </div>
              </div>

              {plateId === "helmet" && (
                <div className="armory-dock-group">
                  <span>COVER &amp; TEXTILE SWATCH</span>
                  <div className="armory-seg">
                    <button
                      type="button"
                      className={helmetSwatch === "p42-green" ? "active" : ""}
                      onClick={() => setHelmetSwatch("p42-green")}
                    >
                      P42 FROGSKIN · GREEN
                    </button>
                    <button
                      type="button"
                      className={helmetSwatch === "p42-tan" ? "active" : ""}
                      onClick={() => setHelmetSwatch("p42-tan")}
                    >
                      P42 FROGSKIN · BEACH TAN
                    </button>
                    <button
                      type="button"
                      className={helmetSwatch === "eto-steel" ? "active" : ""}
                      onClick={() => setHelmetSwatch("eto-steel")}
                    >
                      ETO M1 CORK STEEL
                    </button>
                  </div>
                </div>
              )}

              {plateId === "webbing" && (
                <div className="armory-dock-group">
                  <span>MUSEUM REFERENCE</span>
                  <div className="armory-seg">
                    <button
                      type="button"
                      className={webbingView === "field-kit" ? "active" : ""}
                      onClick={() => setWebbingView("field-kit")}
                    >
                      NORMANDY FIELD KIT
                    </button>
                    <button
                      type="button"
                      className={webbingView === "mag-lineup" ? "active" : ""}
                      onClick={() => setWebbingView("mag-lineup")}
                    >
                      30-RD / 20-RD / DRUM COMPARE
                    </button>
                  </div>
                </div>
              )}

              {plateId !== "helmet" && plateId !== "webbing" && (
                <div className="armory-dock-group">
                  <span>ORDNANCE CALLOUT PINS</span>
                  <div className="armory-seg">
                    {activePins.map((pin) => (
                      <button
                        key={pin.id}
                        type="button"
                        className={activePin?.id === pin.id ? "active" : ""}
                        onClick={() => setActivePinId(pin.id)}
                      >
                        {pin.num} · {pin.title.split(" ")[0].toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="armory-dock-group">
                <span>MAGNIFICATION &amp; WIPE</span>
                <div className="armory-seg">
                  {[1, 1.5, 2].map((z) => (
                    <button
                      key={z}
                      type="button"
                      className={Math.abs(zoom - z) < 0.05 ? "active" : ""}
                      onClick={() => {
                        setZoom(z);
                        if (z === 1) setPan({ x: 0, y: 0 });
                      }}
                    >
                      {z.toFixed(1)}× ZOOM
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
