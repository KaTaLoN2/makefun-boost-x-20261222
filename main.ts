// Round seven of the daily make.fun Boost X bounty (22 Dec 2026 opening).
// Validates POSTS.json and emits a deterministic summary.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.env.MAKEFUN_BOT_DIR ?? '.';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const fail = (msg: string): never => {
  console.error(msg);
  process.exit(1);
};

let parsed: { posts?: unknown };
try {
  parsed = JSON.parse(readFileSync(join(root, 'POSTS.json'), 'utf8'));
} catch {
  fail('cannot read POSTS.json');
}

if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  fail('want between one and four posts');
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]{10,})$/;
const seen = new Set<string>();
const clean: string[] = [];
let handle = '';

for (const item of parsed.posts) {
  if (typeof item !== 'string') fail('post entries must be strings');
  const url = item.trim();
  const match = pattern.exec(url);
  if (!match) fail(`not an X status url: ${url}`);
  const who = match[1].toLowerCase();
  if (!handle) handle = who;
  if (who !== handle) fail('posts span multiple accounts');
  if (seen.has(match[2])) fail('repeated post id');
  seen.add(match[2]);
  clean.push(url);
}

if (handle === 'makefunai') fail('the pool account cannot enter itself');

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'POSTS.json'), JSON.stringify({ posts: clean }, null, 2) + '\n');
writeFileSync(
  join(out, 'summary.json'),
  JSON.stringify({ competition: 'boost-x-daily-20261222-2000', handle, count: clean.length, posts: clean }, null, 2) + '\n',
);
console.log(`ok: ${clean.length} post(s) by @${handle} for boost-x-daily-20261222-2000`);
