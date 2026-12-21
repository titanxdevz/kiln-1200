#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const kiln = JSON.parse(fs.readFileSync(path.join(root, "themes/kiln-1200.json"), "utf8"));
const paper = JSON.parse(fs.readFileSync(path.join(root, "themes/kiln-paper.json"), "utf8"));

function write(rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  console.log(`wrote ${rel}`);
}

function ansiPalette(t) {
  return [
    t.colors.border,     // 0 black
    t.colors.errorFg,    // 1 red
    t.colors.agentFg,    // 2 green
    t.colors.warningFg,  // 3 yellow
    t.colors.linkFg,     // 4 blue
    t.colors.taskFg,     // 5 magenta slot (terracotta)
    t.colors.userFg,     // 6 cyan
    t.colors.mutedFg,    // 7 white
    t.colors.dimFg,      // 8 bright black
    t.colors.removeFg,   // 9 bright red
    t.colors.addFg,      // 10 bright green
    t.colors.toolFg,     // 11 bright yellow
    t.code.type,         // 12 bright blue
    t.colors.accent,     // 13 bright magenta slot (kiln orange)
    t.code.builtin,      // 14 bright cyan
    t.colors.fg          // 15 bright white
  ];
}

// 1. Ghostty
function toGhostty(t) {
  const p = ansiPalette(t);
  return [
    `# ${t.name} — generated from themes/`,
    `background = ${t.colors.bg}`,
    `foreground = ${t.colors.fg}`,
    `cursor-color = ${t.cursor}`,
    `cursor-text = ${t.colors.bg}`,
    `selection-background = ${t.colors.searchActiveBg}`,
    `selection-foreground = ${t.colors.fg}`,
    ...p.map((hex, i) => `palette = ${i}=${hex}`),
    ""
  ].join("\n");
}
write("ports/ghostty/kiln-1200", toGhostty(kiln));
write("ports/ghostty/kiln-paper", toGhostty(paper));

// 2. Windows Terminal JSON
function toWinTerm(t) {
  const p = ansiPalette(t);
  return JSON.stringify(
    {
      name: t.name,
      background: t.colors.bg,
      foreground: t.colors.fg,
      cursorColor: t.cursor,
      selectionBackground: t.colors.searchActiveBg,
      black: p[0],
      red: p[1],
      green: p[2],
      yellow: p[3],
      blue: p[4],
      purple: p[5],
      cyan: p[6],
      white: p[7],
      brightBlack: p[8],
      brightRed: p[9],
      brightGreen: p[10],
      brightYellow: p[11],
      brightBlue: p[12],
      brightPurple: p[13],
      brightCyan: p[14],
      brightWhite: p[15]
    },
    null,
    2
  ) + "\n";
}
write("ports/windows-terminal/kiln-1200.json", toWinTerm(kiln));
write("ports/windows-terminal/kiln-paper.json", toWinTerm(paper));

// 3. iTerm2 .itermcolors
function hexToRgbFloat(hex) {
  const c = hex.replace("#", "");
  return {
    r: (parseInt(c.slice(0, 2), 16) / 255).toFixed(6),
    g: (parseInt(c.slice(2, 4), 16) / 255).toFixed(6),
    b: (parseInt(c.slice(4, 6), 16) / 255).toFixed(6)
  };
}
function plistColor(name, hex) {
  const { r, g, b } = hexToRgbFloat(hex);
  return `\t<key>${name}</key>
\t<dict>
\t\t<key>Alpha Component</key><real>1</real>
\t\t<key>Blue Component</key><real>${b}</real>
\t\t<key>Color Space</key><string>sRGB</string>
\t\t<key>Green Component</key><real>${g}</real>
\t\t<key>Red Component</key><real>${r}</real>
\t</dict>`;
}
function toIterm(t) {
  const p = ansiPalette(t);
  const entries = [
    ...p.map((hex, i) => plistColor(`Ansi ${i} Color`, hex)),
    plistColor("Background Color", t.colors.bg),
    plistColor("Foreground Color", t.colors.fg),
    plistColor("Bold Color", t.colors.fg),
    plistColor("Cursor Color", t.cursor),
    plistColor("Cursor Text Color", t.colors.bg),
    plistColor("Selection Color", t.colors.searchActiveBg),
    plistColor("Selected Text Color", t.colors.fg),
    plistColor("Link Color", t.colors.linkFg)
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
${entries.join("\n")}
</dict>
</plist>
`;
}
write("ports/iterm2/Kiln-1200.itermcolors", toIterm(kiln));
write("ports/iterm2/Kiln-Paper.itermcolors", toIterm(paper));

// 4. Base16 YAML
function toBase16(t, slug) {
  const strip = (h) => h.replace("#", "").toUpperCase();
  return [
    `system: "base16"`,
    `name: "${t.name}"`,
    `author: "titanxdevz"`,
    `variant: "${t.light ? "light" : "dark"}"`,
    `slug: "${slug}"`,
    `palette:`,
    `  base00: "${strip(t.colors.bg)}"`,
    `  base01: "${strip(t.colors.hoverBg)}"`,
    `  base02: "${strip(t.colors.border)}"`,
    `  base03: "${strip(t.colors.dimFg)}"`,
    `  base04: "${strip(t.colors.mutedFg)}"`,
    `  base05: "${strip(t.colors.fg)}"`,
    `  base06: "${strip(t.code.func)}"`,
    `  base07: "${strip(t.colors.fg)}"`,
    `  base08: "${strip(t.colors.errorFg)}"`,
    `  base09: "${strip(t.colors.accent)}"`,
    `  base0A: "${strip(t.colors.warningFg)}"`,
    `  base0B: "${strip(t.colors.agentFg)}"`,
    `  base0C: "${strip(t.colors.userFg)}"`,
    `  base0D: "${strip(t.colors.linkFg)}"`,
    `  base0E: "${strip(t.colors.taskFg)}"`,
    `  base0F: "${strip(t.colors.toolFg)}"`,
    ""
  ].join("\n");
}
write("ports/base16/kiln-1200.yaml", toBase16(kiln, "kiln-1200"));
write("ports/base16/kiln-paper.yaml", toBase16(paper, "kiln-paper"));

// 5. Crisp typographic SVG palette swatch card (zero AI slop)
function swatchRow(title, items, y, fg, muted) {
  const cellW = 104;
  const gap = 10;
  const startX = 40;
  const rects = items
    .map(([label, hex], i) => {
      const x = startX + i * (cellW + gap);
      return `
      <rect x="${x}" y="${y + 18}" width="${cellW}" height="44" rx="4" fill="${hex}" stroke="#26221F" stroke-width="1"/>
      <text x="${x}" y="${y + 78}" fill="${fg}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="600">${label}</text>
      <text x="${x}" y="${y + 93}" fill="${muted}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10">${hex}</text>`;
    })
    .join("");
  return `<text x="${startX}" y="${y + 8}" fill="${muted}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" letter-spacing="1.4">${title}</text>${rects}`;
}

const uiRow1 = [
  ["bg", kiln.colors.bg],
  ["hoverBg", kiln.colors.hoverBg],
  ["border", kiln.colors.border],
  ["dimFg", kiln.colors.dimFg],
  ["mutedFg", kiln.colors.mutedFg],
  ["fg", kiln.colors.fg],
  ["accent", kiln.colors.accent]
];
const uiRow2 = [
  ["userFg", kiln.colors.userFg],
  ["agentFg", kiln.colors.agentFg],
  ["toolFg", kiln.colors.toolFg],
  ["taskFg", kiln.colors.taskFg],
  ["warningFg", kiln.colors.warningFg],
  ["errorFg", kiln.colors.errorFg],
  ["linkFg", kiln.colors.linkFg]
];
const codeRow = [
  ["keyword", kiln.code.keyword],
  ["string", kiln.code.string],
  ["func", kiln.code.func],
  ["type", kiln.code.type],
  ["number", kiln.code.number],
  ["atom", kiln.code.atom],
  ["comment", kiln.code.comment]
];

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="870" height="470" viewBox="0 0 870 470" fill="none">
  <rect width="870" height="470" rx="8" fill="${kiln.colors.bg}" stroke="${kiln.colors.border}" stroke-width="1"/>
  <rect x="40" y="34" width="6" height="28" rx="1" fill="${kiln.colors.accent}"/>
  <text x="58" y="52" fill="${kiln.colors.fg}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="22" font-weight="700">KILN 1200</text>
  <text x="58" y="70" fill="${kiln.colors.mutedFg}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11">Warm carbon soot, unbleached bone, molten glaze orange. Zero neon purple.</text>
  <text x="830" y="52" text-anchor="end" fill="${kiln.colors.dimFg}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11">AGY CLI v1.6.1+</text>
  <line x1="40" y1="90" x2="830" y2="90" stroke="${kiln.colors.border}" stroke-width="1"/>
  ${swatchRow("SURFACES &amp; CORE", uiRow1, 114, kiln.colors.fg, kiln.colors.mutedFg)}
  ${swatchRow("MESSAGES, TOOLS &amp; STATUS", uiRow2, 232, kiln.colors.fg, kiln.colors.mutedFg)}
  ${swatchRow("SYNTAX TOKENS", codeRow, 350, kiln.colors.fg, kiln.colors.mutedFg)}
</svg>
`;
write("assets/palette.svg", svg);
