import { safeHttpUrl } from './directory-data.js?v=1';

// The seven reading paths add teaching notes to the same project records used in the atlas.
const studyRoutes = [
  {
    "id": "stock",
    "family": "Official application / release",
    "goals": [
      "fm",
      "perform"
    ],
    "instrument": "8 FM parts · 20 shared voices",
    "architecture": "A part is a timbre and its controls. A voice is one sounding note. Eight parts do not mean eight independent pools of 20 voices: the announced budget is shared.",
    "study": "Start here to learn the panel and save a reference recording. Compare the same notes and patches after a firmware change, and distinguish a different engine from a different preset."
  },
  {
    "id": "open",
    "family": "Official application / release",
    "goals": [
      "code",
      "fm",
      "perform"
    ],
    "instrument": "8 tracks · 6 engine types · 8 sample slots",
    "architecture": "The hardware build links the native libfm1_engine.a SDK. Public browser synthesis code is valuable to study, but is not proof that the native library uses the same implementation. Eight tracks are not a guaranteed native polyphony figure.",
    "study": "Read app/board/device.c for hardware integration, app/instrument.h for the application contract and web/engine/ plus web/synth/ for the portable sound code. Trace an input event and an audio callback as separate paths."
  },
  {
    "id": "felucca",
    "family": "Felucca family",
    "goals": [
      "code",
      "fm",
      "perform"
    ],
    "instrument": "4 flexible parts · 8 shared voices",
    "architecture": "The application coordinates voices and sequencing. Six engines live in the MIT-licensed Felucca-Engines submodule; the FM-1 hardware layer lives in the MPL-2.0 felucca-bsp submodule. Other DSP ports retain their own licenses.",
    "study": "Start at firmware/src/core.h for tracks and voice limits, then firmware/src/felucca.c for integration. Follow the engine interface into a small oscillator engine before tackling FM6 or physical modeling. Clone with both submodules."
  },
  {
    "id": "sloop",
    "family": "SLOOP family",
    "goals": [
      "perform"
    ],
    "instrument": "3 synth tracks + drum machine",
    "architecture": "Its musical structure is deliberately different from current Felucca: dedicated synth and drum roles, live layers and song sections. A shared code ancestor does not make their present behavior or saved data equivalent.",
    "study": "Compare the event sequencer with the audio renderer: a step schedules a note or parameter change; the engine then renders that event into many audio samples. Use SLOOP’s manual to connect shortcuts to those events."
  },
  {
    "id": "clipper",
    "family": "Independent instrument",
    "goals": [
      "fm"
    ],
    "instrument": "1 instrument / 2 in MULTI · 23 engines",
    "architecture": "It keeps useful platform, sequencing, MIDI and audio infrastructure while changing the instrument model. Layer, split, modulation sources and patch morphing matter more here than arranging a multi-track groove.",
    "study": "Compare ordinary parameter values with a modulation matrix: each route maps a time-varying source to a destination with an amount. Then inspect how voice count, unison and effects compete for CPU time."
  },
  {
    "id": "melodee",
    "family": "Felucca family",
    "goals": [
      "fm",
      "perform"
    ],
    "instrument": "Prophet, FM6, CZ-1 and SID synth modules · 808 and 16-pad SAMPLER modules",
    "architecture": "Prophet, FM6, CZ-1 and SID synth modules. 808 and 16-pad SAMPLER modules. Sequencing, MIDI learning and project conversion.",
    "study": "Follow an engine module separately from the sequencing and storage layers. Compare the 1.x export with its 2.0 conversion to see why a changed data layout needs a migration step."
  },
  {
    "id": "dinghy",
    "family": "SLOOP family",
    "goals": [
      "code"
    ],
    "instrument": "Small sine-wave app with working hardware platform · Reusable MIDI clock, backup and screen-mirror helpers",
    "architecture": "Small sine-wave app with working hardware platform. Reusable MIDI clock, backup and screen-mirror helpers. Build guides and examples for custom firmware.",
    "study": "Begin with the sine-wave app, then trace a key event into audio rendering. Use the author’s MAKE-IT-YOURS guide to replace one piece at a time."
  }
];

export function buildComparison(data) {
  return studyRoutes.map(route => {
    const p = data.projects.find(project => project.id === route.id);
    if (!p) throw new Error('Missing firmware project ' + route.id);
    const links = [['Full directory entry', './firmware.html?firmware=' + encodeURIComponent(route.id)]];
    const addLink = (label, url) => {
      const href = safeHttpUrl(url);
      if (href && !links.some(link => link[1] === href)) links.push([label, href]);
    };
    if (p.repository) addLink('Source', p.repository);
    else addLink('Manufacturer downloads', p.installation.url);
    const manual = p.links.find(link => link.kind === 'manual' && link.url !== p.releaseUrl);
    if (manual) addLink(manual.label, manual.url);
    const demo = p.links.find(link => link.kind === 'demo');
    if (demo) addLink(demo.label, demo.url);
    addLink('Release notes', p.releaseUrl);
    const status = [p.version + (p.prerelease ? ' · pre-release.' : '.'), p.releaseDate && 'Published ' + p.releaseDate + '.',
      ...p.latestChanges, p.stableVersion && 'Stable alternative · ' + p.stableVersion + '.'].filter(Boolean).join(' ');
    return {
      ...route, name: p.name, version: p.version, headline: p.summary, openness: p.license.label,
      description: p.bestFor + ' ' + p.tradeoff, compatibility: p.compatibility.text + ' ' + p.installation.note,
      license: p.license.label + '. Check the upstream license and third-party notices before redistribution.',
      links, status
    };
  });
}

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

export function mountFirmwares(container, data) {
  const firmwareCatalog = buildComparison(data);
  const date = new Intl.DateTimeFormat('en-GB', {dateStyle:'medium', timeZone:'UTC'}).format(new Date(data.checkedAt));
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
          <caption class="sr-only">FM-1 firmware comparison, researched ${date}</caption>
          <thead><tr><th scope="col">Firmware</th><th scope="col">Instrument model</th><th scope="col">What is open?</th></tr></thead>
          <tbody>${visible.map(entry => `<tr class="${entry.id === selected ? 'is-selected' : ''}"><th scope="row"><button type="button" data-firmware="${entry.id}" aria-pressed="${entry.id === selected}" aria-controls="firmware-detail"><span>${escapeHTML(entry.name)}</span> <span class="tag">${escapeHTML(entry.version)}</span></button></th><td>${escapeHTML(entry.instrument)}</td><td>${escapeHTML(entry.openness)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
      <article class="firmware-detail" id="firmware-detail" aria-live="polite" aria-atomic="true">
        <p class="eyebrow">${escapeHTML(current.family)} / ${escapeHTML(current.version)}</p>
        <h3>${escapeHTML(current.name)}</h3><p>${escapeHTML(current.headline)}</p>
        <p>${escapeHTML(current.description)}</p>
        <div class="firmware-detail-grid">
          <div><h4>Inside the design</h4><p>${escapeHTML(current.architecture)}</p></div>
          <div><h4>What to study</h4><p>${escapeHTML(current.study)}</p></div>
          <div><h4>Evidence & maturity</h4><p>${escapeHTML(current.status)}</p></div>
          <div><h4>Before changing firmware</h4><p>${escapeHTML(current.compatibility)}</p></div>
        </div>
        <p class="firmware-license"><strong>Licensing.</strong> ${escapeHTML(current.license)}</p>
        <div class="firmware-source-links">${current.links.map(([label, href]) => `<a class="source-link" href="${escapeHTML(href)}" ${href.startsWith('./') ? '' : 'target="_blank" rel="noopener noreferrer"'} >${escapeHTML(label)} <span aria-hidden="true">→</span></a>`).join('')}</div>
      </article>
      <p class="firmware-snapshot">Firmware sources checked ${date}. Version and hardware claims are attributed to each project. This comparison does not flash your device. Shared ancestry does not imply interchangeable projects, samples or backups.</p>`;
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
