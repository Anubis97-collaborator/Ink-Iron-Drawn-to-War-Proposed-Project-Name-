export type EnemyTheaterId = "pacific" | "europe";

export interface ArchivalReel {
  id: string;
  title: string;
  year: string;
  agency: string;
  director: string;
  archiveId: string;
  duration: string;
  briefingNote: string;
}

export interface EnemyFactionDossier {
  id: string;
  orderCode: string;
  name: string;
  designation: string;
  campaignPhase: string;
  tacticalSummary: string;
  equipment: string;
  reelId: string;
}

export interface TheaterEnemyBriefing {
  id: EnemyTheaterId;
  tabLabel: string;
  shortCountLabel: string;
  theaterTitle: string;
  compositionNote: string;
  combatants: EnemyFactionDossier[];
  reels: ArchivalReel[];
}

export const KNOW_YOUR_ENEMIES_THEATERS: Record<EnemyTheaterId, TheaterEnemyBriefing> = {
  pacific: {
    id: "pacific",
    tabLabel: "PACIFIC FRONT · JAPAN",
    shortCountLabel: "SOLE EMPIRE · IJA & IJN",
    theaterTitle: "Imperial Japan: Sole Pacific Combatant",
    compositionNote:
      "Unlike Europe’s patchwork of puppet regimes and Axis partners, the Pacific pits Allied troops against one unified adversary across land, sea, and sky: the Imperial Japanese Army and Imperial Japanese Navy.",
    combatants: [
      {
        id: "ija",
        orderCode: "01",
        name: "Imperial Japanese Army",
        designation: "Rikugun · Island Garrisons & Jungle Divisions",
        campaignPhase: "1941–1945 · Bataan, Guadalcanal, Peleliu & Okinawa",
        tacticalSummary:
          "Mastered deep coral cave networks, night infiltration, reverse-slope machine-gun ambushes, and fanatical no-surrender counterattacks across fortified Pacific islands.",
        equipment: "Arisaka Type 99 rifle · Type 89 knee mortar · Type 95 Ha-Go light tank",
        reelId: "kye_japan",
      },
      {
        id: "ijn",
        orderCode: "02",
        name: "Imperial Japanese Navy & SNLF",
        designation: "Kaigun · Carrier Strike Fleet & Naval Landing Forces",
        campaignPhase: "1941–1945 · Pearl Harbor, Midway, Tarawa & Leyte Gulf",
        tacticalSummary:
          "Fielded long-range A6M Zero air wings, night-torpedo cruiser squadrons, reinforced concrete coastal batteries (SNLF), and late-war kamikaze waves against U.S. task forces.",
        equipment: "A6M Zero fighter · 25mm Type 96 AA · Type 93 Long Lance torpedo",
        reelId: "fleet_stayed",
      },
    ],
    reels: [
      {
        id: "kye_japan",
        title: "Know Your Enemy: Japan",
        year: "1945",
        agency: "U.S. War Department · Army Pictorial Service",
        director: "Frank Capra & Joris Ivens",
        archiveId: "know-your-enemy-japan-ww-2-propaganda-documentary-1945_202112",
        duration: "62 min",
        briefingNote:
          "Official War Department orientation feature explaining Imperial Japanese Army doctrine, State Shinto indoctrination, and why island garrisons fought to the last bunker.",
      },
      {
        id: "fleet_stayed",
        title: "The Fleet That Came to Stay",
        year: "1945",
        agency: "U.S. Navy Department · Combat Film Unit",
        director: "Lt. Cmdr. Collier Young",
        archiveId: "the-fleet-that-came-to-stay",
        duration: "21 min",
        briefingNote:
          "Combat photography shot aboard Fifth Fleet carriers and radar-picket destroyers off Okinawa, showing Imperial Japanese Navy air raids, suicide sorties, and surface gunnery.",
      },
    ],
  },
  europe: {
    id: "europe",
    tabLabel: "EUROPEAN FRONT · AXIS & COLLABORATORS",
    shortCountLabel: "VICHY · ITALY · NAZI GERMANY",
    theaterTitle: "Vichy, Italy & Collaborators Before Nazi Germany",
    compositionNote:
      "American troops in the European Theater first fought through Hitler’s collaborators and Axis partners—Vichy Regime garrisons in French North Africa and Italian Fascist divisions—before confronting Germany’s Wehrmacht and SS.",
    combatants: [
      {
        id: "vichy",
        orderCode: "01",
        name: "Vichy Regime Troops",
        designation: "État Français · Collaborationist Armistice Garrisons",
        campaignPhase: "Nov 1942 · Operation Torch (Casablanca, Oran & Algiers)",
        tacticalSummary:
          "French officers loyal to Marshal Pétain ordered coastal batteries, destroyers, and foreign-legion forts to fire on U.S. landings in Morocco and Algeria prior to the cease-fire.",
        equipment: "MAS-36 rifle · Somua S35 / Renault R35 · Coastal 138mm naval guns",
        reelId: "north_africa",
      },
      {
        id: "italy",
        orderCode: "02",
        name: "Italian Fascist Forces",
        designation: "Regio Esercito & MVSN Blackshirts · Mediterranean Axis",
        campaignPhase: "1942–1943 · Tunisia, Pantelleria & Operation Husky (Sicily)",
        tacticalSummary:
          "Defended mountain passes, artillery ridges, and coastal pillboxes across Tunisia and Sicily alongside German detachments until Italy’s September 1943 armistice.",
        equipment: "Carcano M91 · Breda M30 LMG · Semovente 75/18 self-propelled gun",
        reelId: "tunisian_victory",
      },
      {
        id: "germany",
        orderCode: "03",
        name: "Nazi Germany (Wehrmacht & SS)",
        designation: "Heer, Luftwaffe & Waffen-SS · Core Reich Forces",
        campaignPhase: "1943–1945 · Salerno, Anzio, Normandy, Bastogne & Rhine",
        tacticalSummary:
          "After bypassing Vichy and breaking Fascist Italy, Allied armies faced interlocking MG 42 bunkers, 88mm anti-tank traps, and armored Wehrmacht and SS counteroffensives.",
        equipment: "MG 42 machine gun · 88mm FlaK 36 · Panzer IV & Tiger heavy armor",
        reelId: "divide_conquer",
      },
    ],
    reels: [
      {
        id: "north_africa",
        title: "At the Front in North Africa",
        year: "1943",
        agency: "U.S. Army Signal Corps · Office of War Information",
        director: "Col. Darryl F. Zanuck & Cmdr. John Ford",
        archiveId: "gov.archives.arc.649626",
        duration: "41 min",
        briefingNote:
          "Technicolor Signal Corps field record of Operation Torch landings and the Tunisian approaches—documenting Allied contact with Vichy North African sectors and Axis armor.",
      },
      {
        id: "tunisian_victory",
        title: "Tunisian Victory",
        year: "1944",
        agency: "U.S. Army Signal Corps & British Service Film Units",
        director: "Frank Capra & Hugh Stewart",
        archiveId: "TunisianVictory1944",
        duration: "76 min",
        briefingNote:
          "Joint Allied campaign documentary chronicling how American and British forces overcame Italian Fascist mountain defenses and Rommel’s Axis line across Tunisia.",
      },
      {
        id: "divide_conquer",
        title: "Why We Fight: Divide and Conquer",
        year: "1943",
        agency: "U.S. War Department · Special Service Division",
        director: "Frank Capra & Anatole Litvak",
        archiveId: "Dividean1943",
        duration: "57 min",
        briefingNote:
          "War Department briefing dissecting Nazi Germany’s Blitzkrieg doctrine, occupation puppet states, Vichy collaboration, and Wehrmacht combined arms.",
      },
      {
        id: "your_job_germany",
        title: "Your Job in Germany",
        year: "1945",
        agency: "U.S. Army Pictorial Service · Orientation Film OF-8",
        director: "Frank Capra & Theodor Geisel",
        archiveId: "war-dept-of-8-your-job-in-germany-1945",
        duration: "11 min",
        briefingNote:
          "End-of-war U.S. Army orientation short warning Allied occupation troops against underestimating Nazi ideology inside defeated German towns.",
      },
    ],
  },
};

export function getEnemyTheaterBriefing(theaterId: EnemyTheaterId): TheaterEnemyBriefing {
  return KNOW_YOUR_ENEMIES_THEATERS[theaterId];
}

export function getArchivalReelEmbedUrl(archiveId: string): string {
  return `https://archive.org/embed/${encodeURIComponent(archiveId)}`;
}

export function getArchivalReelSourceUrl(archiveId: string): string {
  return `https://archive.org/details/${encodeURIComponent(archiveId)}`;
}
