// boost-x-daily-20261201-0600 — entry validator + copier
//
// Reads POSTS.json from the repository root, checks that it is a JSON
// object of the shape { "posts": [...] } where every entry is an X status
// address (up to four posts, one per quoted pool post), and writes a
// byte-identical copy of the file to /output/POSTS.json.
//
// Node 22, standard library only, no network access. Exits non-zero with a
// clear message whenever POSTS.json is missing, malformed, or fails
// validation, so a broken entry can never be submitted silently.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "POSTS.json");

// An X status address: https://x.com/<handle>/status/<digits> (twitter.com
// mirrors are accepted too, since the house reads them through FxTwitter).
const STATUS_PATTERN = /^https:\/\/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+(?:\?.*)?$/;

const MAX_POSTS = 4;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function clearOutputDir() {
  // Clear only the CONTENTS of /output. The directory itself is a mount
  // point for the grader and must never be removed.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const entry of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
  }
}

function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const postsPath = resolve(here, "POSTS.json");

  let raw;
  try {
    raw = readFileSync(postsPath, "utf8");
  } catch {
    fail(`cannot read POSTS.json at ${postsPath}`);
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    fail(`POSTS.json is not valid JSON: ${err.message}`);
  }

  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    fail('POSTS.json must be a JSON object like {"posts": [...]}');
  }
  if (!Array.isArray(data.posts)) {
    fail('POSTS.json must contain a "posts" array');
  }
  if (data.posts.length > MAX_POSTS) {
    fail(`POSTS.json lists ${data.posts.length} posts, but at most ${MAX_POSTS} are allowed`);
  }

  for (const [index, post] of data.posts.entries()) {
    if (typeof post !== "string" || !STATUS_PATTERN.test(post)) {
      fail(
        `posts[${index}] is not a valid X status address: ${JSON.stringify(post)} ` +
        `(expected https://x.com/<handle>/status/<id>)`,
      );
    }
  }

  // One post of yours per make.fun post: the same address twice is never
  // two different posts, so duplicates are rejected outright.
  const seen = new Set();
  for (const post of data.posts) {
    if (seen.has(post)) {
      fail(`duplicate post address in POSTS.json: ${post}`);
    }
    seen.add(post);
  }

  clearOutputDir();
  writeFileSync(OUTPUT_FILE, raw, "utf8");
  console.log(`ok: validated ${data.posts.length} post(s) and wrote ${OUTPUT_FILE}`);
}

main();
