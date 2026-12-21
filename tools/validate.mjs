// SPDX-License-Identifier: CC0-1.0
//
// Checks the typed layer in data/ (written by tools/extract.mjs from the notes).
//
// Errors (exit code 1):
//   - data/ is stale against the notes (extract.mjs --check);
//   - a source id is defined twice, or a record lacks its id, note, key or citation;
//   - a quotation names no source, or a source that does not resolve; an invented text gives no basis;
//   - a register or warrant is not one of the allowed values; a moment id is not in catalog/MOMENTS.md;
//   - catalog/wanted.json: an id twice, an unknown type, priority or status, an entry with neither title nor author;
//   - with the library present: a verbatim quotation (or the basis of an invented one) is not found in it.
// Gaps (listed, exit code 0 unless --strict): a quotation without a register or without a warrant.
//
// The library (`../library/`, or LIBRARY_DIR) holds the copyrighted texts and is in no repository. Without it the verbatim
// check is skipped and says so; everything else still runs. With it, each quotation is split at its omission marks
// (… / ... / [ … ], or "…" "…" for two quotations in one block) and every part of four words or more must occur, after normalisation (Unicode NFKC, case, quotation
// marks, dashes, hyphenation at line ends and its traces ("en- soulment"), whitespace; the time stamps and speaker labels of transcripts), in one file of library/flat/ or library/extracted/.
//   node tools/validate.mjs [--strict] [--no-library] [--list]
// --list prints every quotation the library check could not find, with its note and line.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { REGISTERS, WARRANTS } from './extract.mjs';

const root = path.resolve(import.meta.dirname, '..');
const args = new Set(process.argv.slice(2));
const read = (n) => JSON.parse(fs.readFileSync(path.join(root, 'data', n), 'utf8'));
const errors = [], gaps = [];
const err = (m) => errors.push(m);

// 1. fresh
try { execFileSync(process.execPath, [path.join(root, 'tools/extract.mjs'), '--check'], { stdio: 'pipe' }); }
catch (e) { err('data/ is stale against the notes: run node tools/extract.mjs\n' + String(e.stdout)); }

const moments = read('moments.json'), sources = read('sources.json'), quotations = read('quotations.json');
const momentIds = new Set(moments.map((m) => m.id));
const families = new Set(moments.map((m) => m.id.split('.')[0] + '.*'));

// 2. sources
const byId = new Map();
for (const s of sources) {
  if (!s.id || !s.note || !s.key || !s.citation) err(`source ${s.id ?? '?'} (note ${s.note}, line ${s.definedAt}): id, note, key and citation are required`);
  if (byId.has(s.id)) err(`source ${s.id} is defined twice (lines ${byId.get(s.id).definedAt} and ${s.definedAt})`);
  byId.set(s.id, s);
}

// 3. quotations
const qid = new Set();
for (const q of quotations) {
  const at = `${q.id} (notes/${q.note}-…, line ${q.line})`;
  if (qid.has(q.id)) err(`${at}: id twice`);
  qid.add(q.id);
  if (!q.text) err(`${at}: empty quotation`);
  if (q.kind === 'invented' && !q.basis) err(`${at}: an invented text without the basis it was made after`);
  if (!q.source) err(`${at}: source "${q.sourceKey ?? q.attribution.slice(0, 40)}" does not resolve${q.sourceCandidates ? ' (several: ' + q.sourceCandidates.join(', ') + ')' : ''}`);
  else if (!byId.has(q.source)) err(`${at}: source ${q.source} does not exist`);
  for (const r of q.register) if (!REGISTERS.includes(r)) err(`${at}: unknown register "${r}"`);
  for (const w of q.warrant) if (!WARRANTS.includes(w)) err(`${at}: unknown warrant "${w}"`);
  for (const m of q.moments) if (!momentIds.has(m) && !families.has(m)) err(`${at}: unknown moment "${m}"`);
  if (!q.register.length) gaps.push(`${at}: no register`);
  if (!q.warrant.length) gaps.push(`${at}: no warrant`);
}

// 4. the wanted list (catalog/wanted.json, CSL-JSON kept by hand beside WANTED.md)
{
  const TYPES = ['book', 'chapter', 'article-journal', 'thesis', 'report', 'manuscript', 'document', 'motion_picture', 'dataset'];
  const seenW = new Set();
  for (const w of JSON.parse(fs.readFileSync(path.join(root, 'catalog/wanted.json'), 'utf8'))) {
    const at = `catalog/wanted.json ${w.id ?? '?'}`;
    if (!w.id || seenW.has(w.id)) err(`${at}: id missing or twice`);
    seenW.add(w.id);
    if (!TYPES.includes(w.type)) err(`${at}: type "${w.type}" is not one of ${TYPES.join(', ')}`);
    if (!w.title && !w.author && !w.editor) err(`${at}: neither title nor author`);
    if (![1, 2, 3].includes(w.custom?.priority)) err(`${at}: priority must be 1, 2 or 3`);
    if (!['not held', 'held-unreadable'].includes(w.custom?.status)) err(`${at}: status must be "not held" or "held-unreadable"`);
    if (w.DOI && !/^10\.\d{4,}\//.test(w.DOI)) err(`${at}: DOI "${w.DOI}" is not a DOI`);
  }
}

// 5. verbatim, against the library
const LIB = process.env.LIBRARY_DIR ?? path.resolve(root, '../library');
let libNote = '';
if (args.has('--no-library')) libNote = 'library check skipped (--no-library)';
else if (!fs.existsSync(path.join(LIB, 'flat'))) libNote = `library check skipped: no ${path.join(LIB, 'flat')} (set LIBRARY_DIR)`;
else {
  const QUOTE = /[‘’‚‛′`´]/g, DQUOTE = /[“”„‟″«»‹›]/g, DASH = /[‐‑‒–—―−]/g;
  // speech-to-text transcripts carry [hh:mm:ss] stamps and "Speaker N:" labels inside the text, and subtitle files a literal
  // "\\h" for a hard break, where a quotation may cross them
  const norm = (s) => s.normalize('NFKC').replace(/\u00ad/g, '').replace(/\[\d{1,2}:\d{2}(?::\d{2})?\]/g, ' ').replace(/\bSpeaker \d+:/g, ' ').replace(/\\h/g, ' ').replace(/-\s*\n\s*/g, '').replace(/(\p{L})-\s+(\p{Ll})/gu, '$1$2').replace(QUOTE, "'").replace(DQUOTE, '"').replace(DASH, '-')
    .toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  // the parts of a quotation: split at omission marks and editorial brackets
  // (and between two quotations in one block: "…" "…")
  const parts = (t) => t.split(/\s*(?:…|\.\.\.|\[[^\]]*\]|["”]\s+["“])\s*/).map(norm).filter((p) => p.split(' ').length >= 4);
  const todo = [];
  for (const q of quotations) {
    const t = q.kind === 'invented' ? q.basis : q.text;
    if (!t) continue;
    const ps = parts(t);
    if (ps.length) todo.push({ q, ps, found: new Array(ps.length).fill(null) });
  }
  // 4-word shingles of every part point to the parts; a file is read once, and a part is confirmed by indexOf only where
  // one of its shingles occurs
  const K = 4;
  const index = new Map();
  todo.forEach((t, ti) => t.ps.forEach((p, pi) => {
    const w = p.split(' ');
    for (let i = 0; i + K <= w.length; i += 2) { const k = w.slice(i, i + K).join(' '); if (!index.has(k)) index.set(k, []); index.get(k).push([ti, pi]); }
  }));
  const files = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith('.txt')) files.push(f); } };
  walk(path.join(LIB, 'flat'));
  if (fs.existsSync(path.join(LIB, 'extracted'))) walk(path.join(LIB, 'extracted'));
  for (const f of files) {
    const text = norm(fs.readFileSync(f, 'utf8'));
    const w = text.split(' ');
    const cand = new Set();
    for (let i = 0; i + K <= w.length; i++) { const hit = index.get(w[i] + ' ' + w[i + 1] + ' ' + w[i + 2] + ' ' + w[i + 3]); if (hit) for (const [ti, pi] of hit) if (!todo[ti].found[pi]) cand.add(ti * 1000 + pi); }
    for (const c of cand) { const t = todo[Math.floor(c / 1000)], pi = c % 1000; if (text.includes(t.ps[pi])) t.found[pi] = path.relative(LIB, f); }
  }
  let ok = 0;
  const missing = [];
  for (const t of todo) {
    if (t.found.every(Boolean)) ok++;
    else missing.push(t);
  }
  for (const t of missing) err(`notes/${t.q.note}, line ${t.q.line} (${t.q.id}, ${t.q.source ?? t.q.sourceKey}): ${t.q.kind === 'invented' ? 'basis' : 'quotation'} not found in the library: "${t.ps[t.found.findIndex((x) => !x)].slice(0, 70)}"`);
  libNote = `library: ${ok} of ${todo.length} quotations found verbatim in ${files.length} files (${quotations.length - todo.length} too short to check: under four words)`;
}

// report
const listAll = args.has('--list');
const show = (title, xs, n) => { if (!xs.length) return; console.log(`${title} (${xs.length}):`); for (const x of (listAll ? xs : xs.slice(0, n))) console.log('  ' + x); if (!listAll && xs.length > n) console.log(`  … ${xs.length - n} more (--list)`); };
show('errors', errors, 40);
show('gaps', gaps, 10);
const withBoth = quotations.filter((q) => q.register.length && q.warrant.length).length;
console.log(`${sources.length} sources, ${quotations.length} quotations (${quotations.filter((q) => q.source).length} resolved; ${withBoth} with register and warrant), ${moments.length} moments`);
if (libNote) console.log(libNote);
if (errors.length || (args.has('--strict') && gaps.length)) process.exit(1);
console.log('ok');
