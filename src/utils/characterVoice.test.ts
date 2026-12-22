import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  CHARACTER_VOICES,
  characterVoiceEngine,
  getCharacterVoicePreset,
  listCharacterVoiceIds,
} from "./characterVoice";

const EXPECTED_BRANCHES = ["usn", "cv6", "1st_mar", "9th_inf", "2nd_armd", "8th_af"];

test("all 6 Slide 3 roster branches have authentic voiceover presets and valid MP3 files", () => {
  const ids = listCharacterVoiceIds();
  for (const id of EXPECTED_BRANCHES) {
    assert.ok(ids.includes(id), `Missing voice preset for ${id}`);
    const preset = getCharacterVoicePreset(id);
    assert.ok(preset, `Preset undefined for ${id}`);
    assert.ok(preset.name.length > 0);
    assert.ok(preset.actor.length > 0);
    assert.ok(preset.quote.length > 10);
    assert.ok(preset.voiceUrl, `Missing voiceUrl for ${id}`);
    assert.match(preset.voiceUrl, new RegExp(`/assets/audio/voices/${id}\\.mp3$`));

    const diskPath = path.join(process.cwd(), "public", "assets", "audio", "voices", `${id}.mp3`);
    assert.ok(fs.existsSync(diskPath), `Missing audio asset on disk: ${diskPath}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 50_000, `Audio asset unexpectedly small (${stat.size} bytes): ${diskPath}`);
  }

  for (const id of ["1st_cav", "cav_sherman"]) {
    assert.ok(ids.includes(id), `Missing voice preset for ${id}`);
    const preset = getCharacterVoicePreset(id);
    assert.ok(preset, `Preset undefined for ${id}`);
    assert.ok(preset.quote.length > 10);
  }
});

test("character voice actor credits match the requested 1940s voice actors", () => {
  assert.match(CHARACTER_VOICES.usn.actor, /Clarence E\. Nash/i);
  assert.match(CHARACTER_VOICES.cv6.actor, /José Oliveira.*Joaquin Garay/i);
  assert.match(CHARACTER_VOICES["1st_mar"].actor, /Mel Blanc/i);
  assert.match(CHARACTER_VOICES["1st_cav"].actor, /Arthur Q\. Bryan/i);
  assert.match(CHARACTER_VOICES.cav_sherman.actor, /Mel Blanc/i);
  assert.match(CHARACTER_VOICES["9th_inf"].actor, /José Oliveira.*Mel Blanc/i);
  assert.match(CHARACTER_VOICES["2nd_armd"].actor, /Pinto Colvig/i);
  assert.match(CHARACTER_VOICES["8th_af"].actor, /Mel Blanc/i);
});

test("characterVoiceEngine play/switch/toggle/stop transitions cleanly", () => {
  const events: Array<string | null> = [];
  const unsubscribe = characterVoiceEngine.subscribe((id) => events.push(id));

  characterVoiceEngine.play(CHARACTER_VOICES.usn);
  assert.equal(characterVoiceEngine.getActiveId(), "usn");

  // Switching directly to another character updates activeId
  characterVoiceEngine.play(CHARACTER_VOICES["1st_mar"]);
  assert.equal(characterVoiceEngine.getActiveId(), "1st_mar");

  // Clicking same playing voice toggles it off
  characterVoiceEngine.play(CHARACTER_VOICES["1st_mar"]);
  assert.equal(characterVoiceEngine.getActiveId(), null);

  characterVoiceEngine.play(CHARACTER_VOICES["8th_af"]);
  assert.equal(characterVoiceEngine.getActiveId(), "8th_af");
  characterVoiceEngine.stop();
  assert.equal(characterVoiceEngine.getActiveId(), null);

  unsubscribe();
  assert.deepEqual(events, [null, "usn", null, "1st_mar", null, "8th_af", null]);
});
