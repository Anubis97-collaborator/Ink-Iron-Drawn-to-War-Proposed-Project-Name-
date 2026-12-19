import assert from "node:assert/strict";
import test from "node:test";
import {
  getArchivalReelEmbedUrl,
  getArchivalReelSourceUrl,
  getEnemyTheaterBriefing,
  KNOW_YOUR_ENEMIES_THEATERS,
} from "../data/knowYourEnemies.ts";

test("Know Your Enemies Pacific front focuses solely on Imperial Japanese Army and Navy", () => {
  const pacific = getEnemyTheaterBriefing("pacific");
  assert.equal(pacific.combatants.length, 2);
  assert.match(pacific.combatants[0].name, /Imperial Japanese Army/i);
  assert.match(pacific.combatants[1].name, /Imperial Japanese Navy/i);

  const reelIds = new Set(pacific.reels.map((r) => r.id));
  for (const faction of pacific.combatants) {
    assert.ok(reelIds.has(faction.reelId), `Missing reel ${faction.reelId}`);
  }
});

test("Know Your Enemies European front presents Vichy, Italian Fascists, and Nazi Germany in order", () => {
  const europe = getEnemyTheaterBriefing("europe");
  assert.equal(europe.combatants.length, 3);
  assert.match(europe.combatants[0].name, /Vichy/i);
  assert.match(europe.combatants[1].name, /Italian Fascist/i);
  assert.match(europe.combatants[2].name, /Nazi Germany/i);

  const reelIds = new Set(europe.reels.map((r) => r.id));
  for (const faction of europe.combatants) {
    assert.ok(reelIds.has(faction.reelId), `Missing reel ${faction.reelId}`);
  }
  assert.ok(europe.reels.length >= 3, "European theater includes period archival documentary reels");
});

test("All archival documentary reels build valid Internet Archive embed and source URLs", () => {
  for (const theater of Object.values(KNOW_YOUR_ENEMIES_THEATERS)) {
    for (const reel of theater.reels) {
      assert.ok(reel.archiveId.trim().length > 0);
      assert.match(reel.year, /^194[2-5]$/);
      assert.equal(
        getArchivalReelEmbedUrl(reel.archiveId),
        `https://archive.org/embed/${encodeURIComponent(reel.archiveId)}`
      );
      assert.equal(
        getArchivalReelSourceUrl(reel.archiveId),
        `https://archive.org/details/${encodeURIComponent(reel.archiveId)}`
      );
    }
  }
});
