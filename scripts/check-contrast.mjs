#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const themesDir = path.resolve(import.meta.dirname, "../themes");
const files = fs.readdirSync(themesDir).filter((f) => f.endsWith(".json")).sort();

function luminance(hex) {
  const clean = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((v) =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  );
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrast(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

function grade(r) {
  if (r >= 7.0) return "AAA";
  if (r >= 4.5) return "AA ";
  if (r >= 3.0) return "UI ";
  return "LOW";
}

// Structural keys intentionally kept subtle so text carries hierarchy.
const SUBTLE_KEYS = new Set(["border", "lineNumFg", "dimFg"]);
let failures = 0;

for (const file of files) {
  const theme = JSON.parse(fs.readFileSync(path.join(themesDir, file), "utf8"));
  const bg = theme.colors.bg;
  console.log(`\n=== ${theme.name} (${file}) bg=${bg} light=${theme.light} ===`);

  const pairs = [];
  for (const [k, v] of Object.entries(theme.colors)) {
    if (k === "bg" || k.endsWith("Bg")) continue;
    pairs.push([`colors.${k}`, v, bg, SUBTLE_KEYS.has(k) ? 1.15 : 4.5]);
  }
  pairs.push(["diff.add", theme.colors.addFg, theme.colors.addBg, 4.5]);
  pairs.push(["diff.addWord", theme.colors.addFg, theme.colors.addWordBg, 4.5]);
  pairs.push(["diff.remove", theme.colors.removeFg, theme.colors.removeBg, 4.5]);
  pairs.push(["diff.removeWord", theme.colors.removeFg, theme.colors.removeWordBg, 4.5]);

  for (const [k, v] of Object.entries(theme.code)) {
    pairs.push([`code.${k}`, v, bg, 4.2]);
  }

  for (const [label, fg, surface, min] of pairs) {
    const r = contrast(fg, surface);
    const ok = r >= min;
    if (!ok) failures++;
    const mark = ok ? " " : "!";
    console.log(`${mark} ${grade(r)} ${r.toFixed(2).padStart(5)}:1  ${label.padEnd(18)} ${fg} on ${surface}`);
  }
}

console.log(`\nDone. ${files.length} themes checked, ${failures} threshold failure(s).`);
if (failures > 0) process.exit(1);
