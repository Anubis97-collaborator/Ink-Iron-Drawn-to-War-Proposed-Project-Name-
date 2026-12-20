import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  DECK_1987_ASSETS,
  DECK_1987_BRIEFING_CLIPS,
  DECK_1987_DUOLOGY_META,
  DECK_1987_PROGRESSION_AXES,
  DECK_1987_PROLOGUE_CRAWL,
  DECK_1987_ROSTER,
  DECK_1987_SLIDE_NAMES,
  get1987CoopScenario,
  get1987ProgressionRowsByTheater,
  get1987RosterByTheater,
} from "../data/coldWar1987.ts";
import { buildDeckUrl, detectDeckFromLocation } from "./deckRoute.ts";
import {
  buildYouTubeEmbedUrl,
  classifyTrackUrl,
  COLD_WAR_SCORE_TRACKS,
  COLD_WAR_SCORE_TRACK_META,
  createDefaultScoreSlots,
  isSupportedAudioFile,
  parseYouTubeVideoId,
} from "./coldWarScorePresets.ts";
import {
  coldWarAudio,
  CW87_SFX_META,
  CW87_VOICE_META,
  makeColdWarSfxKey,
} from "./coldWarAudio.ts";

test("1987 Duology deck enforces strict 5 Europe + 5 Maritime rosters without legacy Marvin/Daffy/Launchpad", () => {
  assert.equal(DECK_1987_SLIDE_NAMES.length, 12);
  assert.equal(DECK_1987_SLIDE_NAMES[1], "Prologue crawl");
  assert.equal(DECK_1987_SLIDE_NAMES[2], "The hook");
  assert.equal(DECK_1987_SLIDE_NAMES[3], "Duology rosters");
  assert.equal(DECK_1987_SLIDE_NAMES[5], "1987–89 war arc");
  assert.equal(DECK_1987_SLIDE_NAMES[6], "Know your enemies");
  assert.equal(DECK_1987_SLIDE_NAMES[10], "Firefight mode");
  assert.equal(DECK_1987_SLIDE_NAMES[11], "Roadmap & ask");

  assert.equal(DECK_1987_PROLOGUE_CRAWL.chapters.length, 2);
  assert.match(DECK_1987_PROLOGUE_CRAWL.spoofSubtitle, /Spaceballs \(1987\).*DuckTales \(1987\)/);
  assert.equal(DECK_1987_PROLOGUE_CRAWL.chapters[0].heading, "CHAPTER I: THE GOLDEN AGE OF PEACE");
  assert.match(DECK_1987_PROLOGUE_CRAWL.chapters[0].body, /Burbank and Termite Terrace/);
  assert.equal(DECK_1987_PROLOGUE_CRAWL.chapters[1].heading, "CHAPTER XI: BANKRUPTCY IN RED SQUARE");
  assert.match(DECK_1987_PROLOGUE_CRAWL.chapters[1].body, /Foghorn Leghorn and Scrooge McDuck/);
  assert.match(DECK_1987_PROLOGUE_CRAWL.chapters[1].body, /detain Mikhail Gorbachev/);

  assert.equal(DECK_1987_ROSTER.length, 10);
  const europe = get1987RosterByTheater("europe");
  const maritime = get1987RosterByTheater("maritime");
  assert.equal(europe.length, 5);
  assert.equal(maritime.length, 5);

  // Strict exclusion of Marvin, Daffy, and Launchpad from 1987 Duology
  const combinedText = DECK_1987_ROSTER.map((u) => `${u.name} ${u.unit} ${u.copy}`).join(" ");
  assert.doesNotMatch(combinedText, /Marvin|Daffy|Launchpad|McQuack/i);

  const byId = new Map(DECK_1987_ROSTER.map((u) => [u.id, u]));

  // Part I — European Warsaw Pact Liberation (5)
  assert.match(byId.get("mech_mortimer")?.name ?? "", /Mortimer Mouse/);
  assert.match(byId.get("mech_mortimer")?.unit ?? "", /8TH ID/i);
  assert.match(byId.get("mech_mortimer")?.eraTag ?? "", /8TH INFANTRY/i);

  assert.match(byId.get("armor_goofy")?.name ?? "", /Goofy/);
  assert.match(byId.get("armor_goofy")?.unit ?? "", /2ND ARMD/i);
  assert.match(byId.get("armor_goofy")?.copy ?? "", /2nd Armored/i);
  assert.match(byId.get("armor_goofy")?.copy ?? "", /M60A3.*M1A1/);

  assert.match(byId.get("a10_porky")?.name ?? "", /Porky Pig/);
  assert.match(byId.get("a10_porky")?.unit ?? "", /354TH FS/i);

  assert.match(byId.get("delta_coyote")?.name ?? "", /Wile E\. Coyote/);
  assert.match(byId.get("delta_coyote")?.unit ?? "", /DELTA FORCE/i);

  assert.match(byId.get("apache_elmer")?.name ?? "", /Elmer Fudd/);
  assert.match(byId.get("apache_elmer")?.unit ?? "", /1-6 CAV.*AH-64/i);
  assert.match(byId.get("apache_elmer")?.eraTag ?? "", /6TH CAVALRY/i);
  assert.match(byId.get("apache_elmer")?.quote ?? "", /hunting Ivans/i);

  // Part II — Naval-Air-Amphibious (5)
  assert.match(byId.get("asw_donald")?.name ?? "", /Donald Duck/);
  assert.match(byId.get("asw_donald")?.copy ?? "", /submarines/i);

  assert.match(byId.get("cia_caballeros")?.name ?? "", /Zé, Nestor & Pedrão/);
  assert.match(byId.get("cia_caballeros")?.copy ?? "", /tour operators and journalists/i);

  assert.match(byId.get("navair_panchito")?.name ?? "", /Panchito/);
  assert.match(byId.get("navair_panchito")?.unit ?? "", /NAVAL AVIATION/i);

  assert.match(byId.get("usmc_bugs")?.name ?? "", /Bugs Bunny/);
  assert.match(byId.get("usmc_bugs")?.unit ?? "", /1ST MARINE/i);

  assert.match(byId.get("seal_drake")?.name ?? "", /Drake Mallard/);
  assert.match(byId.get("seal_drake")?.unit ?? "", /SEAL TEAM 1/i);
  assert.match(byId.get("seal_drake")?.eraTag ?? "", /PRE-DARKWING/i);
  assert.match(byId.get("seal_drake")?.quote ?? "", /MP5-N.*Let's get dangerous!/);
});

test("1987-1989 multi-year war progression charts map Germany->Baltics and Atlantic->Kyiv routes", () => {
  assert.equal(DECK_1987_PROGRESSION_AXES[0], "1987 · OUTBREAK");
  assert.equal(DECK_1987_PROGRESSION_AXES[4], "LATE 1989 · VICTORY");

  assert.match(
    DECK_1987_DUOLOGY_META.europe.routeSummary,
    /GERMANY.*CZECHOSLOVAKIA.*HUNGARY.*POLAND.*BALTIC STATES/
  );
  assert.match(
    DECK_1987_DUOLOGY_META.maritime.routeSummary,
    /ATLANTIC.*CUBA LIBRE.*KOREA 1987.*IRAN 1988.*CRIMEA.*KYIV 1989/
  );

  const eurRows = get1987ProgressionRowsByTheater("europe");
  const marRows = get1987ProgressionRowsByTheater("maritime");
  assert.equal(eurRows.length, 3);
  assert.equal(marRows.length, 3);

  const eurText = JSON.stringify(eurRows);
  assert.match(eurText, /M60A3 TTS/);
  assert.match(eurText, /M1A1/);
  assert.match(eurText, /Baltic/i);

  const marText = JSON.stringify(marRows);
  assert.match(marText, /Praying Mantis/i);
  assert.match(marText, /Earnest Will/i);
  assert.match(marText, /Crimea/i);
  assert.match(marText, /Kyiv/i);

  const eurCoop = get1987CoopScenario("europe");
  const marCoop = get1987CoopScenario("maritime");
  assert.match(eurCoop.p3Unit, /PORKY.*ELMER/);
  assert.match(marCoop.p1Unit, /BUGS.*DRAKE/);
});

test("1987 briefing audio, remaining existing art, and all 10 unit insignia SVGs exist on disk", () => {
  assert.equal(DECK_1987_BRIEFING_CLIPS.length, 3);
  for (const clip of DECK_1987_BRIEFING_CLIPS) {
    const filePath = path.resolve(process.cwd(), "public", clip.audioUrl);
    assert.ok(fs.existsSync(filePath), `Missing Cold War audio file: ${filePath}`);
    assert.ok(fs.statSync(filePath).size > 20_000, `Audio file too small: ${filePath}`);
  }

  for (const assetPath of Object.values(DECK_1987_ASSETS)) {
    const resolved = path.resolve(process.cwd(), assetPath.replace(/^\//, ""));
    assert.ok(fs.existsSync(resolved), `Missing art plate: ${resolved}`);
    assert.ok(fs.statSync(resolved).size > 50_000, `Art plate too small: ${resolved}`);
  }

  for (const unit of DECK_1987_ROSTER) {
    assert.ok(unit.insigniaUrl.startsWith("assets/insignia1987/"), `Unexpected insigniaUrl: ${unit.insigniaUrl}`);
    const filePath = path.resolve(process.cwd(), "public", unit.insigniaUrl);
    assert.ok(fs.existsSync(filePath), `Missing unit insignia file: ${filePath}`);
    assert.ok(fs.statSync(filePath).size > 900, `Insignia file too small: ${filePath}`);
  }

  const cavSvg = fs.readFileSync(path.resolve(process.cwd(), "public/assets/insignia1987/cav_1_6_apache.svg"), "utf8");
  assert.match(cavSvg, /FIGHTING SIXTH/);
  assert.match(cavSvg, /1-6 CAVALRY/);

  const sealSvg = fs.readFileSync(path.resolve(process.cwd(), "public/assets/insignia1987/seal_team_1.svg"), "utf8");
  assert.match(sealSvg, /SEAL TEAM/);
  assert.match(sealSvg, />ONE</);

  assert.match(DECK_1987_ASSETS.porkyA10Warthog, /porky_354fs_a10_warthog/);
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

test("1986 and 1987 track metadata includes built-in YouTube IDs and parses/classifies URLs cleanly", () => {
  assert.deepEqual(COLD_WAR_SCORE_TRACKS, ["anthem86", "sdi87"]);
  assert.equal(COLD_WAR_SCORE_TRACK_META.anthem86.artist, "Europe");
  assert.equal(COLD_WAR_SCORE_TRACK_META.anthem86.trackName, "The Final Countdown");
  assert.equal(COLD_WAR_SCORE_TRACK_META.anthem86.defaultYoutubeId, "9jK-NcRmVcw");
  assert.equal(COLD_WAR_SCORE_TRACK_META.sdi87.artist, "Bonfire");
  assert.equal(COLD_WAR_SCORE_TRACK_META.sdi87.trackName, "S.D.I.");
  assert.equal(COLD_WAR_SCORE_TRACK_META.sdi87.defaultYoutubeId, "3LsY9WqxfcM");

  const defaultSlots = createDefaultScoreSlots();
  assert.equal(defaultSlots.anthem86.youtubeId, "9jK-NcRmVcw");
  assert.equal(defaultSlots.sdi87.youtubeId, "3LsY9WqxfcM");

  assert.equal(parseYouTubeVideoId("https://www.youtube.com/watch?v=9jK-NcRmVcw&t=12"), "9jK-NcRmVcw");
  assert.equal(parseYouTubeVideoId("https://youtu.be/3LsY9WqxfcM?si=abc"), "3LsY9WqxfcM");

  const embedUrl = buildYouTubeEmbedUrl("3LsY9WqxfcM");
  assert.match(embedUrl, /^https:\/\/www\.youtube\.com\/embed\/3LsY9WqxfcM\?/);

  const ytRes = classifyTrackUrl("https://youtu.be/dQw4w9WgXcQ");
  assert.equal(ytRes.ok, true);
  assert.equal(classifyTrackUrl("").ok, false);
  assert.equal(classifyTrackUrl("javascript:alert(1)").ok, false);

  assert.equal(isSupportedAudioFile("sdi.mp3", "audio/mpeg"), true);
  assert.equal(isSupportedAudioFile("poster.png", "image/png"), false);
});

test("coldWarAudio starts playing immediately on first click, switches tracks live, accepts custom YouTube URLs, and resets to default", async () => {
  assert.equal(coldWarAudio.getState().scoreTrack, "sdi87");
  assert.equal(coldWarAudio.getState().scorePlaying, false);

  coldWarAudio.toggleScore();
  assert.equal(coldWarAudio.getState().scorePlaying, true);

  coldWarAudio.setScoreTrack("anthem86");
  assert.equal(coldWarAudio.getState().scoreTrack, "anthem86");
  assert.equal(coldWarAudio.getState().scorePlaying, true);

  const badRes = await coldWarAudio.setTrackUrl("sdi87", "javascript:alert(1)");
  assert.equal(badRes.ok, false);

  const customYtRes = await coldWarAudio.setTrackUrl("anthem86", "https://youtu.be/dQw4w9WgXcQ");
  assert.equal(customYtRes.ok, true);

  await coldWarAudio.resetTrackToDefault("anthem86");
  await coldWarAudio.resetTrackToDefault("sdi87");
  coldWarAudio.shutdown();
});

test("all 50 Cold War 1987 Slide 04 roster audio clips exist under cw87/ with zero WWII reuse", () => {
  const categories = ["weapons", "propulsion", "ordnance", "comms"] as const;
  const seenUrls = new Set<string>();

  for (const unit of DECK_1987_ROSTER) {
    const voiceMeta = CW87_VOICE_META[unit.id];
    assert.ok(voiceMeta, `Missing voice metadata for ${unit.id}`);
    assert.match(voiceMeta.url, /assets\/audio\/cw87\/voices\/.+\.mp3$/);
    assert.ok(!seenUrls.has(voiceMeta.url), `Duplicate voice URL: ${voiceMeta.url}`);
    seenUrls.add(voiceMeta.url);

    const voicePath = path.resolve(process.cwd(), "public", voiceMeta.url.replace(/^\//, ""));
    assert.ok(fs.existsSync(voicePath), `Missing voice MP3: ${voicePath}`);
    assert.ok(fs.statSync(voicePath).size > 20_000, `Voice MP3 too small: ${voicePath}`);

    for (const cat of categories) {
      const sfxMeta = CW87_SFX_META[unit.id][cat];
      assert.ok(sfxMeta, `Missing SFX metadata for ${unit.id}:${cat}`);
      assert.match(sfxMeta.url, /assets\/audio\/cw87\/sfx\/.+\.mp3$/);
      assert.doesNotMatch(sfxMeta.url, /assets\/audio\/sfx\//);
      assert.ok(!seenUrls.has(sfxMeta.url), `Duplicate SFX URL: ${sfxMeta.url}`);
      seenUrls.add(sfxMeta.url);

      if (cat === "propulsion" || cat === "comms") {
        assert.equal(sfxMeta.mode, "loop", `${unit.id}:${cat} should loop`);
      } else {
        assert.equal(sfxMeta.mode, "oneshot", `${unit.id}:${cat} should be oneshot`);
      }

      const sfxPath = path.resolve(process.cwd(), "public", sfxMeta.url.replace(/^\//, ""));
      assert.ok(fs.existsSync(sfxPath), `Missing SFX MP3: ${sfxPath}`);
      assert.ok(fs.statSync(sfxPath).size > 8_000, `SFX MP3 too small: ${sfxPath}`);
    }
  }

  assert.equal(seenUrls.size, 50);
});

test("coldWarAudio supports layering voice + looping beds + one-shots with automatic ducking and stopAll", () => {
  coldWarAudio.stopAll();
  assert.equal(coldWarAudio.getState().activeLayerCount, 0);
  assert.equal(coldWarAudio.getState().ducked, false);

  // Layer propulsion + comms + weapons
  coldWarAudio.toggleSfx("armor_goofy", "propulsion", "AGT1500 Turbine");
  coldWarAudio.toggleSfx("armor_goofy", "comms", "VIC-1 Intercom");
  coldWarAudio.toggleSfx("armor_goofy", "weapons", "120mm M256");
  let st = coldWarAudio.getState();
  assert.equal(st.activeSfx.size, 3);
  assert.equal(st.ducked, false);
  assert.ok(st.activeSfx.has(makeColdWarSfxKey("armor_goofy", "propulsion")));

  // Trigger lead voice — SFX layers must stay active and duck automatically
  coldWarAudio.playVoice("armor_goofy");
  st = coldWarAudio.getState();
  assert.equal(st.activeVoiceId, "armor_goofy");
  assert.equal(st.activeSfx.size, 3);
  assert.equal(st.activeLayerCount, 4);
  assert.equal(st.ducked, true);

  // Toggle one SFX layer off while voice continues
  coldWarAudio.toggleSfx("armor_goofy", "weapons", "120mm M256");
  st = coldWarAudio.getState();
  assert.equal(st.activeSfx.size, 2);
  assert.equal(st.activeVoiceId, "armor_goofy");
  assert.equal(st.ducked, true);

  // Toggle voice off — remaining SFX layers continue unducked
  coldWarAudio.playVoice("armor_goofy");
  st = coldWarAudio.getState();
  assert.equal(st.activeVoiceId, null);
  assert.equal(st.activeSfx.size, 2);
  assert.equal(st.ducked, false);

  // SILENCE ALL clears every layer cleanly
  coldWarAudio.stopAll();
  st = coldWarAudio.getState();
  assert.equal(st.activeSfx.size, 0);
  assert.equal(st.activeVoiceId, null);
  assert.equal(st.activeLayerCount, 0);
  assert.equal(st.ducked, false);
});

