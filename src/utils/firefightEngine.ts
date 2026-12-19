export type FirefightEraId = "1941" | "1987";

export type FirefightPhase = "combat" | "intermission";

export interface FirefightCapabilityProfile {
  infantry: number;
  armor: number;
  airNaval: number;
}

export interface FirefightHero {
  id: string;
  name: string;
  unit: string;
  perkLabel: string;
  bonusCoverage: FirefightCapabilityProfile;
}

export interface FirefightWave {
  waveNumber: number;
  title: string;
  summary: string;
  threatsLabel: string;
  rewardCredits: number;
  enemyMix: FirefightCapabilityProfile;
}

export interface FirefightRequisition {
  id: string;
  category: "weapon" | "toon";
  name: string;
  cost: number;
  tag: string;
  effectText: string;
  boost: FirefightCapabilityProfile;
}

export interface FirefightTheaterConfig {
  id: string;
  tabLabel: string;
  mapTitle: string;
  mapSubtitle: string;
  airNavalDomainLabel: string;
  heroes?: FirefightHero[];
  dlcTeaser?: string;
  waves: FirefightWave[];
}

export interface FirefightEraConfig {
  era: FirefightEraId;
  startingCredits: number;
  baseCoverage: FirefightCapabilityProfile;
  theaters: FirefightTheaterConfig[];
  heroes: FirefightHero[];
  requisitions: FirefightRequisition[];
}

export interface FirefightSessionState {
  era: FirefightEraId;
  theaterId: string;
  heroId: string;
  waveIndex: number;
  phase: FirefightPhase;
  credits: number;
  equippedIds: string[];
  clearedWaveNumbers: number[];
}

export interface FirefightReadinessSummary {
  wave: FirefightWave;
  theater: FirefightTheaterConfig;
  hero: FirefightHero;
  coverage: FirefightCapabilityProfile;
  holdoutScorePct: number;
  statusLabel: "HOLDING STRONG" | "CONTESTED" | "OVERWHELMED";
  canAffordAny: boolean;
}

export function getFirefightTheaterHeroes(
  config: FirefightEraConfig,
  theater: FirefightTheaterConfig
): FirefightHero[] {
  return theater.heroes && theater.heroes.length > 0 ? theater.heroes : config.heroes;
}

export function createFirefightSession(
  config: FirefightEraConfig,
  theaterId?: string
): FirefightSessionState {
  const theater =
    config.theaters.find((t) => t.id === theaterId) ?? config.theaters[0];
  const theaterHeroes = getFirefightTheaterHeroes(config, theater);
  return {
    era: config.era,
    theaterId: theater.id,
    heroId: theaterHeroes[0].id,
    waveIndex: 0,
    phase: "combat",
    credits: config.startingCredits,
    equippedIds: [],
    clearedWaveNumbers: [],
  };
}

export function selectFirefightTheater(
  config: FirefightEraConfig,
  state: FirefightSessionState,
  theaterId: string
): FirefightSessionState {
  const theater = config.theaters.find((t) => t.id === theaterId);
  if (!theater || theater.id === state.theaterId) return state;
  const targetHeroes = getFirefightTheaterHeroes(config, theater);
  const keepHero = targetHeroes.some((h) => h.id === state.heroId);
  return {
    ...createFirefightSession(config, theater.id),
    heroId: keepHero ? state.heroId : targetHeroes[0].id,
  };
}

export function selectFirefightHero(
  config: FirefightEraConfig,
  state: FirefightSessionState,
  heroId: string
): FirefightSessionState {
  const theater =
    config.theaters.find((t) => t.id === state.theaterId) ?? config.theaters[0];
  const theaterHeroes = getFirefightTheaterHeroes(config, theater);
  if (!theaterHeroes.some((h) => h.id === heroId)) return state;
  return { ...state, heroId };
}

export function setFirefightPhase(
  state: FirefightSessionState,
  phase: FirefightPhase
): FirefightSessionState {
  return { ...state, phase };
}

export function jumpToFirefightWave(
  config: FirefightEraConfig,
  state: FirefightSessionState,
  targetIndex: number
): FirefightSessionState {
  const theater =
    config.theaters.find((t) => t.id === state.theaterId) ?? config.theaters[0];
  const clamped = Math.max(0, Math.min(theater.waves.length - 1, targetIndex));
  return {
    ...state,
    waveIndex: clamped,
    phase: "combat",
  };
}

export function completeCurrentWave(
  config: FirefightEraConfig,
  state: FirefightSessionState
): FirefightSessionState {
  const theater =
    config.theaters.find((t) => t.id === state.theaterId) ?? config.theaters[0];
  const currentWave = theater.waves[state.waveIndex] ?? theater.waves[0];
  const alreadyCleared = state.clearedWaveNumbers.includes(
    currentWave.waveNumber
  );
  const nextCredits = alreadyCleared
    ? state.credits
    : state.credits + currentWave.rewardCredits;
  const nextCleared = alreadyCleared
    ? state.clearedWaveNumbers
    : [...state.clearedWaveNumbers, currentWave.waveNumber];
  const hasNextWave = state.waveIndex < theater.waves.length - 1;

  return {
    ...state,
    credits: nextCredits,
    clearedWaveNumbers: nextCleared,
    waveIndex: hasNextWave ? state.waveIndex + 1 : state.waveIndex,
    phase: "intermission",
  };
}

export function toggleFirefightRequisition(
  config: FirefightEraConfig,
  state: FirefightSessionState,
  reqId: string
): FirefightSessionState {
  const item = config.requisitions.find((r) => r.id === reqId);
  if (!item) return state;

  const isEquipped = state.equippedIds.includes(reqId);
  if (isEquipped) {
    return {
      ...state,
      credits: state.credits + item.cost,
      equippedIds: state.equippedIds.filter((id) => id !== reqId),
    };
  }

  if (state.phase !== "intermission" || state.credits < item.cost) {
    return state;
  }

  return {
    ...state,
    credits: state.credits - item.cost,
    equippedIds: [...state.equippedIds, reqId],
  };
}

export function computeFirefightReadiness(
  config: FirefightEraConfig,
  state: FirefightSessionState
): FirefightReadinessSummary {
  const theater =
    config.theaters.find((t) => t.id === state.theaterId) ?? config.theaters[0];
  const wave = theater.waves[state.waveIndex] ?? theater.waves[0];
  const theaterHeroes = getFirefightTheaterHeroes(config, theater);
  const hero = theaterHeroes.find((h) => h.id === state.heroId) ?? theaterHeroes[0];

  const equipped = config.requisitions.filter((r) =>
    state.equippedIds.includes(r.id)
  );

  const coverage: FirefightCapabilityProfile = {
    infantry:
      config.baseCoverage.infantry +
      hero.bonusCoverage.infantry +
      equipped.reduce((sum, item) => sum + item.boost.infantry, 0),
    armor:
      config.baseCoverage.armor +
      hero.bonusCoverage.armor +
      equipped.reduce((sum, item) => sum + item.boost.armor, 0),
    airNaval:
      config.baseCoverage.airNaval +
      hero.bonusCoverage.airNaval +
      equipped.reduce((sum, item) => sum + item.boost.airNaval, 0),
  };

  const ratios = [
    Math.min(1.25, coverage.infantry / Math.max(1, wave.enemyMix.infantry)),
    Math.min(1.25, coverage.armor / Math.max(1, wave.enemyMix.armor)),
    Math.min(1.25, coverage.airNaval / Math.max(1, wave.enemyMix.airNaval)),
  ];
  const avgRatio = (ratios[0] + ratios[1] + ratios[2]) / 3;
  const holdoutScorePct = Math.max(18, Math.min(100, Math.round(avgRatio * 88)));

  let statusLabel: FirefightReadinessSummary["statusLabel"] = "CONTESTED";
  if (holdoutScorePct >= 82) {
    statusLabel = "HOLDING STRONG";
  } else if (holdoutScorePct < 55) {
    statusLabel = "OVERWHELMED";
  }

  const canAffordAny = config.requisitions.some(
    (item) => !state.equippedIds.includes(item.id) && state.credits >= item.cost
  );

  return {
    wave,
    theater,
    hero,
    coverage,
    holdoutScorePct,
    statusLabel,
    canAffordAny,
  };
}
