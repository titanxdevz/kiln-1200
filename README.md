# Kiln 1200

`agy CLI v1.6.1+` · 4 variants (Dark, OLED, Soft, Light) · MIT

Warm dark and light color schemes for **Antigravity CLI**, with a matching status line script and Ghostty, Windows Terminal, iTerm2, and Base16 exports.

![Kiln 1200 Palette](assets/palette.svg)

```text
/theme import https://github.com/titanxdevz/kiln-1200/blob/main/themes/kiln-1200.json
```

---

## Variants

| File | Name | Mode | Background | Use when |
| --- | --- | --- | --- | --- |
| `themes/kiln-1200.json` | **Kiln 1200** | Dark | `#0B0A09` | Default daily driver |
| `themes/kiln-1200-oled.json` | **Kiln 1200 OLED** | Dark | `#000000` | Pure black OLED displays |
| `themes/kiln-1200-soft.json` | **Kiln 1200 Soft** | Dark | `#141210` | Bright rooms / lower contrast glare |
| `themes/kiln-paper.json` | **Kiln Paper** | Light | `#F4EFE6` | Daylight & `adaptive` pairing |

---

## Install other variants

```text
/theme import https://github.com/titanxdevz/kiln-1200/blob/main/themes/kiln-paper.json
```

Optional intensity variants:

```text
/theme import https://github.com/titanxdevz/kiln-1200/blob/main/themes/kiln-1200-oled.json
/theme import https://github.com/titanxdevz/kiln-1200/blob/main/themes/kiln-1200-soft.json
```

### Manual install (keeps live auto-reload)

Copy the files into `~/.gemini/antigravity-cli/themes/`:

```bash
mkdir -p ~/.gemini/antigravity-cli/themes
cp themes/*.json ~/.gemini/antigravity-cli/themes/
```

Then switch anytime with `/theme Kiln 1200` (or pick it in `/theme` / `/config`).

> **Note:** `paintScreen: true` is enabled so `agy` paints your terminal background, foreground, and cursor using OSC 10/11/12 while active. Restart `agy` once after first install so fenced Markdown code blocks pick up `code.*` tokens.

---

## Adaptive light / dark setup

Add this to `~/.gemini/antigravity-cli/settings.json`:

```json
{
  "colorScheme": "adaptive",
  "darkColorScheme": "Kiln 1200",
  "lightColorScheme": "Kiln Paper"
}
```

---

## Every UI role customized (23/23 `colors` + 13/13 `code`)

| Category | `agy` key | Kiln 1200 | Kiln Paper | What it colors |
| --- | --- | --- | --- | --- |
| Surface | `bg` | `#0B0A09` | `#F4EFE6` | Primary background + OSC 11 |
| Text | `fg` | `#E8E2D6` | `#1C1917` | Body text + agent response copy |
| Accent | `accent` | `#FF6B1A` | `#B8440E` | Active selections, prompt chevron, cursor |
| Border | `border` | `#26221F` | `#D6CEC2` | Panel borders & separators |
| User message | `userFg` | `#7CC4B8` | `#1B6B63` | Your prompts & inline comments |
| Agent / OK | `agentFg` | `#94C973` | `#3D6B2E` | Completed status & approvals |
| Tool / Working | `toolFg` | `#F2A65A` | `#9A5B0E` | Tool names & active working state |
| Task header | `taskFg` | `#D98C6C` | `#8F4A32` | Task headers |
| Warning | `warningFg` | `#E6B84C` | `#8A6208` | Warnings, medium effort, auto mode |
| Error | `errorFg` | `#E85A4F` | `#AD2820` | Errors, failed status, reject actions |
| Link | `linkFg` | `#6BA8C4` | `#1E5F82` | Hyperlinks & open-file links |
| Secondary / Thinking | `mutedFg` | `#9C9386` | `#5C544B` | Thinking text, tool args, descriptions |
| Subtle | `dimFg` | `#6E665B` | `#786F63` | Hints, paths, scroll thumbs, inactive labels |
| Hover | `hoverBg` | `#161311` | `#EAE3D7` | Hovered row background |
| Search match | `searchBg` | `#382A16` | `#F0DEB0` | All search matches |
| Active search | `searchActiveBg` | `#6B3D14` | `#E6BE73` | Focused search match |
| Diff add | `addFg` / `addBg` / `addWordBg` | `#9CD17B` / `#152013` / `#233A1D` | `#2F5E22` / `#E3ECDC` / `#C9DCBC` | Added lines & intra-line highlights |
| Diff remove | `removeFg` / `removeBg` / `removeWordBg` | `#F07267` / `#241413` / `#421F1D` | `#9E2A22` / `#F2DFDC` / `#E6C1BC` | Removed lines & intra-line highlights |
| Line numbers | `lineNumFg` | `#575047` | `#8C8275` | Diff & file viewer gutter |

*Honest note on thinking colors:* `agy` CLI v1.6.1 does not expose a separate `thinkingFg` key in its native theme schema. Thinking blocks and secondary reasoning cues inherit `mutedFg` / `dimFg`, while active tool work uses `toolFg`.

---

## Matching statusLine (optional)

`statusline/kiln-statusline.mjs` is a zero-dependency Node script using exact Kiln 1200 truecolor ANSI codes (`cwd`, git branch, model, `ctx %`).

Add to `~/.gemini/antigravity-cli/settings.json`:

```json
{
  "statusLine": {
    "command": "node /path/to/kiln-1200/statusline/kiln-statusline.mjs"
  }
}
```

---

## Antigravity Desktop App (`v2.42.0+`)

The Desktop App supports custom color palettes, Prism syntax overrides, and **CSS-animated SVG wallpapers** for the Home and Chat views.

`desktop-plugin/` bundles:

- `plugin.json` — validated plugin manifest
- `assets/logo.svg` — plugin card icon
- `assets/wallpaper-kiln-dark.svg` — warm dark canvas with subtle rising edge embers (`prefers-reduced-motion` aware)
- `assets/wallpaper-kiln-light.svg` — warm paper canvas with slow drifting motes (`prefers-reduced-motion` aware)

```bash
agy plugin install ./desktop-plugin
```

See [desktop-plugin/README.md](desktop-plugin/README.md) for applying the preset with `/theme` in Antigravity App.

---

## Cross-terminal exports

Generated from `themes/` via `node scripts/build-ports.mjs`:

- **Ghostty:** `ports/ghostty/kiln-1200`, `ports/ghostty/kiln-paper`
- **Windows Terminal:** `ports/windows-terminal/kiln-1200.json`, `ports/windows-terminal/kiln-paper.json`
- **iTerm2:** `ports/iterm2/Kiln-1200.itermcolors`, `ports/iterm2/Kiln-Paper.itermcolors`
- **Base16 YAML:** `ports/base16/kiln-1200.yaml`, `ports/base16/kiln-paper.yaml`

---

## Verify contrast & rebuild

```bash
node scripts/check-contrast.mjs
node scripts/build-ports.mjs
```

---

## License

MIT
