// SPDX-License-Identifier: CC0-1.0
//
// Reads the reading notes (notes/NN-*.md) and the moment list (catalog/MOMENTS.md) and writes the typed layer:
//   data/sources.json      every source a note defines: its "Sources read" table rows and the inline definitions
//                          ("— KEY: author, title …") on attribution lines
//   data/quotations.json   every blockquote with its attribution line: the verbatim text, gloss, source, locator,
//                          register and warrant (and where they were read from), moment ids
//   data/moments.json      the moment ids of catalog/MOMENTS.md
// The notes are the master: edit them, then run this again. `--check` writes nothing and exits 1 when the files in data/
// differ from what the notes give (tools/validate.mjs runs it).
//   node tools/extract.mjs [--check]
// No dependencies. Nothing here reads the library; tools/validate.mjs does, when it is present.

import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = path.resolve(import.meta.dirname, '..');
const check = process.argv.includes('--check');

export const REGISTERS = ['morphological', 'biokinetic', 'biodynamic', 'psychological', 'empirical-psych', 'anthroposophic', 'cosmological', 'artistic'];
export const WARRANTS = ['measured', 'inferred', 'reported', 'claimed', 'contested', 'refuted', 'invented', 'invented-after-narration'];
const REG_ALIAS = { biokinetics: 'biokinetic' };

// ------------------------------------------------------------------ moments
function moments() {
  const text = fs.readFileSync(path.join(root, 'catalog/MOMENTS.md'), 'utf8');
  const out = [];
  for (const line of text.split('\n')) {
    const m = /^\| `([a-z]+\.[a-z0-9-]+)` \| (.*?) \| (.*?) \|\s*$/.exec(line);
    if (m) out.push({ id: m[1], moment: m[2].trim(), time: m[3].trim() });
  }
  return out;
}

// ------------------------------------------------------------------ helpers
const cells = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim());
const stripMd = (s) => s.replace(/\*\*?|`/g, '').trim();
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 8);

// register and warrant tags in a piece of text: `reg`, `reg · war`, `reg`/`reg`, (reg, war), "register `x`", "warrant `y`"
function tags(text) {
  const reg = new Set(), war = new Set();
  const take = (w) => {
    const t = REG_ALIAS[w] ?? w;
    if (REGISTERS.includes(t)) reg.add(t);
    else if (WARRANTS.includes(t)) war.add(t);
  };
  for (const m of text.matchAll(/`([a-z-]+(?:\s*[·/,]\s*[a-z-]+)*)`/g)) for (const w of m[1].split(/\s*[·/,]\s*/)) take(w);
  for (const m of text.matchAll(/\(\s*([a-z-]+)\s*[,·]\s*([a-z-]+)/g)) if (REGISTERS.includes(REG_ALIAS[m[1]] ?? m[1])) { take(m[1]); take(m[2]); }
  return { register: [...reg], warrant: [...war] };
}

// ------------------------------------------------------------------ one note
function readNote(file, momentIds) {
  const note = file.slice(0, 2);
  const text = fs.readFileSync(path.join(root, 'notes', file), 'utf8');
  const lines = text.split('\n');
  const sources = [];
  const quotes = [];

  // sources: every table whose header starts with "id" (or "file", where a note keys its sources by file name)
  const add = (key, aliases, citation, row, line, prevAuthor) => {
    if (sources.some((s) => s.key === key)) return prevAuthor; // a second row for a key already defined ("(see above)", "JIA17 (above)")
    const a = /^(.*?),\s*(?:\*|"|“|‘|'|„)/.exec(citation);
    let author = a ? stripMd(a[1]) : null;
    if (author && /^id\.?$/i.test(author)) author = prevAuthor;
    const t = /\*([^*]+)\*|"([^"]+)"|“([^”]+)”|‘([^’]+)’|„([^“”]+)[“”]/.exec(citation);
    const years = [...citation.matchAll(/\b(1[6-9]\d\d|20[0-2]\d)\b/g)].map((m) => Number(m[1]));
    sources.push({
      id: `${note}/${key}`, note, key, ...(aliases.length ? { aliases } : {}),
      citation: citation.trim(), author, title: t ? (t[1] ?? t[2] ?? t[3] ?? t[4] ?? t[5]).trim() : null,
      year: years.length ? Math.min(...years) : null,
      file: row.file ?? null, size: row.size ?? null, read: row.read ?? null,
      definedAt: line,
    });
    return author ?? prevAuthor;
  };
  for (let i = 0; i < lines.length; i++) {
    if (!/^\|\s*(id|file\b[^|]*?)\s*\|/i.test(lines[i])) continue;
    const head = cells(lines[i]).map((h) => h.toLowerCase());
    const byFile = head[0].startsWith('file');
    let prevAuthor = null;
    for (let j = i + 2; j < lines.length && lines[j].startsWith('|'); j++) {
      const c = cells(lines[j]);
      const col = (...names) => { for (const n of names) { const k = head.findIndex((h) => h.startsWith(n)); if (k > 0 && c[k]) return c[k]; } return null; };
      const rawKey = stripMd(c[0]).replace(/,$/, '');
      if (!rawKey || momentIds.has(rawKey)) continue; // a table of moments, not of sources
      const citation = col('author') ?? col('source') ?? c[1] ?? '';
      if (/^\(see above\)/i.test(stripMd(citation))) continue;
      const row = { file: byFile ? rawKey : col('file'), size: col('size'), read: col('read') };
      const keyM = /^([^\s(]+)/.exec(rawKey);
      // "W10 (= W14, byte-identical size)": the key is the first token; the parenthesis names aliases
      const aliases = [...rawKey.matchAll(/=\s*([A-Z][A-Za-z0-9-]*)/g)].map((m) => m[1]);
      const parts = rawKey.split(/,\s*/).map((x) => x.trim());
      // "JIA17, HUI24, TAY23": several sources in one row, each a key of its own, sharing the row's citation
      if (parts.length > 1 && parts.every((x) => /^[A-Z][A-Za-z0-9-]*$/.test(x))) {
        for (const k of parts) prevAuthor = add(k, [], citation, row, j + 1, prevAuthor);
        continue;
      }
      // "SL20-1…6": one row for a numbered series; "V20-1, 1a, 2…7": members written as suffixes after the first
      const prefix = keyM[1].replace(/,$/, '').replace(/[0-9]+[a-z]?(…\d+)?$/, '');
      const expand = (item) => { const r = /^(.*?)(\d+)…(\d+)$/.exec(item); if (!r) return [item]; const o = []; for (let n = Number(r[2]); n <= Number(r[3]); n++) o.push(r[1] + n); return o; };
      const members = [...expand(keyM[1].replace(/,$/, '')), ...(parts.length > 1 && /^[0-9]+[a-z]?(…\d+)?$/.test(parts[1]) ? parts.slice(1).flatMap((x) => expand(prefix + x)) : [])];
      prevAuthor = add(members[0], [...aliases, ...members.slice(1)], citation, row, j + 1, prevAuthor);
    }
  }
  // sources defined in prose: a paragraph that begins "Source ids" and says "KEY = what it is, KEY = …"
  for (let i = 0; i < lines.length; i++) {
    if (!/^Source ids\b/.test(lines[i])) continue;
    let para = '';
    for (let j = i; j < lines.length && lines[j].trim(); j++) para += ' ' + lines[j];
    for (const m of para.matchAll(/\b([A-Z][A-Z0-9]*(?:-[A-Za-z0-9]+)*) = (.+?)(?=, [A-Z][A-Z0-9]*(?:-[A-Za-z0-9]+)* = |\. |\.$)/g)) add(m[1], [], m[2], {}, i + 1, null);
  }
  const tableKeys = new Set(sources.flatMap((s) => [s.key, ...(s.aliases ?? [])]));

  // sections, for defaults: the nearest heading above a line
  const headingAt = [];
  let cur = '';
  for (let i = 0; i < lines.length; i++) { if (/^#{1,4} /.test(lines[i])) cur = lines[i].replace(/^#+ /, ''); headingAt.push(cur); }
  // the note-wide default: a tag sentence in the lines before the first "##" heading after the title, or a line that
  // says "Register and warrant for every entry" / "Default register"
  let noteDefault = { register: [], warrant: [] };
  for (let i = 0; i < Math.min(lines.length, 200); i++) {
    if (/register and warrant for every|default register|^register `|unless marked/i.test(lines[i])) {
      const t = tags(lines.slice(i, i + 3).join(' '));
      if (t.register.length || t.warrant.length) { noteDefault = t; break; }
    }
  }

  const speakerTypes = /type \*\*b\*\*|\(type \*\*[as]\*\*\)/.test(lines.slice(0, 12).join(' '));
  // quotations: a run of "> " lines, then (after blank lines and kind:/basis: lines) the attribution "— …"
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith('>')) continue;
    const start = i;
    const body = [];
    while (i < lines.length && lines[i].startsWith('>')) body.push(lines[i++].replace(/^>\s?/, ''));
    let j = i;
    const meta = [];
    while (j < lines.length && j - i < 6 && !lines[j].startsWith('— ') && !lines[j].startsWith('>') && !/^#/.test(lines[j])) { if (lines[j].trim()) meta.push(lines[j]); j++; }
    // the entry format of the voice notes: no "— " line, but a bullet "- locator: …" (or "- **locator:** …") below; the
    // source is then the one source the note defines
    const LOC = /^-\s*(?:\*\*)?locator:?(?:\*\*)?:?\s*/i;
    const entry = !(j < lines.length && lines[j].startsWith('— ')) && meta.some((l) => LOC.test(l));
    if (!entry && !(j < lines.length && lines[j].startsWith('— '))) { i = start + body.length - 1; continue; } // a blockquote that is not a citation
    let attr, after = [];
    if (entry) {
      const li = meta.findIndex((l) => LOC.test(l));
      after = meta.slice(li);
      let k = start + body.length;
      while (k < lines.length && !LOC.test(lines[k])) k++;
      for (k = k + 1; k < lines.length && lines[k].trim() && !lines[k].startsWith('>') && !/^#/.test(lines[k]); k++) after.push(lines[k]);
      meta.splice(li);
      const own = sources.filter((s2) => s2.note === note);
      attr = (own.length === 1 ? own[0].key + ', ' : '') + after[0].replace(LOC, '');
      i = k - 1;
    } else {
      attr = lines[j].slice(2).trim();
      let k = j + 1;
      while (k < lines.length && lines[k].trim() && !lines[k].startsWith('>') && !lines[k].startsWith('— ') && !/^#/.test(lines[k])) after.push(lines[k++]);
      i = j;
    }

    const textAll = body.join('\n').trim();
    let gloss = null;
    const glossLines = [...after, ...meta].filter((l) => /^gloss:/i.test(l.trim()));
    if (glossLines.length) gloss = glossLines.map((l) => l.trim().replace(/^gloss:\s*/i, '')).join(' ');
    const bodyGloss = /\n?gloss:\s*([\s\S]*)$/i.exec(textAll);
    const text = (bodyGloss ? textAll.slice(0, bodyGloss.index) : textAll).replace(/\s*\n\s*/g, ' ').trim();
    if (bodyGloss && !gloss) gloss = bodyGloss[1].replace(/\s*\n\s*/g, ' ').trim();
    // "kind: invented (ours)" below the quotation, or in the entry's head above it ("- chapter/stage: 0 · kind: invented (ours)")
    let headKind = false;
    for (let b = start - 1; b >= 0 && !/^#/.test(lines[b]) && !lines[b].startsWith('>') && !lines[b].startsWith('— '); b--) if (/kind:\s*invented/i.test(lines[b])) headKind = true;
    const invented = headKind || meta.some((l) => /^kind:\s*invented/i.test(l.trim()));
    const BASIS = /^basis(?:\s*\(([a-z-]+)\))?:\s*/i; // "basis:" or "basis (de):"
    const basisLine = meta.find((l) => BASIS.test(l.trim()));

    // source key: the longest key this note defines that the attribution starts with; else the first token
    let key = [...tableKeys].filter((k2) => attr === k2 || new RegExp('^' + k2.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:-pdf)?(?![A-Za-z0-9-])').test(attr)).sort((a, b) => b.length - a.length)[0];
    // words of someone else, as printed in a source: "George MacDonald, as quoted in W03, p. 19", "as the epigraph to LY"
    let via = false;
    if (!key) {
      const m = /\b(?:quoted in|epigraph to|cited in)\s+([A-Z][A-Za-z0-9-]*[A-Za-z0-9])/.exec(attr);
      if (m) { key = m[1]; via = true; }
    }
    if (!key) { const m = /^([A-Za-z][A-Za-z0-9.-]*[A-Za-z0-9])/.exec(attr); key = m ? m[1] : null; }
    let locator = key && !via ? attr.slice(attr.indexOf(key) + key.length).replace(/^[\s,;:]+/, '').trim() : attr;
    // an inline definition: "KEY: author, title, …" defines the source here
    const inline = key && !tableKeys.has(key) ? new RegExp('^' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ':\\s+(.+)$').exec(attr) : null;
    if (inline) {
      if (!sources.some((s) => s.key === key)) {
        const citation = inline[1];
        const a = /^(.*?),\s*(?:\*|"|“|‘|')/.exec(citation);
        const t = /\*([^*]+)\*|"([^"]+)"|“([^”]+)”|‘([^’]+)’/.exec(citation);
        const years = [...citation.matchAll(/\b(1[6-9]\d\d|20[0-2]\d)\b/g)].map((m) => Number(m[1]));
        sources.push({ id: `${note}/${key}`, note, key, citation, author: a ? stripMd(a[1]) : null, title: t ? (t[1] ?? t[2] ?? t[3] ?? t[4]).trim() : null, year: years.length ? Math.min(...years) : null, file: null, size: null, read: null, definedAt: j + 1 });
      }
      locator = null; // the line is the definition; a locator, if any, sits in it
    }

    // register and warrant: on the attribution and the lines after it; else the nearest tag above in the same section;
    // else the note's default. A note whose head declares speaker types (a, c, s: `reported`; b: `claimed`) gives the
    // warrant of each entry by its "speaker:" line.
    let t = tags([attr, ...after, ...meta].join(' '));
    let from = t.register.length || t.warrant.length ? 'line' : null;
    const entryLines = [...after, ...meta];
    for (let b = start - 1; b >= 0 && !/^#/.test(lines[b]) && !lines[b].startsWith('>') && !lines[b].startsWith('— '); b--) entryLines.push(lines[b]);
    const sp = speakerTypes ? (/^-?\s*(?:\*\*)?speaker:?(?:\*\*)?:?\s*([abcs])\b/i.exec(entryLines.find((l) => /speaker:/i.test(l)) ?? '')
      ?? /kind:?(?:\*\*)?:?\s*(?:voice|claim)\s+([abcs])\b/i.exec(entryLines.find((l) => /kind:/i.test(l)) ?? '')) : null;
    if (sp && !invented && !t.warrant.length) { t = { register: t.register.length ? t.register : noteDefault.register, warrant: [sp[1].toLowerCase() === 'b' ? 'claimed' : 'reported'] }; from = 'line'; }
    if (!from) {
      // the nearest tagged paragraph above, in the same section, for each of the two (a tag pair is often broken across
      // lines, and a paragraph may name only one of them)
      const sec = headingAt[start];
      const found = { register: null, warrant: null };
      for (let b = start - 1; b >= 0 && headingAt[b] === sec && !(found.register && found.warrant); b--) {
        if (lines[b].startsWith('>') || lines[b].startsWith('— ')) continue; // tags of another quotation do not carry over
        const tl = tags(lines[b]);
        if (!tl.register.length && !tl.warrant.length) continue;
        let p0 = b, p1 = b;
        while (p0 > 0 && lines[p0 - 1].trim() && !/^#|^>|^— /.test(lines[p0 - 1])) p0--;
        while (p1 + 1 < start && lines[p1 + 1].trim() && !/^#|^>|^— /.test(lines[p1 + 1])) p1++;
        const tp = tags(lines.slice(p0, p1 + 1).join(' '));
        if (!found.register && tp.register.length) found.register = tp.register;
        if (!found.warrant && tp.warrant.length) found.warrant = tp.warrant;
        b = p0; // the paragraph is read; go on above it
      }
      if (found.register || found.warrant) { t = { register: found.register ?? [], warrant: found.warrant ?? [] }; from = 'section'; }
    }
    if (!from && (noteDefault.register.length || noteDefault.warrant.length)) { t = noteDefault; from = 'note'; }
    else if (from && !t.register.length && noteDefault.register.length) t = { ...t, register: noteDefault.register };
    // a default that names several warrants names them per kind of entry: it does not settle this one
    if ((from === 'section' || from === 'note') && t.warrant.length > 1) t = { ...t, warrant: [] };
    if (invented && !t.warrant.length) t = { ...t, warrant: ['invented'] };

    const momentsHere = [...new Set([...[attr, ...after, ...meta, headingAt[start]].join(' ').matchAll(/`([a-z]+\.[a-z0-9-]+)`/g)].map((m) => m[1]).filter((id) => momentIds.has(id)))];
    // a bare "`con.*`" line above the quotation names a family of moments
    for (let b = start - 1; b >= Math.max(0, start - 3); b--) { const m = /^`([a-z]+)\.\*`$/.exec(lines[b].trim()); if (m) { momentsHere.push(m[1] + '.*'); break; } }

    quotes.push({
      id: `${note}.${hash(text + '\u0000' + attr)}`, note, line: start + 1, section: headingAt[start] || null,
      kind: invented ? 'invented' : 'verbatim',
      text, ...(gloss ? { gloss } : {}), ...(invented && basisLine ? { basis: basisLine.trim().replace(BASIS, ''), ...(BASIS.exec(basisLine.trim())[1] ? { basisLang: BASIS.exec(basisLine.trim())[1] } : {}) } : {}),
      sourceKey: key, source: null, ...(via ? { via: true } : {}), locator: locator || null, attribution: attr,
      register: t.register, warrant: t.warrant, tagsFrom: from, moments: momentsHere,
    });
  }
  return { sources, quotes };
}

// ------------------------------------------------------------------ all notes
export function extract() {
  const ms = moments();
  const momentIds = new Set(ms.map((m) => m.id));
  const files = fs.readdirSync(path.join(root, 'notes')).filter((f) => /^\d\d-.*\.md$/.test(f)).sort();
  const sources = [], quotations = [];
  for (const f of files) { const r = readNote(f, momentIds); sources.push(...r.sources); quotations.push(...r.quotes); }
  // resolve: the note's own definition first, then a unique definition in another note
  const byKey = new Map();
  for (const s of sources) for (const k of [s.key, ...(s.aliases ?? [])]) { if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(s); }
  for (const q of quotations) {
    if (!q.sourceKey) continue;
    const cands = byKey.get(q.sourceKey) ?? [];
    const own = cands.find((s) => s.note === q.note);
    const norm = (t) => (t ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const titled = cands.filter((c) => c.title);
    const first = titled[0];
    if (own) q.source = own.id;
    else if (cands.length === 1) q.source = cands[0].id;
    // the same key in several notes: the same work when every record's citation names the title of the earliest record
    // that has one; then that record holds
    else if (first && cands.every((c) => norm(c.citation).includes(norm(first.title).slice(0, 24)))) q.source = first.id;
    else if (cands.length > 1) q.sourceCandidates = cands.map((s) => s.id);
  }
  // duplicate quotation ids (the same text and attribution twice in one note) get a counter
  const seen = new Map();
  for (const q of quotations) { const n = seen.get(q.id) ?? 0; seen.set(q.id, n + 1); if (n) q.id += '-' + (n + 1); }
  return { moments: ms, sources, quotations };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const data = extract();
  const out = { 'moments.json': data.moments, 'sources.json': data.sources, 'quotations.json': data.quotations };
  let stale = 0;
  for (const [name, value] of Object.entries(out)) {
    const f = path.join(root, 'data', name);
    const json = JSON.stringify(value, null, 1) + '\n';
    if (check) { if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== json) { console.log('stale: data/' + name); stale++; } }
    else { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, json); }
  }
  const q = data.quotations;
  console.log(`${check ? 'checked' : 'wrote'}: ${data.moments.length} moments, ${data.sources.length} sources, ${q.length} quotations ` +
    `(${q.filter((x) => x.source).length} resolved, ${q.filter((x) => x.register.length && x.warrant.length).length} with register and warrant)`);
  if (stale) process.exit(1);
}
