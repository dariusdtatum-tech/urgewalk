#!/usr/bin/env node
/**
 * Unit test for tools/word-guard.mjs (passing fixture, failing fixture, and live site).
 * Dev-only; not part of the live site.
 */
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runWordGuard, scanFile } from '../tools/word-guard.mjs';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

const passFile = join(ROOT, 'tests/fixtures/word-guard-pass.html');
const failFile = join(ROOT, 'tests/fixtures/word-guard-fail.html');

// 1. Passing fixture -> 0 hits
const passHits = scanFile(passFile, 'tests/fixtures/word-guard-pass.html');
assert.equal(passHits.length, 0, `Expected 0 hits on pass fixture, got ${JSON.stringify(passHits)}`);
console.log('PASS fixture: 0 hits');

// 2. Failing fixture -> detects coming-soon and price
const failHits = scanFile(failFile, 'tests/fixtures/word-guard-fail.html');
const failRules = failHits.map((h) => h.rule).sort();
assert.deepEqual(failRules, ['coming-soon', 'price'], `Expected coming-soon + price, got ${JSON.stringify(failHits)}`);
console.log(`FAIL fixture caught expected rules: ${failRules.join(', ')}`);

// 3. Ephemeral tmp fixture -> detects banned helpline word without storing it in repo
const tmpDir = mkdtempSync(join(tmpdir(), 'uw-word-guard-'));
try {
  const bannedSample = join(tmpDir, 'banned.html');
  writeFileSync(bannedSample, '<p>Call 988 (' + 'Suic' + 'ide &amp; Crisis Lifeline, 24/7).</p>\n');
  const bannedHits = scanFile(bannedSample, 'banned.html');
  assert.deepEqual(bannedHits.map((h) => h.rule), ['banned-helpline-word']);
  console.log('TEMP banned-helpline-word fixture caught expected rule: banned-helpline-word');
} finally {
  rmSync(tmpDir, { recursive: true, force: true });
}

// 4. Live served site files -> 0 hits
const siteReport = runWordGuard(ROOT);
assert.equal(siteReport.hits.length, 0, `Live site failed word guard: ${JSON.stringify(siteReport.hits)}`);
console.log(`LIVE SITE: ${siteReport.checkedCount} served files checked, 0 hits -> PASS`);
