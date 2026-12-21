# Kiln 1200 — Antigravity App Plugin (`v2.42.0+`)

This folder bundles the plugin manifest (`plugin.json`), icon (`assets/logo.svg`), and two CSS-animated SVG wallpapers that respect `prefers-reduced-motion` and keep the center chat column clear:

- `assets/wallpaper-kiln-dark.svg` — warm dark canvas (`#0B0A09`) with subtle rising edge embers
- `assets/wallpaper-kiln-light.svg` — warm paper canvas (`#F4EFE6`) with slow drifting motes

## Install

```bash
agy plugin install ./desktop-plugin
```

Or copy this folder to `~/.gemini/config/plugins/kiln-1200/`.

Then in Antigravity App chat, run either suggested prompt from the plugin card (or `/theme`) to generate the App theme JSONC preset bound to the bundled wallpapers and Kiln palettes.
