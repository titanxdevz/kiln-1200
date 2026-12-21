#!/usr/bin/env node
// Matching truecolor statusLine script for Kiln 1200.
// Add to ~/.gemini/antigravity-cli/settings.json:
// "statusLine": { "command": "node /path/to/kiln-1200/statusline/kiln-statusline.mjs" }

import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const fg = (hex) => {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return `\x1b[38;2;${r};${g};${b}m`;
};
const reset = "\x1b[0m";

// Kiln 1200 palette
const cAccent = fg("#FF6B1A");
const cUser = fg("#7CC4B8");
const cAgent = fg("#94C973");
const cWarn = fg("#E6B84C");
const cErr = fg("#E85A4F");
const cMuted = fg("#9C9386");
const cDim = fg("#6E665B");

let payload = {};
try {
  const raw = fs.readFileSync(0, "utf8").trim();
  if (raw) payload = JSON.parse(raw);
} catch {
  payload = {};
}

const model = payload.model?.display_name || payload.model?.id || payload.model || "";
const used = payload.context_window?.used_percentage;
const cwd = payload.cwd || process.cwd();
const dir = path.basename(cwd) || cwd;

let branch = "";
try {
  branch = execSync("git symbolic-ref --short HEAD 2>/dev/null || git rev-parse --short HEAD 2>/dev/null", {
    cwd,
    encoding: "utf8",
    timeout: 500
  }).trim();
} catch {
  branch = "";
}

const parts = [];
parts.push(`${cAccent}▌${reset} ${cUser}${dir}${reset}`);
if (branch) parts.push(`${cMuted}${branch}${reset}`);
if (model) parts.push(`${cMuted}${model}${reset}`);
if (typeof used === "number" && Number.isFinite(used)) {
  const pct = Math.round(used);
  const tone = pct >= 85 ? cErr : pct >= 65 ? cWarn : cAgent;
  parts.push(`${tone}ctx ${pct}%${reset}`);
}

process.stdout.write(parts.join(` ${cDim}·${reset} `) + "\n");
