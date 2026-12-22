import assert from "node:assert/strict";
import test from "node:test";
import { CABALLEROS_MISSIONS } from "../data/caballerosSideOps";
import { getFirefightEraConfig } from "../data/firefightMode";
import {
  completeCurrentWave,
  computeFirefightReadiness,
  createFirefightSession,
  getFirefightTheaterHeroes,
  jumpToFirefightWave,
  selectFirefightHero,
  selectFirefightTheater,
  setFirefightPhase,
  toggleFirefightRequisition,
} from "./firefightEngine";

test("1941-45 and 1987 Firefight configs distinguish Pacific/Naval threats from European Air Force threats", () => {
  const ww2 = getFirefightEraConfig("1941");
  const cw87 = getFirefightEraConfig("1987");

  assert.equal(ww2.theaters[0].airNavalDomainLabel, "NAVAL & AIR");
  assert.equal(ww2.theaters[1].airNavalDomainLabel, "AIR FORCE");
  assert.equal(cw87.theaters[0].airNavalDomainLabel, "NAVAL & AIR");
  assert.equal(cw87.theaters[1].airNavalDomainLabel, "AIR FORCE");

  assert.equal(ww2.theaters[0].waves.length, 5);
  assert.equal(cw87.theaters[1].waves.length, 5);
  assert.ok(ww2.requisitions.some((r) => r.category === "weapon"));
  assert.ok(ww2.requisitions.some((r) => r.category === "toon"));
  assert.ok(cw87.requisitions.some((r) => r.category === "weapon"));
  assert.ok(cw87.requisitions.some((r) => r.category === "toon"));
});

test("1941-45 Firefight enforces Pacific (Bugs, Donald, Panchito, Elmer, Cecil + DLC) and Europe (José, Mickey, Goofy, Daffy, Mortimer, Porky) rosters", () => {
  const ww2 = getFirefightEraConfig("1941");
  const pacHeroes = getFirefightTheaterHeroes(ww2, ww2.theaters[0]);
  const eurHeroes = getFirefightTheaterHeroes(ww2, ww2.theaters[1]);

  assert.deepEqual(
    pacHeroes.map((h) => h.name),
    ["Bugs Bunny", "Donald Duck", "Panchito", "Elmer Fudd", "Cecil Turtle"]
  );
  assert.ok(ww2.theaters[0].dlcTeaser);
  assert.deepEqual(
    eurHeroes.map((h) => h.name),
    ["José", "Mickey", "Goofy", "Daffy", "Mortimer", "Porky"]
  );

  let session = createFirefightSession(ww2, "pacific");
  assert.equal(session.heroId, "bugs");

  session = selectFirefightHero(ww2, session, "panchito");
  assert.equal(session.heroId, "panchito");

  // Switching to Europe automatically rebinds away from Pacific-only Panchito to José
  session = selectFirefightTheater(ww2, session, "europe");
  assert.equal(session.theaterId, "europe");
  assert.equal(session.heroId, "jose");

  // Selecting Mortimer works in Europe; selecting Bugs is rejected in Europe
  session = selectFirefightHero(ww2, session, "mortimer");
  assert.equal(session.heroId, "mortimer");
  session = selectFirefightHero(ww2, session, "bugs");
  assert.equal(session.heroId, "mortimer");
});

test("Halo Firefight wave progression awards REQ credits, opens intermission, and enforces purchase/refund rules", () => {
  const ww2 = getFirefightEraConfig("1941");
  let session = createFirefightSession(ww2, "pacific");

  assert.equal(session.waveIndex, 0);
  assert.equal(session.phase, "combat");
  assert.equal(session.credits, 220);

  // Cannot buy ordnance while in active combat before opening intermission
  const blockedBuy = toggleFirefightRequisition(ww2, session, "m9_bazooka");
  assert.deepEqual(blockedBuy.equippedIds, []);

  // Completing wave 1 advances to wave 2, adds wave 1 reward (160), and enters intermission
  session = completeCurrentWave(ww2, session);
  assert.equal(session.waveIndex, 1);
  assert.equal(session.phase, "intermission");
  assert.equal(session.credits, 380);

  // Purchasing M9 Bazooka (190 REQ) and Spinach Overdrive (170 REQ) works during intermission
  session = toggleFirefightRequisition(ww2, session, "m9_bazooka");
  assert.equal(session.credits, 190);
  session = toggleFirefightRequisition(ww2, session, "spinach_can");
  assert.equal(session.credits, 20);
  assert.deepEqual(session.equippedIds, ["m9_bazooka", "spinach_can"]);

  // Attempting to buy another expensive item while low on REQ credits safely no-ops
  const tooExpensive = toggleFirefightRequisition(ww2, session, "bofors_shore");
  assert.equal(tooExpensive.equippedIds.length, 2);

  // Toggling equipped item off during intermission refunds REQ credits
  session = toggleFirefightRequisition(ww2, session, "m9_bazooka");
  assert.equal(session.credits, 210);
  assert.deepEqual(session.equippedIds, ["spinach_can"]);
});

test("1987 Duology Firefight locks strict 5-hero Europe and 5-hero Maritime rosters cleanly", () => {
  const cw87 = getFirefightEraConfig("1987");
  const eurHeroes = getFirefightTheaterHeroes(cw87, cw87.theaters[1]);
  const navHeroes = getFirefightTheaterHeroes(cw87, cw87.theaters[0]);

  assert.deepEqual(
    eurHeroes.map((h) => h.id),
    ["mech_mortimer87", "armor_goofy87", "a10_porky87", "delta_coyote87", "apache_elmer87"]
  );
  assert.deepEqual(
    navHeroes.map((h) => h.id),
    ["asw_donald87", "cia_caballeros87", "navair_panchito87", "usmc_bugs87", "seal_drake87"]
  );

  let session = createFirefightSession(cw87, "europe");
  assert.equal(session.heroId, "mech_mortimer87");
  session = jumpToFirefightWave(cw87, session, 4); // Wave 5 Baltic breakthrough

  const baseReadiness = computeFirefightReadiness(cw87, session);
  assert.equal(baseReadiness.wave.waveNumber, 5);

  // Swap to Sgt. Goofy (M60A3->M1A1) + open intermission & buy TOW-2 + Laser Piano + Stinger/Aegis
  session = selectFirefightHero(cw87, session, "armor_goofy87");
  assert.equal(session.heroId, "armor_goofy87");
  session = setFirefightPhase(session, "intermission");
  session = { ...session, credits: 700 };
  session = toggleFirefightRequisition(cw87, session, "tow2_dragon");
  session = toggleFirefightRequisition(cw87, session, "laser_piano");
  session = toggleFirefightRequisition(cw87, session, "stinger_aegis");

  const boosted = computeFirefightReadiness(cw87, session);
  assert.ok(boosted.holdoutScorePct > baseReadiness.holdoutScorePct);
  assert.equal(boosted.statusLabel, "HOLDING STRONG");

  // Switching to Naval-Air-Amphibious rebinds away from Europe-only Goofy to Donald Duck and resets wave/reqs
  const navalReset = selectFirefightTheater(cw87, session, "naval");
  assert.equal(navalReset.theaterId, "naval");
  assert.equal(navalReset.heroId, "asw_donald87");
  assert.equal(navalReset.waveIndex, 0);
  assert.equal(navalReset.equippedIds.length, 0);

  // Selecting Drake Mallard (SEAL Team 1) succeeds in Maritime; selecting Elmer is rejected in Maritime
  const drakeSession = selectFirefightHero(cw87, navalReset, "seal_drake87");
  assert.equal(drakeSession.heroId, "seal_drake87");
  const blockedElmer = selectFirefightHero(cw87, drakeSession, "apache_elmer87");
  assert.equal(blockedElmer.heroId, "seal_drake87");
});

test("Caballeros Side Ops contains all 6 Saludos Amigos and Three Caballeros anti-Nazi missions", () => {
  assert.equal(CABALLEROS_MISSIONS.length, 6);
  assert.deepEqual(
    CABALLEROS_MISSIONS.map((m) => m.title),
    [
      "High Altitude",
      "Gaucho Goofy",
      "Aquarela do Brasil",
      "Baía",
      "Las Posadas & Veracruz",
      "You Belong to My Heart",
    ]
  );
  assert.equal(CABALLEROS_MISSIONS[0].filmBeat, "Saludos Amigos (1942)");
  assert.equal(CABALLEROS_MISSIONS[2].filmBeat, "Saludos Amigos (1942)");
  assert.equal(CABALLEROS_MISSIONS[3].filmBeat, "The Three Caballeros (1944)");
  assert.ok(CABALLEROS_MISSIONS[2].wwiiAction.includes("Operation Bolívar"));
  assert.ok(CABALLEROS_MISSIONS[4].wwiiAction.includes("Escuadrón 201"));
  assert.ok(
    CABALLEROS_MISSIONS.every(
      (m) =>
        m.movieCallback.length > 20 &&
        m.wwiiAction.length > 20 &&
        m.squad.length >= 2
    )
  );
});
