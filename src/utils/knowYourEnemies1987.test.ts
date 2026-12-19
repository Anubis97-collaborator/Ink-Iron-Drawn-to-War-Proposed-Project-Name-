import assert from "node:assert/strict";
import test from "node:test";
import {
  get1987EnemyTheaterBriefing,
  getColdWarArchivalEmbedUrl,
  getColdWarArchivalSourceUrl,
} from "../data/knowYourEnemies1987";

test("Naval-Amphibious campaign covers Cuba, North Korea KPA, Iran IRGC c. 1988, and Soviet Army in Ukraine c. 1989", () => {
  const naval = get1987EnemyTheaterBriefing("naval");

  assert.equal(naval.combatants.length, 4);
  assert.deepEqual(
    naval.combatants.map((c) => c.id),
    ["cuba_far", "dprk_kpa", "iran_irgc_1988", "soviet_ukraine_1989"]
  );
  assert.match(naval.combatants[0].name, /Cuban/i);
  assert.match(naval.combatants[1].name, /North Korea|KPA/i);
  assert.match(naval.combatants[2].name, /IRGC/i);
  assert.match(naval.combatants[2].campaignPhase, /1988/);
  assert.match(naval.combatants[3].name, /Soviet Army in Ukraine/i);
  assert.match(naval.combatants[3].campaignPhase, /1989/);
});

test("European AirLand campaign prioritizes East German NVA and Soviet Army with Warsaw Pact drawer allies", () => {
  const europe = get1987EnemyTheaterBriefing("europe");

  assert.equal(europe.combatants.length, 2);
  assert.deepEqual(
    europe.combatants.map((c) => c.id),
    ["east_german_nva", "soviet_army_gsfg"]
  );
  assert.ok(europe.warsawPactAllies);
  assert.deepEqual(
    europe.warsawPactAllies.map((a) => a.id),
    ["hungary", "poland", "czechoslovakia"]
  );
});

test("Every 1987 combatant and Warsaw Pact ally links to a valid 1980s Internet Archive documentary reel", () => {
  for (const theaterId of ["naval", "europe"] as const) {
    const briefing = get1987EnemyTheaterBriefing(theaterId);
    const reelIds = new Set(briefing.reels.map((r) => r.id));

    for (const faction of briefing.combatants) {
      assert.ok(
        reelIds.has(faction.reelId),
        `Missing reel ${faction.reelId} for ${faction.name}`
      );
    }

    for (const ally of briefing.warsawPactAllies ?? []) {
      assert.ok(
        reelIds.has(ally.reelId),
        `Missing reel ${ally.reelId} for ally ${ally.country}`
      );
    }

    for (const reel of briefing.reels) {
      const embedUrl = getColdWarArchivalEmbedUrl(reel.archiveId);
      const sourceUrl = getColdWarArchivalSourceUrl(reel.archiveId);
      assert.match(embedUrl, /^https:\/\/archive\.org\/embed\/[A-Za-z0-9._%-]+$/);
      assert.match(sourceUrl, /^https:\/\/archive\.org\/details\/[A-Za-z0-9._%-]+$/);
    }
  }
});
