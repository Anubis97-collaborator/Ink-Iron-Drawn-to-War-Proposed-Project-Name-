import assert from "node:assert/strict";
import test from "node:test";
import {
  DECK_1987_ASSETS,
  DECK_1987_ROSTER,
  DECK_1987_SLIDE_NAMES,
  get1987CoopScenario,
  get1987ProgressionRowsByTheater,
  get1987RosterByTheater,
} from "../data/coldWar1987.ts";

test("1987 sequel deck has all 10 standalone slides and all 9 requested characters", () => {
  assert.equal(DECK_1987_SLIDE_NAMES.length, 10);
  assert.equal(DECK_1987_ROSTER.length, 9);

  const byId = new Map(DECK_1987_ROSTER.map((u) => [u.id, u]));
  assert.match(byId.get("delta")?.name ?? "", /Wile E\. Coyote & Road Runner/);
  assert.match(byId.get("delta")?.unit ?? "", /DELTA/i);

  assert.match(byId.get("f117")?.name ?? "", /Marvin the Martian/);
  assert.match(byId.get("f117")?.unit ?? "", /F-117/i);

  assert.match(byId.get("ranger")?.name ?? "", /Daffy Duck/);
  assert.match(byId.get("ranger")?.unit ?? "", /RANGER/i);

  assert.match(byId.get("usmc87")?.name ?? "", /Bugs Bunny/);
  assert.match(byId.get("usmc87")?.unit ?? "", /MARINE/i);

  assert.match(byId.get("cia")?.name ?? "", /Zé Carioca/);
  assert.match(byId.get("cia")?.unit ?? "", /CIA/i);

  assert.match(byId.get("aegis_dd")?.name ?? "", /Donald Duck/);
  assert.match(byId.get("aegis_dd")?.unit ?? "", /U\.S\. NAVY/i);
  assert.match(byId.get("aegis_dd")?.eraTag ?? "", /DESTROYER/i);

  assert.match(byId.get("fa18")?.name ?? "", /Panchito/);
  assert.match(byId.get("fa18")?.unit ?? "", /F\/A-18/i);

  assert.match(byId.get("f14")?.name ?? "", /Launchpad McQuack/);
  assert.match(byId.get("f14")?.unit ?? "", /F-14/i);

  assert.match(byId.get("abrams")?.name ?? "", /Goofy/);
  assert.match(byId.get("abrams")?.unit ?? "", /M1A1/i);
});

test("1987 theater and progression selectors return balanced fronts", () => {
  const central = get1987RosterByTheater("central");
  const maritime = get1987RosterByTheater("maritime");
  assert.equal(central.length, 5);
  assert.equal(maritime.length, 4);

  assert.equal(get1987ProgressionRowsByTheater("central").length, 3);
  assert.equal(get1987ProgressionRowsByTheater("maritime").length, 3);

  const fulda = get1987CoopScenario("central");
  const giuk = get1987CoopScenario("maritime");
  assert.match(fulda.p2Unit, /M1A1/);
  assert.match(fulda.p3Unit, /F-117/);
  assert.match(giuk.p2Unit, /DESTROYER/);
  assert.match(giuk.p3Unit, /F\/A-18.*F-14/);
});

import fs from "node:fs";
import path from "node:path";
import { DECK_1987_BRIEFING_CLIPS } from "../data/coldWar1987.ts";
import { buildDeckUrl, detectDeckFromLocation } from "./deckRoute.ts";

test("1987 briefing buttons reference real archived Cold War HF MP3s and Zé operates in Havana/Cienfuegos", () => {
  assert.equal(DECK_1987_BRIEFING_CLIPS.length, 3);
  for (const clip of DECK_1987_BRIEFING_CLIPS) {
    const filePath = path.resolve(process.cwd(), "public", clip.audioUrl);
    assert.ok(fs.existsSync(filePath), `Missing Cold War audio file: ${filePath}`);
    assert.ok(fs.statSync(filePath).size > 20_000, `Audio file too small: ${filePath}`);
  }
  const cia = DECK_1987_ROSTER.find((u) => u.id === "cia");
  assert.match(cia?.unit ?? "", /HAVANA/i);
  assert.match(cia?.eraTag ?? "", /CARTOON INTEL/i);
  assert.match(cia?.copy ?? "", /Cienfuegos/i);
  assert.match(cia?.quote ?? "", /Cienfuegos/i);

  const goofyImgPath = path.resolve(process.cwd(), DECK_1987_ASSETS.goofyAbrams1stCav.replace(/^\//, ""));
  assert.ok(fs.existsSync(goofyImgPath), `Missing Goofy Abrams image: ${goofyImgPath}`);
  assert.ok(fs.statSync(goofyImgPath).size > 50_000, `Goofy Abrams image too small: ${goofyImgPath}`);

  const launchpadImgPath = path.resolve(process.cwd(), DECK_1987_ASSETS.launchpadTomcatNimitz.replace(/^\//, ""));
  assert.ok(fs.existsSync(launchpadImgPath), `Missing Launchpad Tomcat image: ${launchpadImgPath}`);
  assert.ok(fs.statSync(launchpadImgPath).size > 50_000, `Launchpad Tomcat image too small: ${launchpadImgPath}`);

  const bugsCubaImgPath = path.resolve(process.cwd(), DECK_1987_ASSETS.bugsCubaLanding.replace(/^\//, ""));
  assert.ok(fs.existsSync(bugsCubaImgPath), `Missing Bugs Cuba image: ${bugsCubaImgPath}`);
  assert.ok(fs.statSync(bugsCubaImgPath).size > 50_000, `Bugs Cuba image too small: ${bugsCubaImgPath}`);

  const daffyTehranImgPath = path.resolve(process.cwd(), DECK_1987_ASSETS.daffyRangerTehran.replace(/^\//, ""));
  assert.ok(fs.existsSync(daffyTehranImgPath), `Missing Daffy Tehran image: ${daffyTehranImgPath}`);
  assert.ok(fs.statSync(daffyTehranImgPath).size > 50_000, `Daffy Tehran image too small: ${daffyTehranImgPath}`);
});

test("1987 Slide 3 roster uses real official unit heraldry files for all 9 requested units", () => {
  const byId = new Map(DECK_1987_ROSTER.map((u) => [u.id, u]));
  for (const unit of DECK_1987_ROSTER) {
    assert.ok(unit.insigniaUrl.startsWith("assets/insignia1987/"), `Unexpected insigniaUrl: ${unit.insigniaUrl}`);
    const filePath = path.resolve(process.cwd(), "public", unit.insigniaUrl);
    assert.ok(fs.existsSync(filePath), `Missing unit insignia file: ${filePath}`);
    assert.ok(fs.statSync(filePath).size > 1_000, `Insignia file too small: ${filePath}`);
  }

  assert.match(byId.get("delta")?.unit ?? "", /DELTA/i);
  assert.match(byId.get("ranger")?.unit ?? "", /75TH RANGER/i);
  assert.match(byId.get("abrams")?.unit ?? "", /1ST CAV/i);
  assert.match(byId.get("f117")?.unit ?? "", /415TH/i);
  assert.match(byId.get("cia")?.eraTag ?? "", /CARTOON INTEL/i);
  assert.match(byId.get("aegis_dd")?.unit ?? "", /U\.S\. NAVY/i);
  assert.match(byId.get("fa18")?.unit ?? "", /VFA-113/i);
  assert.match(byId.get("f14")?.unit ?? "", /VF-84/i);
  assert.match(byId.get("usmc87")?.unit ?? "", /1ST MARINES/i);
  assert.match(byId.get("usmc87")?.theaterBadge ?? "", /1ST MARINES/i);

  const ciaSealPath = path.resolve(process.cwd(), "public", byId.get("cia")!.insigniaUrl);
  const ciaSvg = fs.readFileSync(ciaSealPath, "utf8");
  assert.match(ciaSvg, /CARTOON INTELLIGENCE AGENCY/);
});

test("standalone deck router preserves / as 1941 and routes /1987 cleanly", () => {
  assert.equal(detectDeckFromLocation("/", "", ""), "1941");
  assert.equal(detectDeckFromLocation("/1987", "", ""), "1987");
  assert.equal(detectDeckFromLocation("/1987/", "", ""), "1987");
  assert.equal(detectDeckFromLocation("/", "?deck=1987", ""), "1987");
  assert.equal(detectDeckFromLocation("/", "", "#1987"), "1987");
  assert.equal(buildDeckUrl("1941", "/"), "/");
  assert.equal(buildDeckUrl("1987", "/"), "/1987");
});
