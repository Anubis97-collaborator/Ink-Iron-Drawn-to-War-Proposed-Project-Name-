export type CaballerosFilmBeat = "Saludos Amigos (1942)" | "The Three Caballeros (1944)";

export interface CaballerosMission {
  id: string;
  number: string;
  title: string;
  location: string;
  filmBeat: CaballerosFilmBeat;
  movieCallback: string;
  wwiiAction: string;
  historicalHook: string;
  squad: string[];
  axisTarget: string;
  toonMechanic: string;
  rhythmBonus: string;
}

export const CABALLEROS_SIDE_CAMPAIGN_META = {
  kicker: "SALUDOS AMIGOS (1942) · THE THREE CABALLEROS (1944)",
  title: "Three Caballeros: Hemisphere Spy-Hunt",
  subtitle:
    "Six replayable Good Neighbor co-op missions dislodging Nazi espionage rings from Lake Titicaca to Mexico City.",
  trioLabel: "DONALD DUCK · JOSÉ CARIOCA · PANCHITO PISTOLES (+ GAUCHO GOOFY)",
};

export const CABALLEROS_MISSIONS: CaballerosMission[] = [
  {
    id: "mission-01",
    number: "01",
    title: "High Altitude",
    location: "Lake Titicaca · Peru / Bolivia",
    filmBeat: "Saludos Amigos (1942)",
    movieCallback:
      "Donald Duck trekking through the Andes alongside a stubborn llama, crossing a rickety rope bridge over a bottomless gorge.",
    wwiiAction:
      "Intercepting an Axis shortwave radio relay hidden in ancient Andean ruins before German agents can transmit Allied Pacific shipping routes.",
    historicalHook: "Andean Abwehr Shortwave Net · 1942",
    squad: ["Donald Duck", "Pack Llama Companion"],
    axisTarget: "Abwehr Mountain Cipher Relay",
    toonMechanic: "Rickety Rope-Bridge Acrobatics & Altitude Looney-Drop",
    rhythmBonus: "Panpipe breath-hold steadies sniper sway at 12,500 ft.",
  },
  {
    id: "mission-02",
    number: "02",
    title: "Gaucho Goofy",
    location: "Argentine Pampas · Coastal Estancia",
    filmBeat: "Saludos Amigos (1942)",
    movieCallback:
      "Goofy’s classic El Gaucho Goofy segment—riding across the windswept Argentine plains with boleadoras and mate tea.",
    wwiiAction:
      "Tracking down Axis U-boat supply smugglers hiding fuel drums at a remote coastal estancia (grounded in real WWII German intelligence operations in Argentina).",
    historicalHook: "South Atlantic U-Boat Supply Rings · 1942",
    squad: ["El Gaucho Goofy", "Pampas Mustang"],
    axisTarget: "Kriegsmarine Fuel Cache & Raiders",
    toonMechanic: "Spinning Boleadora Snare & Horseback Lasso Takedowns",
    rhythmBonus: "Mate gourd stamina refills boost mounted gallop chains.",
  },
  {
    id: "mission-03",
    number: "03",
    title: "Aquarela do Brasil",
    location: "Rio de Janeiro · Brazil",
    filmBeat: "Saludos Amigos (1942)",
    movieCallback:
      "Zé Carioca introducing Donald to samba, cachaça, and the vibrant paintbrush streets of Rio under Sugarloaf Mountain.",
    wwiiAction:
      "Fighting through Carnival crowds and harbor warehouses to dismantle a real-life Nazi spy ring (Operation Bolívar) ahead of Brazil’s historical August 1942 declaration of war against the Axis.",
    historicalHook: "Operation Bolívar Dismantlement · Aug 1942",
    squad: ["Donald Duck", "José “Zé” Carioca"],
    axisTarget: "Operation Bolívar Clandestine Radio Ring",
    toonMechanic: "Watercolor Paintbrush Cover & Umbrella Foil Parries",
    rhythmBonus: "Samba percussion beats double melee and dodge-roll windows.",
  },
  {
    id: "mission-04",
    number: "04",
    title: "Baía",
    location: "Salvador, Bahia · South Atlantic Coast",
    filmBeat: "The Three Caballeros (1944)",
    movieCallback:
      "Donald and Zé stepping inside a giant pop-up book into the sunlit, pastel colonial plazas of Bahia.",
    wwiiAction:
      "Protecting Allied merchant convoys and Brazilian Expeditionary Force (FEB) staging docks from German U-boat saboteurs along the South Atlantic narrows.",
    historicalHook: "FEB Expeditionary Convoy Security · 1943–44",
    squad: ["Donald Duck", "José “Zé” Carioca"],
    axisTarget: "Kriegsmarine Harbor Saboteur Cells",
    toonMechanic: "Giant Pop-Up Book Diorama Traps & Cobblestone Ricochets",
    rhythmBonus: "Synchronized Caballeros crossfire clears pier mines cleanly.",
  },
  {
    id: "mission-05",
    number: "05",
    title: "Las Posadas & Veracruz",
    location: "Veracruz & Northern Airfield · Mexico",
    filmBeat: "The Three Caballeros (1944)",
    movieCallback:
      "Panchito Pistoles bursting onto the screen with twin six-shooters to complete the Three Caballeros, flying across Mexico on a magic serape.",
    wwiiAction:
      "Raiding a clandestine Axis airfield in northern Mexico (grounded in Mexico’s real 1942 entry into WWII alongside the Escuadrón 201 Aztec Eagles after German U-boats sank Mexican oil tankers).",
    historicalHook: "Mexican WWII Entry & Escuadrón 201 Alliance",
    squad: ["Donald Duck", "José “Zé” Carioca", "Panchito Pistoles"],
    axisTarget: "Clandestine Axis Desert Airfield",
    toonMechanic: "Magic Serape Gunship Strafe & Piñata Bomb Clusters",
    rhythmBonus: "Twin six-shooter fanfire triggers aerial Aztec Eagle support.",
  },
  {
    id: "mission-06",
    number: "06",
    title: "You Belong to My Heart",
    location: "Mexico City · Pan-American Gala Finale",
    filmBeat: "The Three Caballeros (1944)",
    movieCallback:
      "Surreal, kaleidoscopic Three Caballeros musical climax—complete with giant cacti, fireworks, and dancing silhouettes.",
    wwiiAction:
      "Stopping an Axis assassination plot at a Pan-American diplomatic gala in Mexico City in a wildly colorful, 1940s Technicolor-filtered gunfight where musical rhythm triggers combo multipliers.",
    historicalHook: "Pan-American Security Finale · 1944",
    squad: ["Donald Duck", "José “Zé” Carioca", "Panchito Pistoles"],
    axisTarget: "Axis Diplomatic Gala Assassin Cell",
    toonMechanic: "1940s Technicolor Kaleidoscope & Rhythm-Synced Fireworks",
    rhythmBonus: "On-beat shots scale Technicolor score multipliers up to ×8.",
  },
];
