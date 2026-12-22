import type { FirefightEraConfig } from "../utils/firefightEngine";

export const FIREFIGHT_1941_PACIFIC_HEROES = [
  {
    id: "bugs",
    name: "Bugs Bunny",
    unit: "1st Marine Div · Peleliu / Okinawa",
    perkLabel: "Burrow Decoy · M1A1 Thompson Sweep",
    bonusCoverage: { infantry: 22, armor: 12, airNaval: 12 },
  },
  {
    id: "donald",
    name: "Donald Duck",
    unit: "USN Pacific Fleet · Task Force 58",
    perkLabel: "Twin 40mm Bofors & Destroyer Spotting",
    bonusCoverage: { infantry: 14, armor: 14, airNaval: 26 },
  },
  {
    id: "panchito",
    name: "Panchito",
    unit: "VF-1 · USS Enterprise CV-6",
    perkLabel: "F6F Hellcat Strafe & Twin Six-Shooters",
    bonusCoverage: { infantry: 16, armor: 16, airNaval: 24 },
  },
  {
    id: "elmer",
    name: "Elmer Fudd",
    unit: "1st Cavalry Div · 6th Army (Luzon / Manila)",
    perkLabel: "Hushed Recon Ambush & M1 Garand Squad Drill",
    bonusCoverage: { infantry: 24, armor: 14, airNaval: 10 },
  },
  {
    id: "cecil",
    name: "Cecil Turtle",
    unit: "1st Cav Armor Scout · M4 Sherman (Shorts)",
    perkLabel: "Unhurried 75mm Sherman Hull-Down Fire Support",
    bonusCoverage: { infantry: 16, armor: 26, airNaval: 8 },
  },
];

export const FIREFIGHT_1941_EUROPE_HEROES = [
  {
    id: "jose",
    name: "José",
    unit: "9th Infantry / FEB Liaison",
    perkLabel: "Umbrella Smoke Screen & Artillery Spotting",
    bonusCoverage: { infantry: 20, armor: 12, airNaval: 14 },
  },
  {
    id: "mickey",
    name: "Mickey",
    unit: "9th Infantry Div · Normandy / Rhine",
    perkLabel: "Squad Inspirational Rally & M1 Garand",
    bonusCoverage: { infantry: 22, armor: 14, airNaval: 12 },
  },
  {
    id: "goofy",
    name: "Goofy",
    unit: "2nd Armored · Hell on Wheels",
    perkLabel: "M4 Sherman Armor Punch & Recovery Rig",
    bonusCoverage: { infantry: 14, armor: 26, airNaval: 10 },
  },
  {
    id: "daffy",
    name: "Daffy",
    unit: "101st Airborne / 9th ID",
    perkLabel: "Chaos Crossfire & Demolition Satchels",
    bonusCoverage: { infantry: 22, armor: 16, airNaval: 10 },
  },
  {
    id: "mortimer",
    name: "Mortimer",
    unit: "9th Infantry Recon · Bastogne",
    perkLabel: "Long-Barrel Carbine & Flank Ambush Traps",
    bonusCoverage: { infantry: 18, armor: 18, airNaval: 12 },
  },
  {
    id: "porky",
    name: "Porky",
    unit: "8th Air Force · P-47 Thunderbolt",
    perkLabel: "High-Altitude Escort & Rocket Strafe",
    bonusCoverage: { infantry: 12, armor: 18, airNaval: 26 },
  },
];

export const FIREFIGHT_1941_CONFIG: FirefightEraConfig = {
  era: "1941",
  startingCredits: 220,
  baseCoverage: {
    infantry: 24,
    armor: 14,
    airNaval: 12,
  },
  theaters: [
    {
      id: "pacific",
      tabLabel: "PACIFIC · CORAL SHORE",
      mapTitle: "Peleliu & Okinawa Coral Bastion",
      mapSubtitle: "Infantry Banzai Waves → Type 97 Armor → IJN Naval Gunfire & Zeros",
      airNavalDomainLabel: "NAVAL & AIR",
      heroes: FIREFIGHT_1941_PACIFIC_HEROES,
      dlcTeaser: "Additional Pacific wartime Toons arrive via post-launch DLC & updates.",
      waves: [
        {
          waveNumber: 1,
          title: "Jungle Infiltration Probe",
          summary:
            "IJA rifle squads and knee-mortar teams crawl out of coral spiderholes at dusk.",
          threatsLabel: "IJA Riflemen · Type 89 Mortars",
          rewardCredits: 160,
          enemyMix: { infantry: 38, armor: 10, airNaval: 8 },
        },
        {
          waveNumber: 2,
          title: "Ha-Go & Pillbox Push",
          summary:
            "Light amphibious tanks flank your foxhole line under Type 92 heavy machine-gun cover.",
          threatsLabel: "Type 95 Ha-Go Tanks · Pillbox Teams",
          rewardCredits: 190,
          enemyMix: { infantry: 48, armor: 34, airNaval: 16 },
        },
        {
          waveNumber: 3,
          title: "Shuri Tank Wedge",
          summary:
            "Medium Type 97 Chi-Ha armor rolls through bunker smoke backed by Type 14 satchel sappers.",
          threatsLabel: "Type 97 Chi-Ha · Demolition Squads",
          rewardCredits: 220,
          enemyMix: { infantry: 56, armor: 58, airNaval: 24 },
        },
        {
          waveNumber: 4,
          title: "IJN Destroyer & Zero Raid",
          summary:
            "Aichi dive bombers and A6M Zeros strafe the beach while an IJN destroyer shells the reef.",
          threatsLabel: "A6M Zeros · IJN Destroyer Shelling",
          rewardCredits: 260,
          enemyMix: { infantry: 54, armor: 46, airNaval: 68 },
        },
        {
          waveNumber: 5,
          title: "Combined Beachhead Onslaught",
          summary:
            "Full IJA infantry banzai charge, Chi-Ha armor, kamikaze sorties, and offshore IJN salvos hit together.",
          threatsLabel: "All Arms · IJA Armor + IJN Fleet",
          rewardCredits: 320,
          enemyMix: { infantry: 74, armor: 72, airNaval: 82 },
        },
      ],
    },
    {
      id: "europe",
      tabLabel: "EUROPE · CROSSROADS",
      mapTitle: "Bastogne Snow Crossroads",
      mapSubtitle: "Wehrmacht Grenadiers → Tiger I Armor → Luftwaffe Stuka Wings",
      airNavalDomainLabel: "AIR FORCE",
      heroes: FIREFIGHT_1941_EUROPE_HEROES,
      waves: [
        {
          waveNumber: 1,
          title: "Hedgerow & Snow Reconnaissance",
          summary:
            "Volksgrenadier scouts probe timberline foxholes armed with StG-44s and MG-42 fire teams.",
          threatsLabel: "Grenadiers · MG-42 Teams",
          rewardCredits: 160,
          enemyMix: { infantry: 40, armor: 12, airNaval: 10 },
        },
        {
          waveNumber: 2,
          title: "Sdkfz Halftrack & Panzergrenadiers",
          summary:
            "Mechanized infantry dismount at the stone farmhouse behind rolling mortar smoke.",
          threatsLabel: "Sd.Kfz. 251 · Panzergrenadiers",
          rewardCredits: 190,
          enemyMix: { infantry: 52, armor: 36, airNaval: 18 },
        },
        {
          waveNumber: 3,
          title: "Tiger I Heavy Breakthrough",
          summary:
            "Armored Tiger I and Panzer IV columns smash roadblocks with 88mm high-velocity shells.",
          threatsLabel: "Tiger I · Panzer IV Ausf. H",
          rewardCredits: 220,
          enemyMix: { infantry: 52, armor: 66, airNaval: 24 },
        },
        {
          waveNumber: 4,
          title: "Luftwaffe Stuka & Fw-190 Strike",
          summary:
            "Wailing Ju-87 Stukas and low-level Fw-190 fighter-bombers hammer artillery pits.",
          threatsLabel: "Ju-87 Stuka · Fw-190 Jabos",
          rewardCredits: 260,
          enemyMix: { infantry: 56, armor: 52, airNaval: 66 },
        },
        {
          waveNumber: 5,
          title: "Winter Ardennes Counteroffensive",
          summary:
            "Waffen-SS stormtroopers, King Tiger armor, and Luftwaffe strafing runs converge at dawn.",
          threatsLabel: "All Arms · Tiger Tanks + Luftwaffe",
          rewardCredits: 320,
          enemyMix: { infantry: 76, armor: 82, airNaval: 74 },
        },
      ],
    },
  ],
  heroes: FIREFIGHT_1941_PACIFIC_HEROES,
  requisitions: [
    {
      id: "browning_30cal",
      category: "weapon",
      name: "M1919 .30-Cal Tripod Nest",
      cost: 150,
      tag: "ORDNANCE · SUPPRESSION",
      effectText: "Locks lanes against infantry charges and light scout craft.",
      boost: { infantry: 24, armor: 4, airNaval: 4 },
    },
    {
      id: "m9_bazooka",
      category: "weapon",
      name: "M9A1 Bazooka Rocket Drop",
      cost: 190,
      tag: "ORDNANCE · ANTI-ARMOR",
      effectText: "Cracks Type 97, Panzer IV, and Tiger side skirts during waves 3–5.",
      boost: { infantry: 6, armor: 28, airNaval: 6 },
    },
    {
      id: "bofors_shore",
      category: "weapon",
      name: "Quad-40mm AA & Naval Salvo",
      cost: 210,
      tag: "ORDNANCE · AIR & SEA",
      effectText: "Clears Stukas, Zeros, and calls counter-battery on offshore ships.",
      boost: { infantry: 8, armor: 10, airNaval: 32 },
    },
    {
      id: "spinach_can",
      category: "toon",
      name: "Popeye Spinach Overdrive",
      cost: 170,
      tag: "TOON POWER-UP · BRAWL",
      effectText: "Instant temporary invulnerability—punches tank turrets clean off.",
      boost: { infantry: 18, armor: 22, airNaval: 8 },
    },
    {
      id: "acme_anvil_rain",
      category: "toon",
      name: "ACME 2-Ton Anvil Barrage",
      cost: 210,
      tag: "TOON POWER-UP · STRIKE",
      effectText: "Drops cast-iron anvils onto tank columns and low-flying dive bombers.",
      boost: { infantry: 12, armor: 24, airNaval: 20 },
    },
    {
      id: "fake_tunnel",
      category: "toon",
      name: "Painted Tunnel Armor Detour",
      cost: 220,
      tag: "TOON POWER-UP · CONTROL",
      effectText: "Tricks charging enemy armor and torpedo boats straight into cliff walls.",
      boost: { infantry: 14, armor: 20, airNaval: 24 },
    },
  ],
};

export const FIREFIGHT_1987_MARITIME_HEROES = [
  {
    id: "asw_donald87",
    name: "Donald Duck",
    unit: "USN · Fleet & ASW",
    perkLabel: "SM-2 Air Screen & ASROC Sub Hunter",
    bonusCoverage: { infantry: 10, armor: 16, airNaval: 28 },
  },
  {
    id: "cia_caballeros87",
    name: "Zé, Nestor & Pedrão",
    unit: "CIA · Social Stealth",
    perkLabel: "Tour-Guide & Press Decoy Sabotage",
    bonusCoverage: { infantry: 22, armor: 12, airNaval: 16 },
  },
  {
    id: "navair_panchito87",
    name: "Panchito",
    unit: "Naval Aviation · F/A-18",
    perkLabel: "Fleet Defense, Harpoon & CAS Sweeps",
    bonusCoverage: { infantry: 12, armor: 16, airNaval: 28 },
  },
  {
    id: "usmc_bugs87",
    name: "Bugs Bunny",
    unit: "1st Marine Division",
    perkLabel: "AAV-7 Breach & Crimea Trench Hold",
    bonusCoverage: { infantry: 24, armor: 16, airNaval: 10 },
  },
  {
    id: "seal_drake87",
    name: "Drake Mallard",
    unit: "SEAL Team 1 · NSWG-1",
    perkLabel: "1980s VBSS Boarding & Limpet Mines",
    bonusCoverage: { infantry: 20, armor: 14, airNaval: 18 },
  },
];

export const FIREFIGHT_1987_EUROPE_HEROES = [
  {
    id: "mech_mortimer87",
    name: "Mortimer Mouse",
    unit: "8th Infantry Div · Mech",
    perkLabel: "M113 .50-Cal & Bradley Squad Hold",
    bonusCoverage: { infantry: 24, armor: 16, airNaval: 10 },
  },
  {
    id: "armor_goofy87",
    name: "Sgt. Goofy",
    unit: "2nd Armd · M60A3 → M1A1",
    perkLabel: "M60A3 Thermal → M1A1 120mm Sabot Surge",
    bonusCoverage: { infantry: 12, armor: 28, airNaval: 10 },
  },
  {
    id: "a10_porky87",
    name: "Porky Pig",
    unit: "354th FS · A-10 Warthog",
    perkLabel: "30mm GAU-8 Tank Busting & Maverick CAS",
    bonusCoverage: { infantry: 14, armor: 20, airNaval: 24 },
  },
  {
    id: "delta_coyote87",
    name: "Wile E. Coyote",
    unit: "Delta Force · ACME Kit",
    perkLabel: "ACME Anti-Armor Traps & Laser Marker",
    bonusCoverage: { infantry: 18, armor: 22, airNaval: 12 },
  },
  {
    id: "apache_elmer87",
    name: "Elmer Fudd",
    unit: "1-6 Cav · AH-64 Apache",
    perkLabel: "Hellfire Salvo ('I'm Hunting Ivans!')",
    bonusCoverage: { infantry: 12, armor: 22, airNaval: 22 },
  },
];

export const FIREFIGHT_1987_CONFIG: FirefightEraConfig = {
  era: "1987",
  startingCredits: 220,
  baseCoverage: {
    infantry: 24,
    armor: 16,
    airNaval: 14,
  },
  theaters: [
    {
      id: "naval",
      tabLabel: "PART II · MARITIME (ATLANTIC → KYIV)",
      mapTitle: "Cuba Libre, Hormuz & Crimean Beachhead",
      mapSubtitle: "Cuban FAR & KPA (1987) → IRGC Tanker War (1988) → Soviet Ukraine (1989)",
      airNavalDomainLabel: "NAVAL & AIR",
      heroes: FIREFIGHT_1987_MARITIME_HEROES,
      waves: [
        {
          waveNumber: 1,
          title: "Atlantic & Cuba Libre Coastal Screen",
          summary:
            "Cuban FAR motorized rifle squads lock down harbor docks under Strela MANPADS overwatch.",
          threatsLabel: "Cuban FAR Infantry · Strela Teams",
          rewardCredits: 160,
          enemyMix: { infantry: 38, armor: 14, airNaval: 14 },
        },
        {
          waveNumber: 2,
          title: "1987 Korean Peninsula Coastal Probe",
          summary:
            "North Korean KPA landing craft, long-range artillery, and coastal patrol submarines press the flank.",
          threatsLabel: "DPRK KPA Infantry · Coastal Subs",
          rewardCredits: 190,
          enemyMix: { infantry: 48, armor: 34, airNaval: 36 },
        },
        {
          waveNumber: 3,
          title: "1988 Praying Mantis · IRGC Swarm",
          summary:
            "Iranian IRGC Boghammars, naval mines, and HY-2 Silkworm batteries contest oil-platform lanes.",
          threatsLabel: "IRGC Boghammars · HY-2 Silkworm",
          rewardCredits: 220,
          enemyMix: { infantry: 50, armor: 46, airNaval: 62 },
        },
        {
          waveNumber: 4,
          title: "1989 Crimea Beachhead & Zubr Counter",
          summary:
            "Black Sea Naval Infantry counterattack Sevastopol shores under Slava cruiser fire and Backfire raids.",
          threatsLabel: "Black Sea Fleet · Zubr LCAC & Tu-22M",
          rewardCredits: 260,
          enemyMix: { infantry: 58, armor: 56, airNaval: 76 },
        },
        {
          waveNumber: 5,
          title: "Kyiv Liberation Corridor Surge",
          summary:
            "Soviet Ukrainian Guards armor, coastal missiles, and Black Sea sorties converge to block the drive on Kyiv.",
          threatsLabel: "Soviet Armor + Littoral Air Defense",
          rewardCredits: 320,
          enemyMix: { infantry: 74, armor: 72, airNaval: 86 },
        },
      ],
    },
    {
      id: "europe",
      tabLabel: "PART I · EUROPE (GERMANY → BALTICS)",
      mapTitle: "Fulda Gap to Baltic Rail Corridor",
      mapSubtitle: "East German NVA (1987) → Pact Satellites (1988) → Exhausted USSR Reserves (1989)",
      airNavalDomainLabel: "AIR FORCE",
      heroes: FIREFIGHT_1987_EUROPE_HEROES,
      waves: [
        {
          waveNumber: 1,
          title: "1987 Inter-German Border Probe",
          summary:
            "First-echelon East German NVA motorized rifle squads sweep through Autobahn underpasses.",
          threatsLabel: "NVA Motor Rifles · BMP-1",
          rewardCredits: 160,
          enemyMix: { infantry: 40, armor: 18, airNaval: 12 },
        },
        {
          waveNumber: 2,
          title: "1988 Czech & Hungarian Armor Push",
          summary:
            "Warsaw Pact T-72M platoons and Dana 152mm self-propelled howitzers box in Mortimer's Bradleys.",
          threatsLabel: "Pact T-72M · 152mm Self-Propelled Guns",
          rewardCredits: 190,
          enemyMix: { infantry: 50, armor: 44, airNaval: 22 },
        },
        {
          waveNumber: 3,
          title: "Polish Plain · Soviet T-80U Wedge",
          summary:
            "Guards T-80U spearheads clash head-on with Goofy's newly fielded M1A1 Abrams battalion.",
          threatsLabel: "Soviet T-80U MBT · ZSU-23-4 Shilka",
          rewardCredits: 220,
          enemyMix: { infantry: 54, armor: 72, airNaval: 30 },
        },
        {
          waveNumber: 4,
          title: "Mi-24D Hind & Fulcrum Intercept",
          summary:
            "Low-flying Hind gunships and MiG-29s challenge Porky's 354th FS Warthogs and Elmer's 1-6 Cavalry Apaches.",
          threatsLabel: "Mi-24D Hinds · MiG-29 Fulcrums",
          rewardCredits: 260,
          enemyMix: { infantry: 56, armor: 54, airNaval: 74 },
        },
        {
          waveNumber: 5,
          title: "1989 Baltic Last-Gasp Offensive",
          summary:
            "Fuel-starved, patchwork late-stage Soviet battlegroups throw every remaining tank and Hind into Riga.",
          threatsLabel: "Exhausted USSR Armor + Hind Echelon",
          rewardCredits: 320,
          enemyMix: { infantry: 74, armor: 82, airNaval: 78 },
        },
      ],
    },
  ],
  heroes: FIREFIGHT_1987_EUROPE_HEROES,
  requisitions: [
    {
      id: "saw_claymore",
      category: "weapon",
      name: "M249 SAW & Claymore Belt",
      cost: 150,
      tag: "ORDNANCE · PERIMETER",
      effectText: "Holds tight checkpoints against NVA squads, KPA scouts, and Crimea landings.",
      boost: { infantry: 24, armor: 6, airNaval: 4 },
    },
    {
      id: "tow2_dragon",
      category: "weapon",
      name: "Bradley TOW-2 & 120mm DU Sabot",
      cost: 200,
      tag: "ORDNANCE · ANTI-ARMOR",
      effectText: "Upgrades Goofy & Mortimer to defeat explosive reactive armor on T-80Us.",
      boost: { infantry: 6, armor: 30, airNaval: 8 },
    },
    {
      id: "stinger_aegis",
      category: "weapon",
      name: "Hellfire, Stinger & SM-2 Battery",
      cost: 220,
      tag: "ORDNANCE · AIR & SEA",
      effectText: "Splashes Mi-24 Hinds, MiG-29s, Boghammars, and Soviet attack submarines.",
      boost: { infantry: 8, armor: 8, airNaval: 34 },
    },
    {
      id: "portable_hole",
      category: "toon",
      name: "ACME Portable Hole Ambush",
      cost: 180,
      tag: "TOON POWER-UP · TRAP",
      effectText: "Drops Soviet tanks and gunboats straight out of the playfield.",
      boost: { infantry: 16, armor: 24, airNaval: 12 },
    },
    {
      id: "laser_piano",
      category: "toon",
      name: "Warthog-Guided Piano Strafe",
      cost: 210,
      tag: "TOON POWER-UP · CAS",
      effectText: "Porky's A-10 & Elmer's Apache drop grand pianos alongside 30mm GAU-8 runs.",
      boost: { infantry: 14, armor: 22, airNaval: 22 },
    },
    {
      id: "kevlar_spring",
      category: "toon",
      name: "Tour-Bus & Bubble Deflector",
      cost: 220,
      tag: "TOON POWER-UP · SHIELD",
      effectText: "CIA tour-operator decoys & spring bubbles bounce Silkworm seekers right back.",
      boost: { infantry: 16, armor: 18, airNaval: 24 },
    },
  ],
};

export function getFirefightEraConfig(era: "1941" | "1987"): FirefightEraConfig {
  return era === "1987" ? FIREFIGHT_1987_CONFIG : FIREFIGHT_1941_CONFIG;
}
