export type Deck1987TheaterKey = "europe" | "maritime";

export type ColdWarUnitId =
  | "mech_mortimer"
  | "armor_goofy"
  | "a10_porky"
  | "delta_coyote"
  | "apache_elmer"
  | "asw_donald"
  | "cia_caballeros"
  | "navair_panchito"
  | "usmc_bugs"
  | "seal_drake";

export type ColdWarSfxCategory = "weapons" | "propulsion" | "ordnance" | "comms";

export interface DuologyTitleMeta {
  id: Deck1987TheaterKey;
  partLabel: string;
  shortTabLabel: string;
  title: string;
  subtitle: string;
  yearSpan: string;
  goalStatement: string;
  routeSummary: string;
  budgetTarget: string;
  accent: string;
}

export interface ColdWarUnitProfile {
  id: ColdWarUnitId;
  theater: Deck1987TheaterKey;
  unit: string;
  name: string;
  eraTag: string;
  theaterBadge: string;
  systemSpec: string;
  insigniaUrl: string;
  insigniaAlt: string;
  copy: string;
  accent: string;
  voiceProfile: string;
  quote: string;
  hardware: Record<ColdWarSfxCategory, string>;
  svgBadgeType: ColdWarUnitId;
}

export interface ColdWarMilestone {
  phase: string;
  label: string;
  brief: string;
  colStart: number;
  colSpan: number;
  hardwareCode: string;
  epilogue?: boolean;
}

export interface ColdWarProgressionRow {
  theater: Deck1987TheaterKey;
  unit: string;
  cast: string;
  badgeType: ColdWarUnitId;
  trackStart: number;
  trackEnd: number;
  milestones: ColdWarMilestone[];
}

export interface ColdWarBriefingClip {
  id: "norad" | "reforger" | "giuk";
  label: string;
  source: string;
  date: string;
  freq: string;
  audioUrl: string;
  transcript: string;
}

export interface ColdWarCoopScenario {
  theater: Deck1987TheaterKey;
  label: string;
  p1Unit: string;
  p1Action: string;
  p2Unit: string;
  p2Action: string;
  p3Unit: string;
  p3Action: string;
  targetName: string;
  suppressedTag: string;
  strikeTag: string;
  markDetail: string;
  suppressDetail: string;
  strikeDetail: string;
  altAltitudeLabel: string;
  flankZoneLabel: string;
}

export const DECK_1987_ASSETS = {
  heroMaritimeStealth: "/src/assets/images/cw87_hero_maritime_stealth_1797438157122.jpg",
  physicsAcmeDelta: "/src/assets/images/cw87_physics_acme_delta_1797438156282.jpg",
  shaderNvgMarines: "/src/assets/images/cw87_shader_nvg_marines_1797438159093.jpg",
  ciaZeDossier: "/src/assets/images/cw87_cia_ze_havana_1797439419608.jpg",
  goofyAbrams1stCav: "/src/assets/images/cw87_goofy_abrams_1797484118813.jpg",
  donaldVirginiaCruiser: "/src/assets/images/cw87_donald_virginia_cruiser_1797488797095.jpg",
  panchitoHornetHarpoon: "/src/assets/images/cw87_panchito_pilot_hornet_1797490030039.jpg",
  bugsCubaLanding: "/src/assets/images/bugs_cuba_landing_1797492100326.jpg",
  mortimer8IdMech: "/src/assets/images/mortimer_8id_mech_1797686141877.jpg",
  elmerApacheGermany: "/src/assets/images/elmer_1_6_cav_apache_1797686141811.jpg",
  drakeSeal1Vbss: "/src/assets/images/drake_boonie_day_v2_9x16_1797755560557.jpg",
  drakeSeal1Nvg: "/src/assets/images/drake_boonie_nvg_9x16_1797755585596.jpg",
  porkyA10Warthog: "/src/assets/images/porky_354fs_a10_warthog_1797688624175.jpg",
} as const;

export const DECK_1987_SLIDE_NAMES = [
  "High concept",
  "Prologue crawl",
  "The hook",
  "Duology rosters",
  "Gameplay",
  "1987–89 war arc",
  "Know your enemies",
  "Toon physics",
  "Budget & art",
  "Intel vault",
  "Firefight mode",
  "Roadmap & ask",
] as const;

export const DECK_1987_PROLOGUE_CRAWL = {
  leadIn: "A long time ago (well, actually right after 1945) in a studio lot far, far away...",
  logoTop: "INK & IRON II",
  logoSub: "1987 · THE BANKRUPTCY STRIKES BACK",
  spoofSubtitle:
    "A Spaceballs (1987) & DuckTales (1987) Corporate Synergy Prologue — If you can read this in 3D perspective, you don’t need glasses.",
  chapters: [
    {
      id: "chapter-1",
      heading: "CHAPTER I: THE GOLDEN AGE OF PEACE",
      body: "“A long time ago (well, actually right after 1945) in a Free World rebuilt from the ashes of World War II... The victorious Toons of Burbank and Termite Terrace traded their M1 helmets for suburban tract homes, theme parks, and Saturday morning syndication—ushering in four decades of unmatched Western prosperity and pop-culture dominance...”",
    },
    {
      id: "chapter-11",
      heading: "CHAPTER XI: BANKRUPTCY IN RED SQUARE",
      body: "“...Meanwhile, behind the Iron Curtain, the rival superpower Soviet Union is completely, catastrophically BROKE. Bled dry by an unwinnable quagmire in Afghanistan, humiliated by the Chernobyl disaster, and cornered by Foghorn Leghorn and Scrooge McDuck demanding 45 years of unpaid Lend-Lease and patent debts, Moscow’s hard-liners face total Chapter 11 insolvency. Desperate to cling to power and cancel the bill, they detain Mikhail Gorbachev and launch an all-out conventional blitz against the Free World...”",
    },
  ],
} as const;

export const DECK_1987_DUOLOGY_META: Record<Deck1987TheaterKey, DuologyTitleMeta> = {
  europe: {
    id: "europe",
    partLabel: "PART I · EUROPEAN LIBERATION",
    shortTabLabel: "PART I · EUROPE (1987–89)",
    title: "RED STORM I: WARSAW PACT LIBERATION",
    subtitle: "EUROPEAN AIRLAND DUOLOGY PART I — 1987–1989",
    yearSpan: "1987–1989",
    goalStatement:
      "Break Soviet encirclement in West & East Germany and liberate Czechoslovakia, Hungary, Poland, and the Baltic States as the late-stage USSR exhausts its armor and fuel reserves.",
    routeSummary: "WEST & EAST GERMANY → CZECHOSLOVAKIA → HUNGARY → POLAND → BALTIC STATES",
    budgetTarget: "$78M (PART I)",
    accent: "#e29a3b",
  },
  maritime: {
    id: "maritime",
    partLabel: "PART II · NAVAL-AIR-AMPHIBIOUS",
    shortTabLabel: "PART II · MARITIME (1987–89)",
    title: "RED STORM II: SEA, AIR & AMPHIBIOUS",
    subtitle: "NAVAL-AIR-AMPHIBIOUS DUOLOGY PART II — 1987–1989",
    yearSpan: "1987–1989",
    goalStatement:
      "Defend Atlantic convoys, liberate Cuba, hold the 1987 Korean Peninsula, escort Gulf tankers in 1988 Earnest Will & Praying Mantis, and land in Crimea to liberate Kyiv.",
    routeSummary: "ATLANTIC → CUBA LIBRE → KOREA 1987 → IRAN 1988 → CRIMEA & KYIV 1989",
    budgetTarget: "$82M (PART II)",
    accent: "#4bb8a9",
  },
};

export const DECK_1987_BRIEFING_CLIPS: ColdWarBriefingClip[] = [
  {
    id: "norad",
    label: "HFGCS · 8.992 MHz EAM",
    source: "Archive.org / SRAA · Off-Air Military HFGCS Broadcast",
    date: "ARCHIVAL LOG // 8992 kHz",
    freq: "HF USB 8.992 MHz // HFGCS",
    audioUrl: "assets/audio/cw87/norad_hfgcs_eam.mp3",
    transcript:
      "Off-the-air Emergency Action Message traffic on 8.992 MHz USB (USAF High Frequency Global Communications System)—alphanumeric phonetic alert broadcast for strategic alert wings.",
  },
  {
    id: "reforger",
    label: "NATO · PHONETIC EXERCISE NET",
    source: "Conet Project Archive · Cold War Shortwave Utility",
    date: "COLD WAR ARCHIVE // SW BAND",
    freq: "HF SSB // NATO PHONETIC",
    audioUrl: "assets/audio/cw87/centag_nato_phonetic.mp3",
    transcript:
      "Authentic Cold War shortwave phonetic-alphabet exercise net (Alfa-Bravo-Charlie coded sequence) used for strategic force readiness drills and forward NATO units.",
  },
  {
    id: "giuk",
    label: "MAINSAIL · 11.175 MHz CRYPTO",
    source: "Archive.org SDR Log · Military HF Mainsail Check",
    date: "ARCHIVAL LOG // 11175 kHz",
    freq: "HF USB 11.175 MHz // CRYPT-1",
    audioUrl: "assets/audio/cw87/giuk_mainsail_hf.mp3",
    transcript:
      "Off-air military HF voice radio check ('Mainsail — Crypt 1 Radio Check' on 11.175 MHz Upper Sideband) bridging strategic command, naval task forces, and patrol aircraft.",
  },
];

export const DECK_1987_ROSTER: ColdWarUnitProfile[] = [
  {
    id: "mech_mortimer",
    theater: "europe",
    unit: "8TH ID · MECH",
    name: "Mortimer Mouse",
    eraTag: "8TH INFANTRY DIV (PATHFINDERS) // WEST GERMANY",
    theaterBadge: "GERMANY → BALTICS",
    systemSpec: "M113 · M2 BRADLEY",
    insigniaUrl: "assets/insignia1987/mech_inf_1987.svg",
    insigniaAlt: "8th Infantry Division Pathfinders blue shield with white 8 pierced by golden arrow",
    copy: "Cold War veteran deployed in the 8th Infantry Division—leading M113 and Bradley mechanized squads through Germany, Prague, and Baltic rail yards.",
    accent: "#e29a3b",
    voiceProfile: "Veteran Infantry Squad Net Profile",
    quote:
      "Mount up on the M113! Stay tight behind the tracks, boys—clear the West German treeline and hold that crossing till Goofy's 2nd Armored rolls up!",
    hardware: {
      weapons: "M16A2 Rifle, M2 .50 Cal & 25mm M242 Bushmaster",
      propulsion: "M113A2 APC & M2A1 Bradley Fighting Vehicle",
      ordnance: "BGM-71 TOW-2 Tube & M47 Dragon ATGM",
      comms: "SINCGARS 8th ID Platoon Mesh & Vic Intercom",
    },
    svgBadgeType: "mech_mortimer",
  },
  {
    id: "armor_goofy",
    theater: "europe",
    unit: "2ND ARMD",
    name: "Sgt. Goofy",
    eraTag: "2ND ARMORED DIV (HELL ON WHEELS) // M60A3 → M1A1",
    theaterBadge: "M60A3 → M1A1",
    systemSpec: "105MM → 120MM SABOT",
    insigniaUrl: "assets/insignia1987/armor_2nd_div.svg",
    insigniaAlt: "2nd Armored Division Hell on Wheels official insignia retained from WWII",
    copy: "Retained in his original WWII unit, the 2nd Armored Division—starts in a 1987 M60A3 TTS in Germany before upgrading to late-80s M1A1 Abrams variants.",
    accent: "#e29a3b",
    voiceProfile: "Pinto Colvig Armored Intercom Profile",
    quote:
      "Gawrsh, still Hell on Wheels! Held Germany in our trusty M60A3 TTS—now wait till Moscow meets this shiny new 120mm M1A1 Abrams across Poland!",
    hardware: {
      weapons: "105mm M68A1 (1987) → 120mm M256 Smoothbore (1988–89)",
      propulsion: "AVDS-1790 Diesel → 1,500-HP AGT1500 Gas Turbine",
      ordnance: "M829 Depleted Uranium Sabot & Thermal Tank Sight",
      comms: "2nd Armored VIC-1 Tank Crewman CVC Intercom",
    },
    svgBadgeType: "armor_goofy",
  },
  {
    id: "a10_porky",
    theater: "europe",
    unit: "354TH FS",
    name: "Capt. Porky Pig",
    eraTag: "354TH FIGHTER SQUADRON (BULLDOGS) // A-10A",
    theaterBadge: "EUROPE CAS",
    systemSpec: "GAU-8 · MAVERICK",
    insigniaUrl: "assets/insignia1987/a10_warthog_354th.svg",
    insigniaAlt: "354th Fighter Squadron Bulldogs official USAF tactical emblem",
    copy: "354th Fighter Squadron Bulldogs A-10A Warthog pilot—shredding Soviet & Pact armored columns along Autobahn corridors.",
    accent: "#e29a3b",
    voiceProfile: "Mel Blanc Warthog Close Air Support Profile",
    quote:
      "W-w-wait till those T-72s hear my 30mm GAU-8 Avenger—b-b-brrrt! Rolling in low with the 354th Bulldogs!",
    hardware: {
      weapons: "30mm GAU-8/A Seven-Barrel Gatling Cannon (BRRRT)",
      propulsion: "Twin High-Bypass TF34-GE-100 Turbofans",
      ordnance: "AGM-65D IR Maverick & Rockeye Cluster Bombs",
      comms: "354th FS Have Quick UHF & Forward Air Control",
    },
    svgBadgeType: "a10_porky",
  },
  {
    id: "delta_coyote",
    theater: "europe",
    unit: "DELTA FORCE",
    name: "Wile E. Coyote",
    eraTag: "1ST SFOD-D // BEHIND WARSAW LINES",
    theaterBadge: "SPEC-OPS · SABOTAGE",
    systemSpec: "CAR-15 · ACME C4",
    insigniaUrl: "assets/insignia1987/delta_usasoc.png",
    insigniaAlt: "U.S. Army Special Operations / 1st SFOD-D Delta Force heraldic crest",
    copy: "1st SFOD-D covert operator rigging bridge demolitions, Spetsnaz traps & ACME-upgraded MIL-SPEC laser strikes behind Pact lines.",
    accent: "#e29a3b",
    voiceProfile: "Delta Covert Tactical Telemetry Profile",
    quote:
      "Super-Genius MIL-SPEC calibration locked onto the Soviet fuel depot. One ACME shaped charge and Warsaw Pact logistics stop cold.",
    hardware: {
      weapons: "Suppressed CAR-15 / XM177E2 & MP5SD3",
      propulsion: "Covert LRRP Insertion & Fast Reconnaissance Rig",
      ordnance: "AN/PAQ Laser Target Marker & ACME C4 Satchels",
      comms: "KY-57 Encrypted SATCOM Burst Terminal",
    },
    svgBadgeType: "delta_coyote",
  },
  {
    id: "apache_elmer",
    theater: "europe",
    unit: "1-6 CAV · AH-64",
    name: "CWO3 Elmer Fudd",
    eraTag: "1ST BN, 6TH CAVALRY REGT (6TH CAV BDE) // AH-64A APACHE",
    theaterBadge: "GERMANY · TANK HUNT",
    systemSpec: "HELLFIRE · 30MM",
    insigniaUrl: "assets/insignia1987/cav_1_6_apache.svg",
    insigniaAlt: "1st Battalion, 6th Cavalry Regiment Fighting Sixth red-and-white AH-64 Apache shield patch",
    copy: "First permanently stationed AH-64 Apache squadron in Germany—1-6 Cavalry gunship pilot popping above pine ridges to hunt Soviet tanks with Hellfires.",
    accent: "#e29a3b",
    voiceProfile: "Arthur Q. Bryan Apache Gunship Mask Profile",
    quote:
      "Be vewy vewy quiet, I'm hunting Ivans. Uh-huhuhuhuhuhuh! TADS thermal lock on T-80 hull—firing Hellfiwe!",
    hardware: {
      weapons: "M230 30mm Chain Gun & IHADSS Helmet Sight",
      propulsion: "Twin T700-GE-701 Turboshafts · Nap-of-the-Earth",
      ordnance: "AGM-114A Laser Hellfire & 70mm Hydra Pods",
      comms: "1-6 Cavalry Gunship Tactical Net",
    },
    svgBadgeType: "apache_elmer",
  },
  {
    id: "asw_donald",
    theater: "maritime",
    unit: "USN · FLEET / ASW",
    name: "PO1 Donald Duck",
    eraTag: "U.S. NAVY // FLEET DEFENSE & SUB HUNTER",
    theaterBadge: "GIUK → BLACK SEA",
    systemSpec: "SM-2 · ASROC · LAMPS",
    insigniaUrl: "assets/insignia1987/us_navy.svg",
    insigniaAlt: "United States Navy official eagle and fouled anchor emblem",
    copy: "Direct successor to WWII naval combat—shielding carrier groups with SM-2s while hunting Victor III & Akula submarines offshore.",
    accent: "#4bb8a9",
    voiceProfile: "Clarence E. Nash 1MC Combat Information Center Profile",
    quote:
      "Aw, phooey! Boghammars at two o'clock and a Soviet sub underneath! Spin up Phalanx CIWS and drop Mk 46 torpedoes right now!",
    hardware: {
      weapons: "20mm Phalanx CIWS & 5-In Mk 45 Naval Gun",
      propulsion: "LM2500 Gas Turbines · 32 Knots Fleet Screen",
      ordnance: "SM-2 Standard, RGM-84 Harpoon & ASROC Torpedoes",
      comms: "SQS-53 Sonar Array, SPY-1 & Link-11 CIC",
    },
    svgBadgeType: "asw_donald",
  },
  {
    id: "cia_caballeros",
    theater: "maritime",
    unit: "CIA · STEALTH TRIO",
    name: "Zé, Nestor & Pedrão",
    eraTag: "CARTOON INTEL AGENCY // TOUR & PRESS COVER",
    theaterBadge: "SOCIAL STEALTH",
    systemSpec: "PRESS CAM · WALTHER",
    insigniaUrl: "assets/insignia1987/cia_cartoon_agency.svg",
    insigniaAlt: "Cartoon Intelligence Agency official eagle and compass rose seal",
    copy: "José Carioca, Nestor & Pedrão run social stealth missions posing as harmless tour operators and journalists in Cuba, Korea, Iran & Crimea.",
    accent: "#4bb8a9",
    voiceProfile: "Carioca Social-Stealth Field Trio Profile",
    quote:
      "Tour bus left at dawn, Nestor holds the 'press' telephoto lens, and Pedrão cleared the dock guard—all Soviet harbor codes are ours!",
    hardware: {
      weapons: "Suppressed Walther PPK & Concealed Camera Trigger",
      propulsion: "Tour Coach Disguise, Harbor Ferry & Press Jeep",
      ordnance: "Telephoto Press Lens, Dead-Drop Briefcase & Wiretap",
      comms: "Shortwave V02a Numbers Net & Pocket Microcassette",
    },
    svgBadgeType: "cia_caballeros",
  },
  {
    id: "navair_panchito",
    theater: "maritime",
    unit: "NAVAL AVIATION",
    name: "Cdr. Panchito Pistoles",
    eraTag: "VFA-113 STINGERS // F/A-18 HORNET",
    theaterBadge: "FLEET AIR · CAS",
    systemSpec: "AIM-9M · HARPOON",
    insigniaUrl: "assets/insignia1987/vfa_113_hornet.svg",
    insigniaAlt: "VFA-113 Stingers F/A-18 Hornet official squadron insignia",
    copy: "Carrier air wing lead juggling fleet air defense dogfights, sinking Iranian/Soviet vessels with Harpoons, and close air support.",
    accent: "#4bb8a9",
    voiceProfile: "Joaquin Garay Fiesta Naval Aviator Profile",
    quote:
      "¡Arriba, amigos! Fleet defended, frigate sunk off Hormuz, and switching master arm for close air support over Crimea!",
    hardware: {
      weapons: "M61A1 20mm Vulcan & AIM-9M / AIM-7M Air-to-Air",
      propulsion: "Twin F404-GE-400 Carrier Catapult Power",
      ordnance: "AGM-84 Harpoon Anti-Ship & Mk 83/Snakeye CAS",
      comms: "Carrier Strike Marshall & RWR Missile Lock",
    },
    svgBadgeType: "navair_panchito",
  },
  {
    id: "usmc_bugs",
    theater: "maritime",
    unit: "1ST MARINE DIV",
    name: "GySgt. Bugs Bunny",
    eraTag: "THE OLD BREED // CUBA → KOREA → CRIMEA",
    theaterBadge: "AMPHIBIOUS ASSAULT",
    systemSpec: "M16A2 · AAV-7A1",
    insigniaUrl: "assets/insignia1987/usmc_1st_div.svg",
    insigniaAlt: "1st Marine Division The Old Breed official Guadalcanal blue diamond insignia",
    copy: "1st Marine Division infantry perspective—storming beaches from Cuba Libre and the DMZ to Crimea's cliffs on the road to Kyiv.",
    accent: "#4bb8a9",
    voiceProfile: "Mel Blanc Veteran Gunny Marine Profile",
    quote:
      "Nyeaaah, from Havana surf to a 1989 Black Sea landing in Crimea—tell Moscow the 1st Marines are marching straight toward Kyiv!",
    hardware: {
      weapons: "M16A2 3-Round Burst, M203 & M240G Machine Gun",
      propulsion: "AAV-7A1 Amtrac & LCAC Amphibious Hovercraft",
      ordnance: "M47 Dragon Guided ATGM & Bunker Satchel Charge",
      comms: "AN/PRC-77 Beachhead & Battalion Tac Net",
    },
    svgBadgeType: "usmc_bugs",
  },
  {
    id: "seal_drake",
    theater: "maritime",
    unit: "SEAL TEAM 1",
    name: "SO1 Drake Mallard",
    eraTag: "SEAL TEAM 1 (NAVAL SPECIAL WARFARE GROUP 1) // PRE-DARKWING",
    theaterBadge: "CRIMEA · HORMUZ",
    systemSpec: "MP5-N · VBSS · SDV",
    insigniaUrl: "assets/insignia1987/seal_team_1.svg",
    insigniaAlt: "U.S. Navy SEAL Team One circular emblem with brown seal in black beret and purple cloak",
    copy: "Before Darkwing Duck ever gets greenlit—SEAL Team 1 operator Drake Mallard conducts 1980s VBSS boardings, oil-platform raids & Crimean harbor clears.",
    accent: "#4bb8a9",
    voiceProfile: "Pre-Darkwing Noir Bravado · Bone-Conduction Profile",
    quote:
      "No cape, just a Protec helmet and an MP5-N. Stand by on the reef... Let's get dangerous!",
    hardware: {
      weapons: "Suppressed H&K MP5-N & Smith & Wesson Mk 22 'Hush Puppy'",
      propulsion: "1980s VBSS Boarding Craft & Mk 8 Swimmer Delivery Vehicle",
      ordnance: "Mk 138 Magnetic Limpet Mines & Laser Beacon",
      comms: "NSWG-1 Encrypted Tactical UHF & Underwater Modem",
    },
    svgBadgeType: "seal_drake",
  },
];

export const DECK_1987_PROGRESSION_AXES = [
  "1987 · OUTBREAK",
  "MID 1988 · CLASH",
  "LATE 1988 · EXHAUSTION",
  "SPRING 1989 · BREAK",
  "LATE 1989 · VICTORY",
] as const;

export const DECK_1987_PROGRESSION_ROWS: ColdWarProgressionRow[] = [
  {
    theater: "europe",
    unit: "8TH ID · MECH & 1ST SFOD-D DELTA",
    cast: "MORTIMER MOUSE · WILE E. COYOTE",
    badgeType: "mech_mortimer",
    trackStart: 2,
    trackEnd: 10,
    milestones: [
      {
        phase: "1987 · GERMANY",
        label: "8th ID Border Defense & Hesse Patrols",
        colStart: 2,
        colSpan: 3,
        hardwareCode: "M113A2 / M2 BRADLEY",
        brief:
          "Mortimer's 8th Infantry Division mechanized squads hold West & East German sectors while Delta's Wile E. Coyote severs NVA bridges.",
      },
      {
        phase: "1988 · PRAGUE / BUDAPEST",
        label: "Czechoslovakia & Hungary Rail Disruption",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "TOW-2 / ACME C4",
        brief:
          "8th ID mechanized columns and Delta sabotage cells assist Czech and Hungarian liberation uprisings as Moscow struggles to rotate reserves.",
      },
      {
        phase: "1989 · WARSAW → BALTICS",
        label: "Poland Breakthrough to the Baltic States",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "M16A2 / DELTA EXTRACTION",
        brief:
          "Exhausted Soviet rear guards collapse across Poland and into Estonia, Latvia, and Lithuania by late 1989.",
        epilogue: true,
      },
    ],
  },
  {
    theater: "europe",
    unit: "2ND ARMD · M60A3 → M1A1",
    cast: "SGT. GOOFY (2ND ARMORED DIVISION)",
    badgeType: "armor_goofy",
    trackStart: 2,
    trackEnd: 10,
    milestones: [
      {
        phase: "1987 · FULDA GAP",
        label: "M60A3 TTS Defensive Screen in Germany",
        colStart: 2,
        colSpan: 3,
        hardwareCode: "M60A3 TTS · 105MM",
        brief:
          "Goofy deploys in his original WWII unit—the 2nd Armored Division—fighting hull-down across Germany in an M60A3 TTS against surging NVA T-72s.",
      },
      {
        phase: "1988 · HUNGARY / CZECH",
        label: "Late-80s M1A1 Abrams Retrofit Surge",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "M1A1 ABRAMS · 120MM",
        brief:
          "Upgrades mid-war into late-80s M1A1 Abrams variants—punching depleted uranium sabot rounds through dwindling Soviet armor across Hungary.",
      },
      {
        phase: "1989 · BALTIC CORRIDOR",
        label: "Vistula Plains to Baltic Liberation",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "AGT1500 TURBINE · M829",
        brief:
          "2nd Armored 'Hell on Wheels' M1A1s overrun fuel-starved Red Army husks across Poland and secure the Baltic States in 1989.",
        epilogue: true,
      },
    ],
  },
  {
    theater: "europe",
    unit: "354TH FS & 1-6 CAV · AH-64",
    cast: "CAPT. PORKY PIG · CWO3 ELMER FUDD",
    badgeType: "apache_elmer",
    trackStart: 2,
    trackEnd: 10,
    milestones: [
      {
        phase: "1987 · GERMAN RIDGES",
        label: "354th FS GAU-8 & 1-6 Cav Apache Hunting",
        colStart: 2,
        colSpan: 3,
        hardwareCode: "A-10A GAU-8 / AH-64A",
        brief:
          "Porky's 354th FS Warthogs shred East German armor while Elmer Fudd whispers 'hunting Ivans' over German pines in 1-6 Cavalry's forward Apache wing.",
      },
      {
        phase: "1988 · BOHEMIA / DANUBE",
        label: "Night TADS Interdiction over Czechoslovakia",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "AGM-114 HELLFIRE / AGM-65",
        brief:
          "Joint 354th FS & 1-6 Cavalry hunter-killer flights bleed Warsaw Pact logistics columns in Czechoslovakia and Hungary as Soviet spare parts run dry.",
      },
      {
        phase: "1989 · POLAND → RIGA",
        label: "Closing Soviet Air & Rail Pockets in Baltics",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "30MM CAS / HELLFIRE SALVO",
        brief:
          "With late-stage USSR air defense fractured across Poland and the Baltics, Porky and Elmer clear the final liberation highway.",
        epilogue: true,
      },
    ],
  },
  {
    theater: "maritime",
    unit: "USN ASW SCREEN & CARRIER NAVAL AVIATION",
    cast: "PO1 DONALD DUCK · CDR. PANCHITO PISTOLES",
    badgeType: "asw_donald",
    trackStart: 2,
    trackEnd: 10,
    milestones: [
      {
        phase: "1987 · ATLANTIC / CUBA / KOREA",
        label: "GIUK Sub Hunt, Cuba Libre & DMZ Fleet Guard",
        colStart: 2,
        colSpan: 3,
        hardwareCode: "SM-2 / ASROC / F/A-18A",
        brief:
          "Donald hunts Soviet subs across the Atlantic and screens Cuba Libre landings before racing to the 1987 Korean Peninsula alongside Panchito's Hornets.",
      },
      {
        phase: "1988 · PERSIAN GULF",
        label: "Iran · Earnest Will & Operation Praying Mantis",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "PHALANX CIWS / HARPOON",
        brief:
          "Escorts Tanker War convoys during Operation Earnest Will and sinks IRGC frigates & Boghammars during 1988 Operation Praying Mantis.",
      },
      {
        phase: "1989 · BLACK SEA → KYIV",
        label: "Crimea Fleet Suppression & Kyiv Air Bridge",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "TOMAHAWK / F/A-18 CAS",
        brief:
          "Punches past Black Sea Soviet cruisers offshore of Crimea while Panchito delivers close air support north toward Kyiv.",
        epilogue: true,
      },
    ],
  },
  {
    theater: "maritime",
    unit: "CIA SOCIAL STEALTH & SEAL TEAM 1 · NSWG-1",
    cast: "ZÉ, NESTOR & PEDRÃO · SO1 DRAKE MALLARD",
    badgeType: "seal_drake",
    trackStart: 2,
    trackEnd: 10,
    milestones: [
      {
        phase: "1987 · HAVANA & SEOUL",
        label: "Tour-Operator Social Stealth & VBSS Recon",
        colStart: 2,
        colSpan: 3,
        hardwareCode: "PRESS COVER / VBSS MP5-N",
        brief:
          "José, Nestor, and Pedrão bluff past checkpoints posing as tour guides and journalists while Drake's SEAL Team 1 maps Cuban & Korean beaches.",
      },
      {
        phase: "1988 · STRAIT OF HORMUZ",
        label: "Tanker-Reporter Cover & Rig Takedowns",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "MP5-N / LIMPET MINES",
        brief:
          "SEAL Team 1 (NSWG-1) boards Iranian Sirri & Sassan oil platforms during Praying Mantis while the CIA trio tracks Silkworm launchers onshore.",
      },
      {
        phase: "1989 · SEVASTOPOL → KYIV",
        label: "Pre-Darkwing Harbor Raid & Dnieper Exfil",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "REBREATHER / BURST RADIO",
        brief:
          "Drake clears Crimean harbor mines before Bugs's landing, then links up with José, Nestor & Pedrão's 'press tour' inside Kyiv.",
        epilogue: true,
      },
    ],
  },
  {
    theater: "maritime",
    unit: "1ST MARINE DIVISION · AMPHIBIOUS ASSAULT",
    cast: "GYSGT. BUGS BUNNY (INFANTRY PERSPECTIVE)",
    badgeType: "usmc_bugs",
    trackStart: 2,
    trackEnd: 10,
    milestones: [
      {
        phase: "1987 · CUBA & KOREA",
        label: "Cuba Libre AAV-7 Landing & Korean Coastal Push",
        colStart: 2,
        colSpan: 3,
        hardwareCode: "M16A2 / AAV-7A1 AMTRAC",
        brief:
          "Bugs leads 1st Marine Division amtracs onto Cuban beaches for Cuba Libre, then reinforces U.S./ROK lines along the 1987 Korean Peninsula.",
      },
      {
        phase: "1988 · PERSIAN GULF",
        label: "Earnest Will & Praying Mantis Boarding Ops",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "AN/PVS-7 / CH-53E",
        brief:
          "Heliborne Marine assault teams seize Iranian command platforms alongside Donald's gunfire support in 1988.",
      },
      {
        phase: "1989 · CRIMEA → KYIV",
        label: "Crimean Beachhead & March to Liberate Kyiv",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "LCAC / M240G / URBAN OPS",
        brief:
          "Lands across Crimean shores in 1989 and drives north with NATO allies to liberate Kyiv from collapsing Soviet control.",
        epilogue: true,
      },
    ],
  },
];

export const DECK_1987_COOP_SCENARIOS: Record<Deck1987TheaterKey, ColdWarCoopScenario> = {
  europe: {
    theater: "europe",
    label: "PART I · EUROPEAN AIRLAND (GERMANY → BALTICS)",
    p1Unit: "P01 · MORTIMER (8TH ID) & COYOTE (DELTA)",
    p1Action: "Paints NVA/Soviet armor from M113/Bradley flank",
    p2Unit: "P02 · GOOFY · 2ND ARMD M60A3 → M1A1",
    p2Action: "120mm sabot breaches exhausted Guards line",
    p3Unit: "P03 · PORKY (354TH FS) & ELMER (1-6 CAV AH-64)",
    p3Action: "GAU-8 + Hellfires obliterate Pact armor column",
    targetName: "WARSAW PACT SAM + EXHAUSTED SOVIET ARMOR",
    suppressedTag: "RADAR & SHILKA SILENCED",
    strikeTag: "354TH FS & 1-6 CAV BREACH",
    markDetail:
      "Mortimer Mouse dismounts 8th Infantry Division Mechanized Infantry around German and Polish towns while Delta Force Wile E. Coyote lases enemy command bunkers.",
    suppressDetail:
      "Goofy rolls his 2nd Armored Division tank—upgraded from 1987 M60A3 TTS to a late-80s M1A1 Abrams—smashing low-fuel Soviet tank platoons.",
    strikeDetail:
      "Porky's 354th FS A-10 Warthog screams in with 30mm GAU-8 bursts as Elmer Fudd pops his 1-6 Cavalry AH-64 Apache over German pines whispering, 'I'm hunting Ivans!'",
    altAltitudeLabel: "NOE TREETOP · 1-6 CAV APACHE + WARTHOG",
    flankZoneLabel: "POLISH RAIL AXIS · 2ND ARMD BREACH",
  },
  maritime: {
    theater: "maritime",
    label: "PART II · MARITIME & AMPHIBIOUS (ATLANTIC → KYIV)",
    p1Unit: "P01 · BUGS (1ST MARINES) & DRAKE (SEAL TEAM 1)",
    p1Action: "Boards blockade vessels & storms Crimea shore",
    p2Unit: "P02 · DONALD DUCK · USN FLEET / ASW",
    p2Action: "ASROC sinks sub & SM-2 shields landing",
    p3Unit: "P03 · PANCHITO (HORNET) & CIA TRIO",
    p3Action: "Journalist target spot + Harpoon salvo",
    targetName: "BLACK SEA COASTAL BATTERY & SOVIET FRIGATE",
    suppressedTag: "SUB THREAT & HARBOR MINES CLEARED",
    strikeTag: "HORNET CAS & MARINE BEACHHEAD",
    markDetail:
      "José, Nestor, and Pedrão pose as foreign tour operators and journalists in Cuba, Iran, and Crimea—sneaking target coordinates to SEAL Team 1 (NSWG-1) Drake Mallard.",
    suppressDetail:
      "PO1 Donald Duck prosecutes enemy submarines with ASROC and shreds incoming anti-ship missiles offshore during Praying Mantis and Crimea.",
    strikeDetail:
      "Cdr. Panchito's Naval Aviation Hornets sink surface raiders with Harpoons and deliver close air support as GySgt. Bugs Bunny's 1st Marines push toward Kyiv.",
    altAltitudeLabel: "ANGELS 18 · CARRIER CAS CORRIDOR",
    flankZoneLabel: "CRIMEA SURF ZONE · SEAL TEAM 1 & USMC",
  },
};

export function get1987RosterByTheater(theater: Deck1987TheaterKey): ColdWarUnitProfile[] {
  return DECK_1987_ROSTER.filter((item) => item.theater === theater);
}

export function get1987ProgressionRowsByTheater(
  theater: Deck1987TheaterKey
): ColdWarProgressionRow[] {
  return DECK_1987_PROGRESSION_ROWS.filter((row) => row.theater === theater);
}

export function get1987CoopScenario(theater: Deck1987TheaterKey): ColdWarCoopScenario {
  return DECK_1987_COOP_SCENARIOS[theater];
}
