export type Deck1987TheaterKey = "central" | "maritime";

export type ColdWarUnitId =
  | "delta"
  | "ranger"
  | "abrams"
  | "f117"
  | "cia"
  | "aegis_dd"
  | "fa18"
  | "f14"
  | "usmc87";

export type ColdWarSfxCategory = "weapons" | "propulsion" | "ordnance" | "comms";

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
  hookBerlinOps: "/src/assets/images/cw87_hook_berlin_ops_1797438158059.jpg",
  physicsAcmeDelta: "/src/assets/images/cw87_physics_acme_delta_1797438156282.jpg",
  shaderNvgMarines: "/src/assets/images/cw87_shader_nvg_marines_1797438159093.jpg",
  ciaZeDossier: "/src/assets/images/cw87_cia_ze_havana_1797439419608.jpg",
  goofyAbrams1stCav: "/src/assets/images/cw87_goofy_abrams_1797484118813.jpg",
  marvinF117Poland: "/src/assets/images/cw87_marvin_f117_poland_1797486762939.jpg",
  donaldVirginiaCruiser: "/src/assets/images/cw87_donald_virginia_cruiser_1797488797095.jpg",
  panchitoHornetHarpoon: "/src/assets/images/cw87_panchito_pilot_hornet_1797490030039.jpg",
  launchpadTomcatNimitz: "/src/assets/images/launchpad_1987_f14_1797491222516.jpg",
  bugsCubaLanding: "/src/assets/images/bugs_cuba_landing_1797492100326.jpg",
  daffyRangerTehran: "/src/assets/images/daffy_ranger_tehran_1987_1797495965168.jpg",
} as const;

export const DECK_1987_SLIDE_NAMES = [
  "High concept",
  "The hook",
  "Two theaters",
  "Gameplay",
  "Escalation",
  "Toon physics",
  "Budget & art",
  "Intel vault",
  "Know your enemies",
  "Roadmap & ask",
] as const;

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
    id: "delta",
    theater: "central",
    unit: "DELTA FORCE",
    name: "Wile E. Coyote & Road Runner",
    eraTag: "1ST SFOD-D // LRRP SABOTAGE",
    theaterBadge: "FULDA GAP · COVERT",
    systemSpec: "CAR-15 · ACME C4",
    insigniaUrl: "assets/insignia1987/delta_usasoc.png",
    insigniaAlt: "U.S. Army Special Operations / 1st SFOD-D Delta Force heraldic crest",
    copy: "1st SFOD-D laser designation, bridge demolition & ACME-to-MIL-SPEC traps behind Warsaw Pact lines.",
    accent: "#e29a3b",
    voiceProfile: "Field Comms & Road Runner Acoustic Horn",
    quote:
      "MEEP-MEEP! *clack-beep* Laser lock steady on the SA-11 radar—Wait till they step on the ACME shaped charge!",
    hardware: {
      weapons: "CAR-15 / XM177E2 & MP5SD3 Suppressed",
      propulsion: "High-Speed Desert/Forest Recon & Chenowth Buggy",
      ordnance: "ACME Laser Designator & C4 Bridge Satchels",
      comms: "KY-57 Encrypted SATCOM Burst & Meep-Meep Beacon",
    },
    svgBadgeType: "delta",
  },
  {
    id: "ranger",
    theater: "central",
    unit: "75TH RANGER",
    name: "SSgt. Daffy Duck",
    eraTag: "75TH RANGER REGT // TEHRAN",
    theaterBadge: "TEHRAN · TANKER WAR",
    systemSpec: "M249 SAW · MC-130",
    insigniaUrl: "assets/insignia1987/ranger_75th.svg",
    insigniaAlt: "75th Ranger Regiment official Distinctive Unit Insignia",
    copy: "75th Ranger Regiment point man in full Woodland BDU combat gear deploying into 1980s Tehran streets as the Iran-Iraq Tanker War escalates.",
    accent: "#e29a3b",
    voiceProfile: "Mel Blanc Staccato Ranger Radio Profile",
    quote:
      "You're dethpicable! Move, Rangers, move! Hold that Tehran boulevard while the tankers clear the Strait—Rangers lead the way, hoo-ah!",
    hardware: {
      weapons: "M249 SAW & M16A2 / M203 Grenadier",
      propulsion: "MC-130 Combat Talon Desert Insertion",
      ordnance: "84mm Carl Gustaf & Claymore Perimeter Mines",
      comms: "SINCGARS Platoon Assault Net",
    },
    svgBadgeType: "ranger",
  },
  {
    id: "abrams",
    theater: "central",
    unit: "1ST CAV · M1A1",
    name: "Sgt. Goofy",
    eraTag: "1ST CAVALRY DIV // M1A1 ABRAMS",
    theaterBadge: "FULDA SPEARHEAD",
    systemSpec: "120MM · AGT1500",
    insigniaUrl: "assets/insignia1987/cav_1st.svg",
    insigniaAlt: "1st Cavalry Division First Team official horse-head shoulder patch",
    copy: "Back in the saddle with the 1st Cavalry Division—driving a 63-ton M1A1 Abrams across the Fulda Gap at 45 mph.",
    accent: "#e29a3b",
    voiceProfile: "Pinto Colvig Armored Intercom Profile",
    quote:
      "Ah-hyuk! Gawrsh, this 1st Cav M1A1 turbine sure beats my old Sherman! Gunner, sabot—load 120mm and punch right through 'em!",
    hardware: {
      weapons: "M256 120mm Smoothbore & .50-Cal CWS",
      propulsion: "1,500-HP AGT1500 Gas Turbine Scream",
      ordnance: "M829 DU Sabot & Smoke Launcher Salvo",
      comms: "VIC-1 Tank Crewman CVC Helmet Intercom",
    },
    svgBadgeType: "abrams",
  },
  {
    id: "f117",
    theater: "central",
    unit: "415TH · F-117A",
    name: "Maj. Marvin the Martian",
    eraTag: "4450TH / 415TH TFS // NIGHTHAWK",
    theaterBadge: "TONOPAH BLACK OP",
    systemSpec: "GBU-27 · STEALTH",
    insigniaUrl: "assets/insignia1987/f117_415th.png",
    insigniaAlt: "415th Tactical Fighter Squadron Nighthawks / 4450th F-117 emblem",
    copy: "USAF 4450th / 415th Nighthawk stealth sorties slicing unseen past Soviet SAM rings on laser-guided runs.",
    accent: "#e29a3b",
    voiceProfile: "Mel Blanc Nasally Space-Commander Modulator",
    quote:
      "Where is the kaboom? There was supposed to be an Earth-shattering Paveway kaboom! Radar signature zero—oh, how delightfully stealthy.",
    hardware: {
      weapons: "2,000-lb GBU-27 Paveway III Laser-Guided",
      propulsion: "Twin F404 Non-Afterburning Baffled Exhaust",
      ordnance: "DLIR Night Infrared Targeting Turret",
      comms: "Tonopah Encrypted Burst Uplink",
    },
    svgBadgeType: "f117",
  },
  {
    id: "cia",
    theater: "central",
    unit: "CIA // HAVANA",
    name: "Agent Zé Carioca",
    eraTag: "CARTOON INTEL AGENCY // CIENFUEGOS",
    theaterBadge: "HAVANA · CUBA",
    systemSpec: "WALTHER PPK · V02A",
    insigniaUrl: "assets/insignia1987/cia_cartoon_agency.svg",
    insigniaAlt: "Cartoon Intelligence Agency official eagle and compass rose seal",
    copy: "Deep-cover CIA operative in Havana spying on the Soviet naval base at Cienfuegos with telephoto film & PPK.",
    accent: "#e29a3b",
    voiceProfile: "José Oliveira Smooth Carioca Espionage Profile",
    quote:
      "Olha só, amigo—Cartoon Intelligence Agency, Havana station. Two cubanos, one telephoto lens, and every Soviet sub at Cienfuegos logged before dawn.",
    hardware: {
      weapons: "Suppressed Walther PPK & Compact MP5K Briefcase",
      propulsion: "1950s Havana Coupe & Cienfuegos Exfil Boat",
      ordnance: "Telephoto Pier Recon & Thermite Burn Bag",
      comms: "Cuban Shortwave Numbers Station (V02a) & CIA Burst",
    },
    svgBadgeType: "cia",
  },
  {
    id: "aegis_dd",
    theater: "maritime",
    unit: "U.S. NAVY · DDG",
    name: "PO1 Donald Duck",
    eraTag: "MISSILE-AGE DESTROYER // AEGIS VLS",
    theaterBadge: "GIUK SCREEN",
    systemSpec: "SM-2 · PHALANX",
    insigniaUrl: "assets/insignia1987/us_navy.svg",
    insigniaAlt: "United States Navy official eagle and fouled anchor emblem",
    copy: "Commanding a modern 1987 USN missile destroyer—SM-2 intercepts, Tomahawk VLS salvos & Phalanx CIWS lead walls.",
    accent: "#4bb8a9",
    voiceProfile: "Clarence E. Nash 1MC Combat Information Center Profile",
    quote:
      "Aw, phooey! Incoming sea-skimmers! Fire Standard Missiles, spin up Phalanx CIWS, and launch the Tomahawks—doggone it, clear the deck!",
    hardware: {
      weapons: "20mm Phalanx CIWS BRRRT & 5-In Mk 45 Gun",
      propulsion: "Four LM2500 Gas Turbines · 32 Knots",
      ordnance: "SM-2 Standard, RGM-84 Harpoon & Tomahawk VLS",
      comms: "SPY-1 Radar Sweep & CIC Link-11 Traffic",
    },
    svgBadgeType: "aegis_dd",
  },
  {
    id: "fa18",
    theater: "maritime",
    unit: "VFA-113 · F/A-18",
    name: "Cdr. Panchito Pistoles",
    eraTag: "VFA-113 STINGERS // HORNET",
    theaterBadge: "CARRIER AIR WING",
    systemSpec: "AIM-9M · HARPOON",
    insigniaUrl: "assets/insignia1987/vfa_113_hornet.svg",
    insigniaAlt: "VFA-113 Stingers F/A-18 Hornet official squadron insignia",
    copy: "VFA-113 Hornet ace seamlessly toggling between Sidewinder dogfights and AGM-84 Harpoon anti-ship runs.",
    accent: "#4bb8a9",
    voiceProfile: "Joaquin Garay Fiesta Aviator Radio Profile",
    quote:
      "¡Arriba, amigos! Stinger Lead, Fox Two—Sidewinder away! Flipping master arm to air-to-ground over the North Cape—yee-haw!",
    hardware: {
      weapons: "M61A1 20mm Vulcan & AIM-9M Sidewinder",
      propulsion: "Twin F404-GE-400 Afterburners · Catapult Shot",
      ordnance: "AGM-84 Harpoon & AGM-65F Maverick",
      comms: "UHF Strike Lead & RWR Missile Warning Tone",
    },
    svgBadgeType: "fa18",
  },
  {
    id: "f14",
    theater: "maritime",
    unit: "VF-84 · F-14A",
    name: "Ens. Launchpad McQuack",
    eraTag: "JOLLY ROGERS ROOKIE // 1987 NEWCOMER",
    theaterBadge: "CVW-87 FLIGHT DECK",
    systemSpec: "AIM-54 · SWING WING",
    insigniaUrl: "assets/insignia1987/vf_84_tomcat.png",
    insigniaAlt: "VF-84 Jolly Rogers F-14 Tomcat squadron insignia",
    copy: "DuckTales' fearless newcomer learning VF-84 Tomcat swing-wing intercepts and spark-shower carrier landings.",
    accent: "#4bb8a9",
    voiceProfile: "Terry McGovern 1987 DuckTales Aviator Rookie",
    quote:
      "Whoa, hey! Which button sweeps the wings forward?! Look out below, LSO—any landing you can crawl away from on the flight deck counts as a good trap!",
    hardware: {
      weapons: "AIM-54C Phoenix Long-Range & M61 Vulcan",
      propulsion: "TF30 Twin Turbofans & Variable-Sweep Wings",
      ordnance: "TARPS Recon Pod & Flare/Chaff Dispensers",
      comms: "RIO Backseat Panic & Carrier Wave-Off Klaxon",
    },
    svgBadgeType: "f14",
  },
  {
    id: "usmc87",
    theater: "maritime",
    unit: "1ST MARINES",
    name: "GySgt. Bugs Bunny",
    eraTag: "THE OLD BREED // CARIBBEAN & CUBA LIBERATION",
    theaterBadge: "1ST MARINES",
    systemSpec: "M16A2 · AAV-7A1",
    insigniaUrl: "assets/insignia1987/usmc_1st_div.svg",
    insigniaAlt: "1st Marine Division The Old Breed official Guadalcanal blue diamond insignia",
    copy: "1st Marine Division ('The Old Breed') beachhead spearhead landing at Cuba to liberate the island from Fidel Castro with AAV-7 amtracs & M16A2.",
    accent: "#4bb8a9",
    voiceProfile: "Mel Blanc Veteran Gunny Marine Profile",
    quote:
      "Nyeaaah, what's up, Fidel? Same bunny, 1st Marines helmet! Looks like I took a left turn at Albuquerque and landed straight on a Cuban beachhead!",
    hardware: {
      weapons: "M16A2 3-Round Burst & M240G Machine Gun",
      propulsion: "AAV-7A1 Amtrac & LCAC Hovercraft",
      ordnance: "M47 Dragon Guided ATGM & Satchel Charge",
      comms: "AN/PRC-77 Beachhead Command & Radio",
    },
    svgBadgeType: "usmc87",
  },
];

export const DECK_1987_PROGRESSION_AXES = [
  "DAY 01 · DEFCON 2",
  "DAY 04 · REFORGER",
  "DAY 09 · FULDA",
  "DAY 14 · GIUK",
  "DAY 21 · ENDGAME",
] as const;

export const DECK_1987_PROGRESSION_ROWS: ColdWarProgressionRow[] = [
  {
    theater: "central",
    unit: "1ST SFOD-D · DELTA & 75TH RANGERS",
    cast: "COYOTE · ROAD RUNNER · DAFFY",
    badgeType: "delta",
    trackStart: 2,
    trackEnd: 10,
    milestones: [
      {
        phase: "DAY 01–03",
        label: "Berlin S-Bahn Raid & Bridge Demolition",
        colStart: 2,
        colSpan: 3,
        hardwareCode: "CAR-15 / M16A2 / C4",
        brief:
          "Daffy's Rangers drop onto Gatow Airfield while Coyote & Road Runner wire Spree crossings with ACME-grade directional charges.",
      },
      {
        phase: "DAY 07–12",
        label: "Fulda Ridge · Spetsnaz Hunter-Killer",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "M249 SAW / LASER DESIGNATOR",
        brief:
          "Recon teams paint Warsaw Pact mobile SAM batteries through forest fog so F-117 Nighthawks can strike blind.",
      },
      {
        phase: "DAY 16–21",
        label: "Leipzig Rail Hub · Ceasefire Linkup",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "MP5SD3 / BLACKHAWK EXFIL",
        brief:
          "Final sabotage sweep severing Red Army reserve rail arteries before NATO armor forces the armistice.",
        epilogue: true,
      },
    ],
  },
  {
    theater: "central",
    unit: "1ST CAVALRY & 415TH TFS (F-117A)",
    cast: "GOOFY (M1A1) · MARVIN (F-117A)",
    badgeType: "abrams",
    trackStart: 2,
    trackEnd: 10,
    milestones: [
      {
        phase: "DAY 02–05",
        label: "1st Cav M1A1 · Bad Hersfeld Defense",
        colStart: 2,
        colSpan: 3,
        hardwareCode: "120MM M256 / CHOBHAM",
        brief:
          "Goofy leads 1st Cavalry Division M1A1s hull-down at dawn, sniping T-80BV platoons at 3,000 meters with depleted uranium sabot rounds.",
      },
      {
        phase: "DAY 06–13",
        label: "F-117A Black-Project Deep Interdiction",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "GBU-27 PAVEWAY III / STEALTH",
        brief:
          "Marvin pilots previously secret Nighthawks at treetop level through East German radar gaps to decapitate command bunkers.",
      },
      {
        phase: "DAY 15–21",
        label: "Operation Autumn Forge Counterthrust",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "AGT1500 THUNDER RUN",
        brief:
          "Coordinated armor-stealth blitz smashing forward Pact logistics under thermal sights until ceasefire horns blow.",
        epilogue: true,
      },
    ],
  },
  {
    theater: "central",
    unit: "CIA · CARTOON INTELLIGENCE AGENCY",
    cast: "AGENT ZÉ CARIOCA (HAVANA STATION)",
    badgeType: "cia",
    trackStart: 3,
    trackEnd: 10,
    milestones: [
      {
        phase: "DAY 01–04",
        label: "Havana Malecón Dead-Drop & Envoy Tail",
        colStart: 3,
        colSpan: 2,
        hardwareCode: "WALTHER PPK / MICROFICHE",
        brief:
          "Zé slips through Old Havana twilight alleys tracking Soviet naval attachés bound for Cienfuegos.",
      },
      {
        phase: "DAY 08–14",
        label: "Cienfuegos Naval Base · Pier Reconnaissance",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "TELEPHOTO / SHORTWAVE V02A",
        brief:
          "Photographs Soviet missile reloads & attack submarines at Cienfuegos—routing fleet warnings to Donald's destroyer task force.",
      },
      {
        phase: "DAY 17–21",
        label: "Cienfuegos Bay Exfil & Burn Notice",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "EXFIL BOAT / GUANTANAMO AIRLIFT",
        brief:
          "Moonlit harbor extraction off Cienfuegos Bay with the entire Soviet Caribbean dossier sealed for Vault unlock.",
        epilogue: true,
      },
    ],
  },
  {
    theater: "maritime",
    unit: "USN MISSILE DESTROYER · AEGIS SCREEN",
    cast: "PO1 DONALD DUCK",
    badgeType: "aegis_dd",
    trackStart: 2,
    trackEnd: 10,
    milestones: [
      {
        phase: "DAY 01–05",
        label: "Iceland–UK GIUK Barrier · Vampire Wave",
        colStart: 2,
        colSpan: 3,
        hardwareCode: "SPY-1 / SM-2 / PHALANX CIWS",
        brief:
          "Donald's guided-missile destroyer anchors the NATO SOSUS line against Tu-22M Backfire missile raids.",
      },
      {
        phase: "DAY 08–14",
        label: "Norwegian Sea · Harpoon & ASROC Hunt",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "RGM-84 HARPOON / LAMPS III",
        brief:
          "Surface duel against Kirov battlecruiser screens and Victor III submarines in 20-foot North Atlantic swells.",
      },
      {
        phase: "DAY 16–21",
        label: "Kola Peninsula · Tomahawk Salvage Salvo",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "BGM-109 TOMAHAWK VLS",
        brief:
          "Unleashes vertical-launch cruise missiles clearing northern airbases for Panchito and Bugs's Marine brigade.",
        epilogue: true,
      },
    ],
  },
  {
    theater: "maritime",
    unit: "CARRIER AIR WING · HORNET & TOMCAT",
    cast: "CDR. PANCHITO (F/A-18) · ENS. LAUNCHPAD (F-14)",
    badgeType: "fa18",
    trackStart: 2,
    trackEnd: 10,
    milestones: [
      {
        phase: "DAY 02–06",
        label: "F-14 Carrier Qualification & Wave-Off Chaos",
        colStart: 2,
        colSpan: 3,
        hardwareCode: "F-14A TOMCAT / AIM-54C",
        brief:
          "1987 rookie Launchpad McQuack survives three crooked trap landings while learning Fox-3 Phoenix intercepts under Panchito's wing.",
      },
      {
        phase: "DAY 07–14",
        label: "F/A-18 Hornet · Flanker Dogfights & Harpoon Run",
        colStart: 5,
        colSpan: 3,
        hardwareCode: "F/A-18A HORNET / AGM-84",
        brief:
          "Dual-plane carrier strikes over Bear Island—Panchito shreds MiG-29s while Launchpad accidentally skids a belly strike straight through a hangar!",
      },
      {
        phase: "DAY 15–21",
        label: "Arctic Top-Cover & Unscratched Trap",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "AIM-9M / BARRICADE CATCH",
        brief:
          "Launchpad nails his first clean carrier wire (with only minor tailhook sparks) as Panchito seals northern air superiority.",
        epilogue: true,
      },
    ],
  },
  {
    theater: "maritime",
    unit: "1ST MARINE DIVISION · AMPHIBIOUS ASSAULT FORCE",
    cast: "GYSGT. BUGS BUNNY",
    badgeType: "usmc87",
    trackStart: 3,
    trackEnd: 10,
    milestones: [
      {
        phase: "DAY 03–07",
        label: "AAV-7 Beachhead Assault · Cuban Coastline",
        colStart: 3,
        colSpan: 3,
        hardwareCode: "PASGT KEVLAR / AAV-7A1",
        brief:
          "Bugs's 1st Marines storm the Cuban beachhead from AAV-7 amtracs to liberate the island from Fidel Castro—wielding 3-round-burst M16A2s and Woodland flak vests.",
      },
      {
        phase: "DAY 09–15",
        label: "AN/PVS-7 Night Bunker & Coastal Battery Breach",
        colStart: 6,
        colSpan: 2,
        hardwareCode: "AN/PVS-7 NVG / DRAGON ATGM",
        brief:
          "Emerald night-vision sweeps cracking Castro's coastal missile batteries threatening carrier air wings and naval convoys.",
      },
      {
        phase: "DAY 16–21",
        label: "Cienfuegos & Havana Port Liberation",
        colStart: 8,
        colSpan: 3,
        hardwareCode: "M240G / CH-53E",
        brief:
          "1st Marines liberate Cuban naval ports alongside CIA operative Zé Carioca while Donald's guided missile cruiser provides naval gunfire offshore.",
        epilogue: true,
      },
    ],
  },
];

export const DECK_1987_COOP_SCENARIOS: Record<Deck1987TheaterKey, ColdWarCoopScenario> = {
  central: {
    theater: "central",
    label: "CENTRAL FRONT · FULDA GAP",
    p1Unit: "P01 · COYOTE & DAFFY · DELTA / RANGERS",
    p1Action: "Paints T-80s with ACME laser designator",
    p2Unit: "P02 · GOOFY · M1A1 ABRAMS",
    p2Action: "120mm sabot pins ZSU-23-4 Shilka AA",
    p3Unit: "P03 · MARVIN · F-117 NIGHTHAWK",
    p3Action: "Stealth drops GBU-27 Paveway on bunker",
    targetName: "WARSAW PACT SAM + ARMOR NODE",
    suppressedTag: "SHILKA RADAR BLINDED",
    strikeTag: "2,000-LB PAVEWAY BREACH",
    markDetail:
      "Delta Force Wile E. Coyote and Ranger SSgt. Daffy sprint behind Fulda ridge cover—painting the Soviet command bunker with an ACME-upgraded laser designator while CIA intel flashes on HUD.",
    suppressDetail:
      "Goofy punches his 63-ton M1A1 Abrams through misty German pines, slamming 120mm APFSDS sabot and .50-cal fire into the Shilka AA battery guarding the valley.",
    strikeDetail:
      "Undetected by blinded radars, Maj. Marvin glides his faceted F-117 Nighthawk across treetops and threads a GBU-27 Paveway straight down the laser beam.",
    altAltitudeLabel: "ALT 18,000 FT · STEALTH CORRIDOR",
    flankZoneLabel: "FULDA TREE LINE · 120MM BREACH LANE",
  },
  maritime: {
    theater: "maritime",
    label: "MARITIME & AMPHIBIOUS · CUBA & GIUK",
    p1Unit: "P01 · BUGS BUNNY · 1ST MARINES",
    p1Action: "Leads AAV-7 beachhead assault on Cuba",
    p2Unit: "P02 · DONALD DUCK · MISSILE DESTROYER",
    p2Action: "SM-2 & Tomahawk shred coastal escort",
    p3Unit: "P03 · PANCHITO (F/A-18) & LAUNCHPAD (F-14)",
    p3Action: "Harpoon + Phoenix sweep clears sea lanes",
    targetName: "COASTAL SILKWORM / CASTRO MISSILE BATTERY",
    suppressedTag: "COASTAL RADAR JAMMED",
    strikeTag: "HORNET & TOMCAT BREACH",
    markDetail:
      "GySgt. Bugs Bunny leads 1st Marine Division AAV-7 amtracs onto the Cuban beachhead to liberate the island, laser-tagging Castro's coastal missile batteries under AN/PVS-7 night vision.",
    suppressDetail:
      "PO1 Donald Duck's missile-age destroyer lights up the sky—vertical-launch SM-2s swat incoming jets while Phalanx CIWS shreds sea-skimmers off the bow.",
    strikeDetail:
      "Cdr. Panchito's F/A-18 Hornet rolls in with AGM-65 Mavericks as rookie Ens. Launchpad McQuack accidentally releases all his F-14 flares—scoring a chaotic bullseye anyway.",
    altAltitudeLabel: "ANGELS 22 · CARRIER STRIKE CAP",
    flankZoneLabel: "GIUK SEA LANE · VLS SURFACE SUPPORT",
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
