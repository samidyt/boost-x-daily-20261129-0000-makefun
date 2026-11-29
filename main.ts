// Entry program for make.fun bounty "boost-x-daily-20261129-0000" (Node 22,
// standard library only, no network access).
//
// What it does: read POSTS.json from the repository root and write it to
// /output/POSTS.json, where the house gate reads it. The entry itself is the
// X posts named in POSTS.json; nothing this program writes about them is
// scored, so the program's only job is to hand the list over byte-for-byte
// deterministically.
//
// Determinism: the file is parsed, validated, then re-serialised in one
// canonical form, so two runs over the same POSTS.json always write the
// exact same bytes, whatever whitespace the input file happened to use.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE_PATH = join(BOT_DIR, 'POSTS.json');
const TARGET_PATH = join(OUTPUT_DIR, 'POSTS.json');

// Never overwrite the input: if the output directory is the repository
// root itself, writing would clobber the POSTS.json we just read.
if (resolve(SOURCE_PATH) === resolve(TARGET_PATH)) {
  fail('MAKEFUN_OUTPUT_DIR must differ from MAKEFUN_BOT_DIR');
}

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const raw = (() => {
  try {
    return readFileSync(SOURCE_PATH, 'utf8');
  } catch (err) {
    fail(`could not read ${SOURCE_PATH}: ${(err as Error).message}`);
  }
})();

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be a JSON object of the form {"posts": [...]}');
}

const posts = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(posts) || posts.some((entry) => typeof entry !== 'string')) {
  fail('POSTS.json "posts" must be a list of post URL strings');
}

if (posts.length > 4) {
  fail(`POSTS.json names ${posts.length} posts; at most 4 are allowed`);
}

// Each entry must be an X post address as X's Share button gives it:
// https://x.com/<handle>/status/<id> (twitter.com forms are read the same
// way by the house). Anything else is refused by the gate, so fail here
// with the offending entry named instead of handing over a bad list.
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
for (const entry of posts) {
  if (!POST_URL.test(entry)) {
    fail(`not an X post address: ${entry}`);
  }
}

const canonical = `${JSON.stringify({ posts }, null, 2)}\n`;

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  writeFileSync(TARGET_PATH, canonical, 'utf8');
} catch (err) {
  fail(`could not write ${TARGET_PATH}: ${(err as Error).message}`);
}

console.log(`Wrote ${posts.length} post(s) to ${TARGET_PATH}`);
