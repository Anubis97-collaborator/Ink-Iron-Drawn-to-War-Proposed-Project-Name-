export type ColdWarEnemyTheaterId = "naval" | "europe";

export interface ColdWarArchivalReel {
  id: string;
  title: string;
  year: string;
  agency: string;
  director: string;
  archiveId: string;
  duration: string;
  briefingNote: string;
}

export interface ColdWarEnemyDossier {
  id: string;
  orderCode: string;
  name: string;
  designation: string;
  campaignPhase: string;
  tacticalSummary: string;
  equipment: string;
  reelId: string;
}

export interface WarsawPactAllyDossier {
  id: "hungary" | "poland" | "czechoslovakia";
  country: string;
  forceName: string;
  sector: string;
  roleSummary: string;
  equipment: string;
  reelId: string;
}

export interface ColdWarEnemyTheaterBriefing {
  id: ColdWarEnemyTheaterId;
  tabLabel: string;
  shortCountLabel: string;
  theaterTitle: string;
  compositionNote: string;
  combatants: ColdWarEnemyDossier[];
  warsawPactAllies?: WarsawPactAllyDossier[];
  reels: ColdWarArchivalReel[];
}

export const KNOW_YOUR_ENEMIES_1987_THEATERS: Record<
  ColdWarEnemyTheaterId,
  ColdWarEnemyTheaterBriefing
> = {
  naval: {
    id: "naval",
    tabLabel: "PART II · NAVAL-AIR-AMPHIBIOUS",
    shortCountLabel: "ATLANTIC · CUBA FAR · KOREA KPA (1987) · IRAN IRGC (1988) · SOVIET UKRAINE (1989)",
    theaterTitle: "Atlantic to Kyiv: Four Coastal & Sea-Lane Adversaries (1987–1989)",
    compositionNote:
      "Duology Part II deploys across the Atlantic & Cuba Libre, 1987 Korean Peninsula (KPA), 1988 Iran (Operation Earnest Will & Praying Mantis), and 1989 Crimea toward Kyiv.",
    combatants: [
      {
        id: "cuba_far",
        orderCode: "01",
        name: "Cuban Revolutionary Armed Forces",
        designation: "FAR · Atlantic & Cuba Libre Coastal Garrisons",
        campaignPhase: "1987 · Atlantic & Cuba Libre",
        tacticalSummary:
          "Soviet-advised motorized battalions, coastal anti-ship batteries, and fortified harbor approaches guarding sea lanes across the Caribbean.",
        equipment: "BTR-60PB · SA-6 Gainful · P-15 Termit coastal batteries",
        reelId: "urgent_fury",
      },
      {
        id: "dprk_kpa",
        orderCode: "02",
        name: "North Korea’s KPA",
        designation: "Korean People’s Army · 1987 Peninsula Littoral Front",
        campaignPhase: "1987 · Korean Peninsula DMZ",
        tacticalSummary:
          "Deeply dug-in long-range tube artillery paired with fast coastal landing craft and special-operations infiltration brigades.",
        equipment: "Chonma-ho MBT · M-1978 Koksan 170mm · Romeo patrol subs",
        reelId: "korea_revisited",
      },
      {
        id: "iran_irgc_1988",
        orderCode: "03",
        name: "Iranian IRGC (c. 1988)",
        designation: "Sepah Navy · Earnest Will & Operation Praying Mantis",
        campaignPhase: "1988 · Gulf & Strait of Hormuz",
        tacticalSummary:
          "High-speed Boghammar swarm boats, moored contact mines, and shore-launched Silkworm missiles contesting tanker escort lanes.",
        equipment: "Boghammar fast craft · HY-2 Silkworm · M-08 naval mines",
        reelId: "uss_missouri_88",
      },
      {
        id: "soviet_ukraine_1989",
        orderCode: "04",
        name: "Soviet Army in Ukraine (c. 1989)",
        designation: "Kiev & Odessa Districts · Crimea Beachhead to Kyiv",
        campaignPhase: "1989 · Crimea Landing → Kyiv",
        tacticalSummary:
          "Late-Cold War Guards mechanized divisions and Black Sea Naval Infantry defending Crimean landing beaches on the road to Kyiv.",
        equipment: "T-80BV · Slava-class cruisers · Zubr LCAC hovercraft",
        reelId: "soviet_sea_power",
      },
    ],
    reels: [
      {
        id: "urgent_fury",
        title: "Operation Urgent Fury: Invasion of Grenada",
        year: "1983",
        agency: "U.S. Department of Defense · Combat Camera",
        director: "Defense Audiovisual Agency",
        archiveId: "OperationUrgentFuryInvasionOfGrenada",
        duration: "28 min",
        briefingNote:
          "Official Pentagon archival combat record documenting U.S. Marine and Ranger amphibious-airborne operations confronting Cuban military personnel and fortified Caribbean strongpoints.",
      },
      {
        id: "korea_revisited",
        title: "Korea Revisited: The KPA Frontier",
        year: "1980s",
        agency: "U.S. Department of Defense · DIMOC",
        director: "Defense Information Media Center",
        archiveId: "gov.dod.dimoc.30237",
        duration: "27 min",
        briefingNote:
          "Pentagon documentary examining North Korean People’s Army fortifications, forward infiltration tunnels, and deterrence posture along the Korean DMZ and littoral flanks.",
      },
      {
        id: "uss_missouri_88",
        title: "Battleship USS Missouri: Persian Gulf",
        year: "1988",
        agency: "U.S. Navy · Combat Camera DVIC",
        director: "Naval Audiovisual Unit",
        archiveId: "330-dvic-801547",
        duration: "14 min",
        briefingNote:
          "1988 U.S. Navy field film recorded during Tanker War convoy escorts in the Persian Gulf against IRGC minefields, patrol craft, and coastal missile threats.",
      },
      {
        id: "soviet_sea_power",
        title: "Soviet Sea Power Today",
        year: "1985",
        agency: "U.S. Navy · Tactical Intelligence Briefing",
        director: "Naval Intelligence Film Unit",
        archiveId: "80434-soviet-sea-power-today",
        duration: "24 min",
        briefingNote:
          "Declassified Cold War naval recognition reel analyzing Black Sea shipyard production in Soviet Ukraine, amphibious assault hulls, and coastal Soviet surface-to-surface reach.",
      },
    ],
  },
  europe: {
    id: "europe",
    tabLabel: "PART I · EUROPEAN AIRLAND",
    shortCountLabel: "EAST GERMAN NVA & SOVIET ARMY (GERMANY → BALTICS · WARSAW PACT)",
    theaterTitle: "Warsaw Pact Liberation: Germany to Baltic States (1987–1989)",
    compositionNote:
      "Duology Part I clashes first with East German NVA and Group of Soviet Forces in Germany (GSFG) before liberating Czechoslovakia, Hungary, Poland, and the Baltics from an exhausting late-stage USSR.",
    combatants: [
      {
        id: "east_german_nva",
        orderCode: "01",
        name: "East German NVA",
        designation: "Nationale Volksarmee · First-Echelon Border & Panzer Divisions",
        campaignPhase: "1987–1988 · Inter-German Border & Northern Plain",
        tacticalSummary:
          "Moscow’s highest-readiness Warsaw Pact satellite army, organized into tank and motorized rifle divisions drilled to breach NATO forward screens.",
        equipment: "T-72M1 · BMP-1 SP2 · MiG-29A Fulcrum & Mi-24D Hind",
        reelId: "nva_panzer",
      },
      {
        id: "soviet_army_gsfg",
        orderCode: "02",
        name: "Soviet Army (GSFG)",
        designation: "Group of Soviet Forces in Germany · Operational Maneuver Groups",
        campaignPhase: "1985–1989 · Fulda Gap & CENTAG Shock Corridors",
        tacticalSummary:
          "Deep-echelon Guards Tank Armies massing reactive-armored T-80s, mobile air-defense umbrellas, and rocket artillery aimed straight at Frankfurt.",
        equipment: "T-80U · ZSU-23-4 Shilka · 2S6 Tunguska & Scud-B",
        reelId: "soviet_parade_85",
      },
    ],
    warsawPactAllies: [
      {
        id: "hungary",
        country: "Hungary",
        forceName: "Hungarian People’s Army (MN · Magyar Néphadsereg)",
        sector: "Danube & Southern Flank toward Austria / Northern Italy",
        roleSummary:
          "Equipped with Soviet license-built armor and river-crossing bridging units supporting the Soviet Southern Group of Forces.",
        equipment: "T-72M · PSzH-IV · D-20 152mm howitzer",
        reelId: "defense_of_europe",
      },
      {
        id: "poland",
        country: "Poland",
        forceName: "Polish People’s Army (LWP · Ludowe Wojsko Polskie)",
        sector: "Pomeranian & Silesian Military Districts · Baltic Littoral",
        roleSummary:
          "Fielded the largest non-Soviet Warsaw Pact armored & coastal-assault establishment, earmarked for northern German and Danish coastal axes.",
        equipment: "T-72M · PT-76 amphibious · Su-22M4 Fitter",
        reelId: "defense_of_europe",
      },
      {
        id: "czechoslovakia",
        country: "Czechoslovakia",
        forceName: "Czechoslovak People’s Army (ČSLA)",
        sector: "Western Military District · Bavarian & CENTAG Border",
        roleSummary:
          "Heavily mechanized divisions backed by domestic Škoda/ZTS armor works poised along the Bohemian Forest frontier opposite West Germany.",
        equipment: "T-72M · OT-64 SKOT · ShKH vz. 77 Dana 152mm",
        reelId: "defense_of_europe",
      },
    ],
    reels: [
      {
        id: "nva_panzer",
        title: "NVA Panzer: 'In 3 Tagen Bis Zur Seine'",
        year: "1988",
        agency: "DDR Militärfilmstudio · Fernsehen der DDR",
        director: "NVA Film Section",
        archiveId: "NVAPanzerIn3TagenBisZurSeine",
        duration: "24 min",
        briefingNote:
          "1988 East German archival military documentary detailing NVA panzer regiments, mechanized infantry river crossings, and Warsaw Pact offensive war-planning toward Western Europe.",
      },
      {
        id: "soviet_parade_85",
        title: "Soviet Army Parade · Moscow Review",
        year: "1985",
        agency: "Gosteleradio USSR · Red Square Archival Broadcast",
        director: "Central Television USSR",
        archiveId: "hd-soviet-army-parade-victory-day-1985",
        duration: "32 min",
        briefingNote:
          "Contemporary 1985 broadcast footage showcasing Soviet Ground Forces armor columns, self-propelled artillery, and strategic rocket batteries deployed across the European theater.",
      },
      {
        id: "tracking_threat",
        title: "Tracking the Threat: Soviet Forces",
        year: "1983",
        agency: "U.S. Department of Defense · Armed Forces Film",
        director: "DoD Audiovisual Agency",
        archiveId: "330-dvic-35798",
        duration: "22 min",
        briefingNote:
          "Pentagon intelligence briefing explaining Soviet motorized rifle tactics, integrated air defense belts, and electronic warfare systems arrayed in Central Europe.",
      },
      {
        id: "defense_of_europe",
        title: "The Defense of Europe (Warsaw Pact & NATO)",
        year: "1988",
        agency: "WGBH Frontline · Cold War Documentary Series",
        director: "WGBH Documentary Unit",
        archiveId: "TheDefenseofEurope",
        duration: "58 min",
        briefingNote:
          "1988 strategic documentary examining NATO’s Central Front against East German NVA, Soviet tank armies, and allied Warsaw Pact forces from Hungary, Poland, and Czechoslovakia.",
      },
    ],
  },
};

export function get1987EnemyTheaterBriefing(
  theaterId: ColdWarEnemyTheaterId
): ColdWarEnemyTheaterBriefing {
  return KNOW_YOUR_ENEMIES_1987_THEATERS[theaterId];
}

export function getColdWarArchivalEmbedUrl(archiveId: string): string {
  return `https://archive.org/embed/${encodeURIComponent(archiveId)}`;
}

export function getColdWarArchivalSourceUrl(archiveId: string): string {
  return `https://archive.org/details/${encodeURIComponent(archiveId)}`;
}
