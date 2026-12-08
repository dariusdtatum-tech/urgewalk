#!/usr/bin/env node
/**
 * Word guard for served site files (read-only dev check; never part of the live site).
 * Fails if any served text file contains the banned helpline word, "coming soon",
 * or a price pattern ($ followed by a digit).
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

const EXCLUDED_PREFIXES = ['tools/', 'tests/', 'records/', 'scripts/', 'node_modules/', '.'];
const EXCLUDED_FILES = new Set([
  'package.json',
  'package-lock.json',
  'AGENTS.md',
  'DESIGN-RULES.md',
  'CNAME',
  '_config.yml',
]);
const SERVED_EXT = /\.(html|js|css|json|webmanifest|txt|xml|svg)$/i;

export const WORD_GUARD_RULES = [
  { id: 'banned-helpline-word', regex: new RegExp('suic' + 'ide', 'i') },
  { id: 'coming-soon', regex: /coming soon/i },
  { id: 'price', regex: /\$\d/ },
];

// Pre-launch: check.mjs enforces banned-helpline-word only; the launch branch switches coming-soon and price on (D318).
export const LIVE_WORD_GUARD_RULES = WORD_GUARD_RULES.filter((r) => r.id === 'banned-helpline-word');

export function isServedFile(relPath) {
  const rel = relPath.replace(/\\/g, '/');
  if (!rel || EXCLUDED_FILES.has(rel)) return false;
  if (EXCLUDED_PREFIXES.some((prefix) => rel.startsWith(prefix))) return false;
  return SERVED_EXT.test(rel);
}

export function scanText(text, fileLabel = '<text>', rules = WORD_GUARD_RULES) {
  const hits = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    for (const rule of rules) {
      const m = rule.regex.exec(line);
      if (m) {
        hits.push({
          file: fileLabel,
          line: i + 1,
          rule: rule.id,
          match: m[0],
          snippet: line.trim().slice(0, 140),
        });
      }
    }
  }
  return hits;
}

export function scanFile(filePath, label = filePath, rules = WORD_GUARD_RULES) {
  const buf = readFileSync(filePath);
  const headLen = Math.min(buf.length, 8192);
  for (let i = 0; i < headLen; i += 1) {
    if (buf[i] === 0) return [];
  }
  return scanText(buf.toString('utf8'), label, rules);
}

export function runWordGuard(rootDir = ROOT, rules = LIVE_WORD_GUARD_RULES) {
  const raw = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard', '-z'],
    { cwd: rootDir },
  ).toString();
  const files = raw.split('\0').filter((f) => f && isServedFile(f)).sort();
  const hits = [];
  for (const rel of files) {
    hits.push(...scanFile(join(rootDir, rel), rel, rules));
  }
  return { checkedCount: files.length, files, hits };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { checkedCount, hits } = runWordGuard(ROOT);
  if (hits.length) {
    console.log(`FAIL: word guard found ${hits.length} hit(s) across ${checkedCount} served file(s):`);
    for (const h of hits) {
      console.log(`  - ${h.file}:${h.line} [${h.rule}] (${h.match}) ${h.snippet}`);
    }
    process.exit(1);
  }
  console.log(`PASS: word guard checked ${checkedCount} served file(s), 0 hits.`);
}
