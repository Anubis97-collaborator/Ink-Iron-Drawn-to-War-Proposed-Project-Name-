import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { CAMPAIGN_MAPS, type CampaignTheaterId } from "../data/campaignMapData";

const EXPECTED_THEATERS: CampaignTheaterId[] = [
  "ww2_pacific",
  "ww2_europe",
  "cw87_europe",
  "cw87_maritime",
];

test("CAMPAIGN_MAPS includes all four theaters with ordered stops and valid coordinates", () => {
  for (const theaterId of EXPECTED_THEATERS) {
    const map = CAMPAIGN_MAPS[theaterId];
    assert.ok(map, `Missing campaign map config for ${theaterId}`);
    assert.equal(map.id, theaterId);
    assert.ok(map.stops.length >= 5, `${theaterId} should have at least 5 stops`);

    const seenIds = new Set<string>();
    let prevKm = -1;

    map.stops.forEach((stop, index) => {
      assert.ok(!seenIds.has(stop.id), `Duplicate stop id ${stop.id}`);
      seenIds.add(stop.id);
      assert.equal(stop.order, index + 1, `${stop.id} order should be sequential`);
      assert.ok(stop.lon >= -180 && stop.lon <= 180, `${stop.id} invalid lon ${stop.lon}`);
      assert.ok(stop.lat >= -90 && stop.lat <= 90, `${stop.id} invalid lat ${stop.lat}`);
      assert.ok(
        stop.cumulativeKm >= prevKm,
        `${stop.id} cumulativeKm (${stop.cumulativeKm}) should not decrease below ${prevKm}`
      );
      prevKm = stop.cumulativeKm;
      assert.ok(stop.title.trim().length > 0, `${stop.id} missing title`);
      assert.ok(stop.shortLabel.trim().length > 0, `${stop.id} missing shortLabel`);
      assert.ok(stop.dateLabel.trim().length > 0, `${stop.id} missing dateLabel`);
      assert.ok(stop.units.trim().length > 0, `${stop.id} missing units`);
      assert.ok(stop.hardware.trim().length > 0, `${stop.id} missing hardware`);
      assert.ok(stop.brief.trim().length > 0, `${stop.id} missing brief`);
    });

    assert.ok(prevKm > 0, `${theaterId} total cumulative distance must be positive`);
  }
});

test("All referenced campaign map photos and insignias exist under public/", () => {
  const publicDir = path.resolve(process.cwd(), "public");
  for (const theaterId of EXPECTED_THEATERS) {
    const map = CAMPAIGN_MAPS[theaterId];
    for (const stop of map.stops) {
      if (stop.photo) {
        const photoPath = path.join(publicDir, stop.photo);
        assert.ok(fs.existsSync(photoPath), `Missing photo asset: ${stop.photo} for ${stop.id}`);
      }
      if (stop.insignia) {
        const insigniaPath = path.join(publicDir, stop.insignia);
        assert.ok(
          fs.existsSync(insigniaPath),
          `Missing insignia asset: ${stop.insignia} for ${stop.id}`
        );
      }
    }
  }
});
