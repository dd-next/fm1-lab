# FM-1 Lab

**From silicon to sound.** An independent English-language field guide to the M-VAVE / Cuvave FM-1, for programmers discovering embedded audio.

**[Play a 30-minute session](https://dd-next.github.io/fm1-lab/session.html)** · **[Open the interactive guide](https://dd-next.github.io/fm1-lab/)** · **[Explore the firmware atlas](https://dd-next.github.io/fm1-lab/firmware.html)**

Start with the firmware already on the keyboard. Pick one of three original eight-note phrases, follow the lit keys, then switch to **Beat only**. Five short exercises cover pitch, playing in time, envelopes, arpeggios and recording. The page adapts its panel instructions to stock V16, earlier stock, custom or unknown firmware. It saves your step, tempo and notes in the current browser.

Follow a note through the illustrated hardware, explore six-operator routing, try the Web Audio lab, read the application code and trace the firmware build.

The atlas covers **76 projects**, including [43 browser demos and simulators](https://dd-next.github.io/fm1-lab/firmware.html?demo=1#catalog). Compare up to three projects and share your filters. The timeline contains 172 dated updates, including [35 after 8 December](https://dd-next.github.io/fm1-lab/firmware.html?since=latest#updates). The switching guide and 13 related tools link to original sources. Firmware packages stay with their authors.

The signal atlas follows four actions—playing a key, receiving USB MIDI, turning an encoder and loading a saved project—with step/play controls, moving connections and source-linked component notes. The operator explorer shows four verified algorithms from the public web engine. Its waveform sketches explain roles; the separate audio lab is the playable two-operator model.

## Run locally

No dependencies, bundler, account or API key are required. Use an HTTP server so browser ES modules can load:

```sh
npm run dev
# http://localhost:3000
```

Or run `python3 -m http.server 3000` in this folder. Validate JavaScript, local assets, anchor targets and catalogue data with `npm run check` (Node.js 20+).

## How it is organized

| File | Responsibility |
| --- | --- |
| `index.html` | Learning progression, synthesis primer, developer path and references |
| `session.html`, `assets/session.js`, `assets/session.css` | Guided practice, 27-key Web Audio player and local notes |
| `assets/app.js` | Navigation, note trace, rendering-budget example, search and local progress |
| `assets/hardware.js` | Evidence-backed component explorer |
| `assets/signal-atlas.js` | Illustrated components, four causal scenarios and step/play transport |
| `assets/operator-explorer.js` | Six-operator graphs, evaluation order and qualitative waveform sketches |
| `assets/build-map.js` | Shared application, native SDK and public WebAssembly build paths |
| `assets/readability.css` | Larger reading and control typography throughout the guide |
| `assets/code-explorer.js` | Annotated reading routes with pinned upstream source links |
| `assets/firmwares.js` | Seven study paths using the shared atlas records |
| `assets/directory-data.js` | Shared same-origin catalogue loader and URL validation |
| `firmware.html` | Firmware atlas, update timeline, switching guide and tools |
| `assets/firmware-directory.js` | Search, filters, details, comparison and local checklist |
| `assets/data/firmware-directory.json` | Dated project records, primary evidence, updates, tools and guide |
| `scripts/check-catalogue.mjs` | Identity, evidence, dates, links and catalogue behavior checks |
| `assets/sound-lab.js` | Original two-operator browser teaching instrument |
| `docs/research.html` | Research provenance and verification limits |
| `docs/sources/` | Detailed research notes |

## Evidence and scope

Firmware catalogue checked **15 December 2026**, with updates after **18 November 2026**. See the [December research notes](docs/sources/catalogue-december.md) for selection, version discrepancies and limits. The original hardware/code study dates to 18 November. The official FM1 Open V14 code walkthrough is pinned to `4c7496daac04a95ff10d1afdcc8f9ead2dbabc41`. Community firmware entries link to their inspected revisions and release notes.

- Stock V16 and FM1 Open V14 have independent version histories.
- FM1 Open's application is public; its native engine is a binary SDK. Its public browser DSP is not proof of identical native implementation.
- The functional hardware map is not a PCB schematic. Unverified physical details remain explicit.
- The original browser sound lab is educational, not an FM-1 emulator or a recording of the instrument.
- No physical FM-1 was available for verification. This website does not flash or connect to a device.
- Firmware compatibility changes. Read the destination release's instructions and confirm the exact hardware before installing.

Practice notes, progress and checklists use browser-local storage. Audio starts only after interaction and stops when the page is hidden. The site has no analytics, backend or external runtime API calls. The atlas loads its dated JSON from this same site; it does not silently fetch new releases or firmware packages. Fonts are loaded from Google Fonts with system fallbacks.

## Publishing

GitHub Pages serves `main` from the repository root. `.nojekyll` disables Jekyll processing. All site paths are relative, so project Pages URLs work without a build step. Update Settings → Pages → Deploy from a branch → `main` / `(root)` when setting up a fork.

## Attribution and licenses

Original website code and prose: **MIT**, see [LICENSE](LICENSE). This does not relicense any linked firmware, third-party source or product imagery.

The product photo is M-VAVE / Cuvave's official FM-1 image, sourced from [cuvave.com/images/products/fm-1.webp](https://www.cuvave.com/images/products/fm-1.webp), used for identification and education. It is excluded from this repository's MIT grant; rights remain with its owner.

The code explorer uses original educational pseudocode and links to upstream code. It does not redistribute the proprietary SDK or firmware packages. Firmware licenses and asset exceptions are documented individually in the catalogue.

Not affiliated with or endorsed by M-VAVE / Cuvave. Corrections are welcome through GitHub issues or a pull request with a primary source.
