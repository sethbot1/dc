// Dueckillion: the server's copy of the question bank, so it only counts answers that really are on the list.
// The game checks answers in the browser (instantly, with autocorrect) and sends the matched answer here; this
// file decides whether that answer is valid for that prompt before the crowd counts are touched.
// It reads data/dueckillion.txt (main) and beta/data/dueckillion.txt (beta) from the repository checkout,
// and reloads one when it changes, so new questions don't need a server restart.
// Beta (version 2) builds its prompts from two files with the game's own code, beta/js/dq-core.js, so the prompt ids
// ("p.stripes", "k.red.fruit", "x.round.sweet") and their answers are exactly the game's.
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const FILES = { main: path.join(__dirname, "..", "data", "dueckillion.txt"), beta: path.join(__dirname, "..", "beta", "data", "dueckillion.txt") };
const PROPS = { beta: path.join(__dirname, "..", "beta", "data", "dueckillion-props.txt") };
const CORE = path.join(__dirname, "..", "beta", "js", "dq-core.js");
const cache = {}; // channel -> { mtime, checked, qs: Map(qid -> Set(answer key)) }

// must match norm() in the game (js/20-dueckillion.js)
function norm(s) {
  s = String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/&/g, " and ").replace(/\bst\b\.?/g, "saint").replace(/\bmt\b\.?/g, "mount").trim();
  s = s.replace(/^(the|a|an)\s+/, "");
  return s.replace(/[^a-z0-9]/g, "");
}

// must match parse() in the game: the same prompts get the same ids
function parse(txt) {
  const cats = []; let cur = null;
  for (const raw of txt.split("\n")) {
    const line = raw.trim(); if (!line) continue;
    if (/^#[a-z0-9_]+\|/.test(line)) { const [id, , , fl] = line.slice(1).split("|"); cur = { id, fl: fl || "", items: [], keys: new Set() }; cats.push(cur); continue; }
    if (line[0] === "#" || !cur) continue;
    for (const part of line.split(";")) {
      const al = part.split("/").map(x => x.trim()).filter(Boolean); if (!al.length) continue;
      const ks = [...new Set(al.map(norm).filter(Boolean))]; if (!ks.length || cur.keys.has(ks[0])) continue;
      cur.items.push({ d: al[0], k0: ks[0] }); for (const k of ks) cur.keys.add(k);
    }
  }
  const qs = new Map();
  for (const c of cats) {
    if (c.items.length < 6) continue;
    const key = it => it.k0.slice(0, 40);
    qs.set(c.id, new Set(c.items.map(key)));
    if (c.fl.includes("L")) {
      const by = {};
      for (const it of c.items) { const ch = it.k0[0]; if (ch >= "a" && ch <= "z") (by[ch] = by[ch] || []).push(key(it)); }
      for (const ch in by) if (by[ch].length >= 6) qs.set(c.id + ":" + ch, new Set(by[ch]));
    }
    if (c.fl.includes("N")) {
      const by = {};
      for (const it of c.items) { if (/[\s\-'0-9.]/.test(it.d)) continue; const n = it.k0.length; if (n >= 3 && n <= 10) (by[n] = by[n] || []).push(key(it)); }
      for (const n in by) if (by[n].length >= 6) qs.set(c.id + ":n" + n, new Set(by[n]));
    }
  }
  return qs;
}

// version 2 (beta): the game's own prompt maker; a prompt's answers are answer keys (main spelling, max 40 letters)
function parse2(bankTxt, propsTxt) {
  delete require.cache[require.resolve(CORE)];
  const db = require(CORE).build(bankTxt, propsTxt), qs = new Map();
  for (const q of db.qs) qs.set(q.id, { all: q.all, keys: null });
  return { db, qs };
}
function bank(ch) {
  const f = FILES[ch]; if (!f) return null;
  let c = cache[ch]; const t = Date.now();
  if (c && t - c.checked < 60e3) return c.qs;
  try {
    const p = PROPS[ch], m = fs.statSync(f).mtimeMs + (p ? fs.statSync(p).mtimeMs + fs.statSync(CORE).mtimeMs : 0);
    if (!c || c.mtime !== m) c = cache[ch] = { mtime: m, checked: t, qs: p ? parse2(fs.readFileSync(f, "utf8"), fs.readFileSync(p, "utf8")) : parse(fs.readFileSync(f, "utf8")) };
    else c.checked = t;
    return c.qs;
  } catch { cache[ch] = { mtime: 0, checked: t, qs: null }; return null; }
}

// is `a` (an answer key the game sent) a right answer to prompt `q`?
function valid(ch, q, a) {
  const b = bank(ch); if (!b) return false;
  if (b.db) { const x = b.qs.get(q); if (!x) return false; if (!x.keys) x.keys = new Set(x.all.map(i => b.db.E[i].k0.slice(0, 40))); return x.keys.has(a); }
  const s = b.get(q); return !!(s && s.has(a));
}

module.exports = { valid, norm, parse };
