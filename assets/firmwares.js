/** Current comparison: 2026-12-08. Extended catalogue: assets/data/firmware-directory.json. */
export const firmwareCatalog = [
  {
    "id": "stock",
    "name": "Stock firmware",
    "version": "V16",
    "family": "Official application / release",
    "goals": [
      "fm",
      "perform"
    ],
    "instrument": "8 FM parts · 20 shared voices",
    "openness": "Manufacturer distribution terms; stock source license not established",
    "headline": "The manufacturer’s eight-part FM instrument with a shared 20-voice pool and a 64-step sequencer.",
    "description": "Learning the factory instrument and using it as a multitimbral FM module. Native stock source is not established. FM1 Open is a separate application, not this firmware’s source tree.",
    "architecture": "A part is a timbre and its controls. A voice is one sounding note. Eight parts do not mean eight independent pools of 20 voices: the announced budget is shared.",
    "study": "Start here to learn the panel and save a reference recording. Compare the same notes and patches after a firmware change, and distinguish a different engine from a different preset.",
    "status": "V16. Published 2026-10-21. Eight independent timbral parts share 20 voices; sequences expand to 64 steps. Global FX configurations move outside individual voices; FX MIDI controls use CC70–93. Standard DX7 bank export omits patterns, arrangement, extended envelopes and global settings.",
    "compatibility": "Use the FM-1 package. Stock V16 and Open V14 have separate histories; their version numbers cannot establish migration compatibility. Use the manufacturer’s FM-1 download and matching M-UPGRADE instructions. The route back from custom firmware depends on the current loader and flash layout.",
    "license": "Manufacturer distribution terms; stock source license not established. Follow the upstream license and third-party notices for redistribution.",
    "links": [
      [
        "Full directory entry",
        "./firmware.html?firmware=stock"
      ],
      [
        "Official release notes",
        "https://yms-file-store.oss-cn-hongkong.aliyuncs.com/software/releaseNote/firmware/FM-1.txt"
      ],
      [
        "Manufacturer support",
        "https://forum.m-vave.com"
      ],
      [
        "Current release",
        "https://yms-file-store.oss-cn-hongkong.aliyuncs.com/software/releaseNote/firmware/FM-1.txt"
      ]
    ]
  },
  {
    "id": "open",
    "name": "FM1 Open",
    "version": "V14",
    "family": "Official application / release",
    "goals": [
      "code",
      "fm",
      "perform"
    ],
    "instrument": "8 tracks · 6 engine types · 8 sample slots",
    "openness": "GPLv3 application with SDK linking exception; separate SDK and third-party terms",
    "headline": "The manufacturer’s open eight-track application, paired with a native binary SDK and a browser workbench.",
    "description": "Tracing input, sequencing, rendering and the native/web build boundary. The native engine is a binary SDK. Public browser DSP does not prove an identical native implementation.",
    "architecture": "The hardware build links the native libfm1_engine.a SDK. Public browser synthesis code is valuable to study, but is not proof that the native library uses the same implementation. Eight tracks are not a guaranteed native polyphony figure.",
    "study": "Read app/board/device.c for hardware integration, app/instrument.h for the application contract and web/engine/ plus web/synth/ for the portable sound code. Trace an input event and an audio callback as separate paths.",
    "status": "V14. Published 2026-10-19. Independent 128-voice DX7 library and NORMAL / PLAY / OFF track roles. Configurable MIDI routing, tap tempo and tempo-synchronized delay. DRUM 808 and SAMPLER step recording advances after all played keys are released.",
    "compatibility": "The author checks selected firmware combinations, not every migration pair. Project exports exclude sample audio; an eight-track design does not guarantee a native polyphony count. Use the matching official workbench and Source + SDK kit. Export projects, DX7 groups A–D, PLAY timbres and sample audio separately.",
    "license": "GPLv3 application with SDK linking exception; separate SDK and third-party terms. Follow the upstream license and third-party notices for redistribution.",
    "links": [
      [
        "Full directory entry",
        "./firmware.html?firmware=open"
      ],
      [
        "Source",
        "https://github.com/m-vave/fm1_open"
      ],
      [
        "Build & backup guide",
        "https://github.com/m-vave/fm1_open/blob/4c7496daac04a95ff10d1afdcc8f9ead2dbabc41/README.md"
      ],
      [
        "Current release",
        "https://github.com/m-vave/fm1_open/releases/tag/V14"
      ]
    ]
  },
  {
    "id": "felucca",
    "name": "Felucca",
    "version": "v1.8.4",
    "family": "Felucca family",
    "goals": [
      "code",
      "fm",
      "perform"
    ],
    "instrument": "4 flexible parts · 8 shared voices",
    "openness": "GPL-3.0-only",
    "headline": "A multi-engine FM-1 synthesizer and sequencer that supplies the foundation for many community forks.",
    "description": "Learning the common architecture behind the Felucca family. No longer actively maintained; the author has moved development to Fune, a separate project.",
    "architecture": "The application coordinates voices and sequencing. Six engines live in the MIT-licensed Felucca-Engines submodule; the FM-1 hardware layer lives in the MPL-2.0 felucca-bsp submodule. Other DSP ports retain their own licenses.",
    "study": "Start at firmware/src/core.h for tracks and voice limits, then firmware/src/felucca.c for integration. Follow the engine interface into a small oscillator engine before tackling FM6 or physical modeling. Clone with both submodules.",
    "status": "v1.8.4. Published 2026-11-27. Initializes newer LCD panels correctly. Fixes a LOFI tone-filter overflow when changing waveform.",
    "compatibility": "UC25HQ80 (0xB36014) is recognized in 1.8.2 and later; older Felucca builds on that chip need the recovery path in the 1.8.2 notes. Use the Felucca installer and its documented backup and official-firmware return flows.",
    "license": "GPL-3.0-only. Follow the upstream license and third-party notices for redistribution.",
    "links": [
      [
        "Full directory entry",
        "./firmware.html?firmware=felucca"
      ],
      [
        "Source code",
        "https://github.com/hugelton/Felucca"
      ],
      [
        "Manual",
        "https://github.com/hugelton/Felucca/wiki/Home"
      ],
      [
        "Current release",
        "https://github.com/hugelton/Felucca/releases/tag/v1.8.4"
      ]
    ]
  },
  {
    "id": "sloop",
    "name": "SLOOP",
    "version": "v2.8.5",
    "family": "SLOOP family",
    "goals": [
      "perform"
    ],
    "instrument": "3 synth tracks + drum machine",
    "openness": "GPL-3.0-only code; separate asset licenses",
    "headline": "A live four-track groovebox with three multi-engine synth parts and a dedicated drum machine.",
    "description": "Building and performing layered songs on the device. The author still calls it beta; three synth tracks share their voice budget and Bluetooth stays off.",
    "architecture": "Its musical structure is deliberately different from current Felucca: dedicated synth and drum roles, live layers and song sections. A shared code ancestor does not make their present behavior or saved data equivalent.",
    "study": "Compare the event sequencer with the audio renderer: a step schedules a note or parameter change; the engine then renders that event into many audio samples. Use SLOOP’s manual to connect shortcuts to those events.",
    "status": "v2.8.5 · author marks experimental / beta. Published 2026-11-04. Recognizes newer UC25HQ80 flash so saving and firmware updates work.",
    "compatibility": "README 2.8.5 explicitly adds UC25HQ80 flash support for saving and updating. Check the remaining board requirements in the project guide. Read this project’s installation and backup instructions for your starting firmware.",
    "license": "GPL-3.0-only code; separate asset licenses. Follow the upstream license and third-party notices for redistribution.",
    "links": [
      [
        "Full directory entry",
        "./firmware.html?firmware=sloop"
      ],
      [
        "Source",
        "https://github.com/isod89/sloop-fm1"
      ],
      [
        "Manual",
        "https://github.com/isod89/sloop-fm1/blob/main/SLOOP.md"
      ],
      [
        "Current release",
        "https://github.com/isod89/sloop-fm1/releases/tag/v2.8.5"
      ]
    ]
  },
  {
    "id": "clipper",
    "name": "Clipper",
    "version": "v1.3.1",
    "family": "Independent instrument",
    "goals": [
      "fm"
    ],
    "instrument": "1 instrument / 2 in MULTI · 23 engines",
    "openness": "GPL-3.0 code; separate engine and asset notices",
    "headline": "A multiengine performance synth that trades the groovebox focus for deep sound design and modulation.",
    "description": "Playing and editing a broad library of synthesis engines from one panel. Polyphony depends on engine and build; 12/16-voice options are not the default eight-voice configuration.",
    "architecture": "It keeps useful platform, sequencing, MIDI and audio infrastructure while changing the instrument model. Layer, split, modulation sources and patch morphing matter more here than arranging a multi-track groove.",
    "study": "Compare ordinary parameter values with a modulation matrix: each route maps a time-varying source to a destination with an amount. Then inspect how voice count, unison and effects compete for CPU time.",
    "status": "v1.3.1. Published 2026-11-04. Adds UC25HQ80 flash recognition for storage, firmware updates and USB rescue. Keeps the existing project format.",
    "compatibility": "1.3.1 recognizes UC25HQ80 in storage, update and rescue paths. If an older loader is already installed on that chip, follow this release’s specific restoration route. Read the 1.3.1 chip-specific migration notes first. On UC25HQ80, an older Clipper updater may not be able to install the fixed build.",
    "license": "GPL-3.0 code; separate engine and asset notices. Follow the upstream license and third-party notices for redistribution.",
    "links": [
      [
        "Full directory entry",
        "./firmware.html?firmware=clipper"
      ],
      [
        "Source",
        "https://github.com/isod89/clipper-fm1"
      ],
      [
        "Current release",
        "https://github.com/isod89/clipper-fm1/releases/tag/v1.3.1"
      ]
    ]
  },
  {
    "id": "melodee",
    "name": "Melodee",
    "version": "v2.0.0-beta.1",
    "family": "Felucca family",
    "goals": [
      "fm",
      "perform"
    ],
    "instrument": "Prophet, FM6, CZ-1 and SID synth modules · 808 and 16-pad SAMPLER modules",
    "openness": "GPL-3.0-only",
    "headline": "A vintage-inspired groovebox whose 2.0 beta loads synth engines as separately installed modules.",
    "description": "Exploring several classic synthesis families in a song-oriented instrument. 2.0 is a beta with a new storage layout; its firmware cannot directly read 1.x records, and hardware validation remains limited.",
    "architecture": "Prophet, FM6, CZ-1 and SID synth modules. 808 and 16-pad SAMPLER modules. Sequencing, MIDI learning and project conversion.",
    "study": "Follow an engine module separately from the sequencing and storage layers. Compare the 1.x export with its 2.0 conversion to see why a changed data layout needs a migration step.",
    "status": "v2.0.0-beta.1 · pre-release. Published 2026-11-24. Moves engines into modules installed beside the firmware. Splits drum kits into engines and adds the SAMPLER module. Converts 1.x FM-1 data through the web installer; tested on one development FM-1. Stable alternative: v1.6.1.",
    "compatibility": "Check this exact build against your board and flash revision. For 2.0, use the installer's prerelease channel and its 1.x backup/conversion flow. Retain the original backup for a return to 1.6.1.",
    "license": "GPL-3.0-only. Follow the upstream license and third-party notices for redistribution.",
    "links": [
      [
        "Full directory entry",
        "./firmware.html?firmware=melodee"
      ],
      [
        "Source code",
        "https://github.com/keremimo/melodee"
      ],
      [
        "Manual",
        "https://keremimo.github.io/melodee/webapp/manual/"
      ],
      [
        "Current release",
        "https://github.com/keremimo/melodee/releases/tag/v2.0.0-beta.1"
      ]
    ]
  },
  {
    "id": "dinghy",
    "name": "Dinghy",
    "version": "v0.6.1",
    "family": "SLOOP family",
    "goals": [
      "code"
    ],
    "instrument": "Small sine-wave app with working hardware platform · Reusable MIDI clock, backup and screen-mirror helpers",
    "openness": "GPL-3.0-only; third-party notices apply",
    "headline": "A minimal playable sine-wave firmware that provides an FM-1 platform for building your own instrument.",
    "description": "Learning the code path and starting a new FM-1 instrument. A development starting point with a sine-wave sound, rather than a finished multiengine workstation.",
    "architecture": "Small sine-wave app with working hardware platform. Reusable MIDI clock, backup and screen-mirror helpers. Build guides and examples for custom firmware.",
    "study": "Begin with the sine-wave app, then trace a key event into audio rendering. Use the author’s MAKE-IT-YOURS guide to replace one piece at a time.",
    "status": "v0.6.1. Published 2026-11-26. Uses the measured M-VAVE ST7789V initialization sequence for reported newer-panel display problems.",
    "compatibility": "The README documents Puya and UC25HQ80 support from 0.5; 0.6.1 fixes reported newer-panel display initialization. Choose the FM-1 .fwsc package and follow this project’s installation instructions.",
    "license": "GPL-3.0-only; third-party notices apply. Follow the upstream license and third-party notices for redistribution.",
    "links": [
      [
        "Full directory entry",
        "./firmware.html?firmware=dinghy"
      ],
      [
        "Source and instructions",
        "https://github.com/zvenson/dinghy"
      ],
      [
        "Manual",
        "https://github.com/zvenson/dinghy/blob/14cda7a85d867d9fce7fdc1359b811866cad360e/docs/MAKE-IT-YOURS.md"
      ],
      [
        "Current release",
        "https://github.com/zvenson/dinghy/releases/tag/v0.6.1"
      ]
    ]
  }
];

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

export function mountFirmwares(container) {
  let goal = 'all';
  let selected = 'open';
  const filters = [['all', 'All firmware'], ['code', 'Learn the code'], ['fm', 'Explore sound'], ['perform', 'Write & perform']];

  function render(focusKey) {
    const visible = firmwareCatalog.filter(entry => goal === 'all' || entry.goals.includes(goal));
    if (!visible.some(entry => entry.id === selected)) selected = visible[0].id;
    const current = firmwareCatalog.find(entry => entry.id === selected);
    container.innerHTML = `
      <div class="firmware-filters" role="group" aria-label="Filter firmware by learning goal">
        ${filters.map(([id, label]) => `<button type="button" data-goal="${id}" aria-pressed="${id === goal}" class="${id === goal ? 'active' : ''}">${label}</button>`).join('')}
      </div>
      <p class="firmware-results" aria-live="polite">${visible.length} ${visible.length === 1 ? 'project' : 'projects'} · Select a name to inspect its design.</p>
      <div class="comparison-table-wrap" tabindex="0" role="region" aria-label="Firmware comparison; scroll horizontally on small screens">
        <table class="comparison-table">
          <caption class="sr-only">FM-1 firmware comparison, researched 8 December 2026</caption>
          <thead><tr><th scope="col">Firmware</th><th scope="col">Instrument model</th><th scope="col">What is open?</th></tr></thead>
          <tbody>${visible.map(entry => `<tr class="${entry.id === selected ? 'is-selected' : ''}"><th scope="row"><button type="button" data-firmware="${entry.id}" aria-pressed="${entry.id === selected}" aria-controls="firmware-detail"><span>${escapeHTML(entry.name)}</span> <span class="tag">${escapeHTML(entry.version)}</span></button></th><td>${escapeHTML(entry.instrument)}</td><td>${escapeHTML(entry.openness)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
      <article class="firmware-detail" id="firmware-detail" aria-live="polite" aria-atomic="true">
        <p class="eyebrow">${escapeHTML(current.family)} / ${escapeHTML(current.version)}</p>
        <h3>${escapeHTML(current.name)}: ${escapeHTML(current.headline)}</h3>
        <p>${escapeHTML(current.description)}</p>
        <div class="firmware-detail-grid">
          <div><h4>Inside the design</h4><p>${escapeHTML(current.architecture)}</p></div>
          <div><h4>What to study</h4><p>${escapeHTML(current.study)}</p></div>
          <div><h4>Evidence & maturity</h4><p>${escapeHTML(current.status)}</p></div>
          <div><h4>Before changing firmware</h4><p>${escapeHTML(current.compatibility)}</p></div>
        </div>
        <p class="firmware-license"><strong>Licensing.</strong> ${escapeHTML(current.license)}</p>
        <div class="firmware-source-links">${current.links.map(([label, href]) => `<a class="source-link" href="${href}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`).join('')}</div>
      </article>
      <p class="firmware-snapshot">Firmware sources checked: 8 Dec 2026. Version and hardware claims are attributed to each project. This comparison does not flash your device. Shared ancestry does not imply interchangeable projects, samples or backups.</p>`;
    if (focusKey) container.querySelector(focusKey)?.focus({ preventScroll: true });
  }

  function onClick(event) {
    const filter = event.target.closest('[data-goal]');
    const entry = event.target.closest('[data-firmware]');
    if (filter && container.contains(filter)) {
      goal = filter.dataset.goal;
      render(`[data-goal="${goal}"]`);
    } else if (entry && container.contains(entry)) {
      selected = entry.dataset.firmware;
      render(`[data-firmware="${selected}"]`);
    }
  }
  render();
  container.addEventListener('click', onClick);
  return () => container.removeEventListener('click', onClick);
}
