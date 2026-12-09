// Dueckillion: the server's copy of the question bank, so it only counts answers that really are on the list.
// The game checks answers in the browser (instantly, with autocorrect) and sends the matched answer here; this
// file decides whether that answer is valid for that prompt before the crowd counts are touched.
// It reads data/dueckillion.txt (main) and beta/data/dueckillion.txt (beta) from the repository checkout,
// and reloads one when it changes, so new questions don't need a server restart.
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const FILES = { main: path.join(__dirname, "..", "data", "dueckillion.txt"), beta: path.join(__dirname, "..", "beta", "data", "dueckillion.txt") };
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

function bank(ch) {
  const f = FILES[ch]; if (!f) return null;
  let c = cache[ch]; const t = Date.now();
  if (c && t - c.checked < 60e3) return c.qs;
  try {
    const m = fs.statSync(f).mtimeMs;
    if (!c || c.mtime !== m) c = cache[ch] = { mtime: m, checked: t, qs: parse(fs.readFileSync(f, "utf8")) };
    else c.checked = t;
    return c.qs;
  } catch { cache[ch] = { mtime: 0, checked: t, qs: null }; return null; }
}

// is `a` (an answer key the game sent) a right answer to prompt `q`?
function valid(ch, q, a) { const b = bank(ch); const s = b && b.get(q); return !!(s && s.has(a)); }

module.exports = { valid, norm, parse };
