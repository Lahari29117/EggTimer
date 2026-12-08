# Egg Timer

A compact pixel-art egg timer built with React and Vite. It is intentionally sized like a small desktop utility so it can stay visible next to other work.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite. The production build can be checked with:

```bash
npm run build
```

## Included behavior

- Home screen with animated pixel eggs and one clear **BOIL EGG** action.
- Configurable doneness presets in `src/data/eggTypes.js`:
  - Soft — 6 minutes
  - Medium — 8 minutes
  - Hard — 10 minutes
  - Extra Hard — 12 minutes
- Hoverable/selectable pixel egg cards.
- Timestamp-based countdown using `endAt - Date.now()` for accuracy when the tab loses focus.
- Pause/resume, reset, and back controls.
- Pixel pot, bubbles, steam, progress blocks, animated completion egg, and Web Audio alarm.
- No backend or remote image assets required.

## Optional desktop packaging

### Tauri

1. Install Rust and the Tauri prerequisites for your OS.
2. In the project root, initialize Tauri using the Vite dev server as the frontend.
3. Configure the Tauri window in `src-tauri/tauri.conf.json` with `width: 450`, `height: 600`, `minWidth: 400`, and `minHeight: 500`.
4. Enable resizable behavior if desired, then run the Tauri dev command.

Tauri keeps the app lightweight and lets the compact window remain beside VS Code or a browser.

### Electron

1. Add Electron and a small launcher such as `electron-vite` or `electron-builder`.
2. In the main process, create a `BrowserWindow` with approximately `width: 450` and `height: 600`, plus minimum dimensions around `400 × 500`.
3. Load the Vite dev URL during development and the built `dist/index.html` in production.
4. Keep `resizable: true` (or false for a fixed widget) and optionally use `alwaysOnTop: true` if the timer should stay above other windows.

The app has no server dependency, so both packaging routes only need to bundle the static Vite build.
