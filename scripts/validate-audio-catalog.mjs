import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const audioSource = readFileSync(new URL('../src/audioCatalog.ts', import.meta.url), 'utf8');
const approvedHelpers = [...audioSource.matchAll(/approved\('([^']+)'/g)].map((m) => m[1]);
const explicitRecords = [...audioSource.matchAll(/\{\s*["']?contentId["']?:\s*["']([^"']+)["'][\s\S]*?["']?reviewStatus["']?:\s*["']([^"']+)["'][\s\S]*?\}/g)]
  .map((m) => ({ id: m[1], status: m[2] }));
const approved = [...approvedHelpers, ...explicitRecords.filter((record) => record.status === 'approved').map((record) => record.id)];
const pending = explicitRecords.filter((record) => record.status !== 'approved').map((record) => record.id);
const ids = [...approvedHelpers, ...explicitRecords.map((record) => record.id)];

assert.equal(ids.length, 40, 'Production must contain exactly 40 approved audio/content mappings');
assert.equal(new Set(ids).size, ids.length, 'Audio content IDs must be unique');
assert.equal(approved.length, 40, 'Every production audio mapping must be approved; found ' + approved.length);
assert.deepEqual(pending, [], 'Production catalogue must not contain any audio awaiting review');
assert.match(audioSource, /track\.reviewStatus\s*===\s*'approved'/, 'Playback must require editorial approval');
assert.match(audioSource, /track\.languageReviewed/, 'Playback must require language review');
assert.match(audioSource, /track\.rightsConfirmed/, 'Playback must require rights confirmation');

const feccRecord = audioSource.match(/contentId:\s*'song-nanu-fecc'[\s\S]*?\n\s*\}/)?.[0] ?? '';
assert.match(feccRecord, /reviewStatus:\s*'approved'/, 'User-approved Nañu fecc must be available');
assert.match(feccRecord, /languageReviewed:\s*true/, 'User-approved Nañu fecc must retain language approval');
assert.match(feccRecord, /rightsConfirmed:\s*true/, 'Owner-confirmed rights must be preserved');

const nelawalRecord = audioSource.match(/contentId:\s*'song-nelawal-sama-nene'[\s\S]*?\n\s*\}/)?.[0] ?? '';
assert.match(nelawalRecord, /reviewStatus:\s*'approved'/, 'User-approved Nelawal must be available');
assert.match(nelawalRecord, /languageReviewed:\s*true/, 'User-approved Nelawal must retain language approval');
assert.match(nelawalRecord, /rightsConfirmed:\s*true/, 'Owner-confirmed Nelawal rights must be preserved');
assert.ok(audioSource.includes('Yaaye-Sama-Yaay-Version-Masculine.mp3'), 'Yaaye masculine alternative must be present');

assert.match(audioSource, /coverUrl:\s*\`https:\/\/nianikids\.com\/wp-content\/uploads\/2026\/(?:11|12)\//, 'Approved audio records must expose official cover art');
assert.equal((audioSource.match(/approved\('[^']+',\d+,'[^']+','[^']+\.jpg'\)/g) ?? []).length, 27, 'All helper-based approved tracks must have a 16:9 cover mapping');
assert.ok(audioSource.includes("coverUrl: 'https://nianikids.com/wp-content/uploads/2026/11/05_Nu_ngi_fii.jpg'"), 'The Niani theme song must have its official cover');
assert.ok(audioSource.includes("coverUrl: 'https://nianikids.com/wp-content/uploads/2026/11/04_Nianu_fecc.jpg'"), 'Nañu fecc must retain its published cover');
assert.ok(nelawalRecord.includes('03_Nelawal_Sama_Nene.jpg'), 'Nelawal must retain its official cover');

for (const id of ['song-sama-xarit', 'song-joyeux-noel-amis', 'song-petit-papa-noel']) {
  const start = audioSource.indexOf("contentId: '" + id + "'");
  const end = audioSource.indexOf('\n  },', start);
  assert.ok(start >= 0 && end > start && audioSource.slice(start, end).includes('coverUrl:'), 'Latest song must retain its official cover: ' + id);
}
assert.equal((audioSource.match(/coverUrl:\s*'https:\/\/nianikids\.com\/wp-content\/uploads\/2026\/(?:11|12)\//g) ?? []).length, 9, 'All explicit approved records must retain their official covers');

console.log('Production audio validation passed: 40 approved tracks; 36 have official cover mappings; no pending review files.');
