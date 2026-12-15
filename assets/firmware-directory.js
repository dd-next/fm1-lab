import { loadDirectory, safeHttpUrl } from './directory-data.js?v=1';
export { safeHttpUrl };

/** Original FM-1 Lab directory UI. All project descriptions come from the dated data file. */
const FAMILIES = { official: 'Official', felucca: 'Felucca family', sloop: 'SLOOP family', fomni: 'FoMni family', independent: 'Independent' };
const CATEGORIES = { fm: 'FM synthesis', groovebox: 'Grooveboxes', sampler: 'Sampling', ambient: 'Ambient & generative', chords: 'Chords & harmony', drums: 'Drum machines', performance: 'Live performance', learning: 'Learn & build', experimental: 'Experiments' };
const STAGES = { release: 'Device release', source: 'Source only', experimental: 'Experimental' };
const GOALS = [
  { id: 'groovebox', title: 'Make a beat', description: 'Patterns, drums & arrangement', icon: 'rhythm' },
  { id: 'ambient', title: 'Build a world', description: 'Drones, textures & chance', icon: 'wave' },
  { id: 'chords', title: 'Find a harmony', description: 'Chords, strums & voicings', icon: 'chord' },
  { id: 'fm', title: 'Shape a sound', description: 'Operators, engines & timbre', icon: 'operator' },
  { id: 'learning', title: 'Open the code', description: 'Understand, build & modify', icon: 'code' },
];
const DEFAULT_GUIDE = {
  steps: [
    { title: 'Choose a workflow before a feature count.', body: 'Shortlist by what you want to play. Read the manual and try an author’s browser demo when available. An emulator is useful for learning the interface; it does not establish timing, polyphony or compatibility on your hardware.' },
    { title: 'Identify the installed version and the destination build.', body: 'Record the firmware currently on your FM-1. Read the selected release’s hardware and flash-chip notes. Firmware version numbers belong to their own projects; a larger number in another project does not mean a newer equivalent build.' },
    { title: 'Back up each kind of saved work.', body: 'Projects, user patches, DX7 banks and sample audio can use separate export paths. Save the relevant files and check that you can locate them. A project file from one firmware is not automatically usable in another.' },
    { title: 'Follow the author’s exact migration route.', body: 'Use the original installer or release download linked from the project. Check instructions for the firmware you are leaving and the one you are installing. Some routes need a documented intermediate version; there is no universal sequence for every pair of firmwares.' },
    { title: 'Make one change, then verify the instrument.', body: 'Test notes, controls, display, MIDI, sound and saved data. Check save-and-reload behavior before relying on a new setup. Keep the source release, instructions and your previous exports together so the change remains understandable.' },
  ],
  checklist: ['I recorded my installed firmware version.', 'I read the exact destination release and hardware notes.', 'I exported projects, user voices and samples where supported.', 'I saved the documented installation and return route.', 'I know which controls, MIDI functions and saved data I will test.'],
};

const stageKey = project => project.prerelease ? 'prerelease' : project.status;
export function projectStage(project) { return project.prerelease ? 'Pre-release' : (STAGES[project.status] || 'Source only'); }
export function demoUrl(project) { return safeHttpUrl(project.links?.find(link => link.kind === 'demo')?.url); }
function searchText(value) { return value.toLowerCase().replace(/[\s_\-‐‑–]+/g, ''); }
export function filterProjects(projects, filters = {}) {
  const term = searchText(String(filters.search || ''));
  return projects.filter(project => {
    const categories = project.categories || [];
    const stageMatch = !filters.status || filters.status === 'all' || stageKey(project) === filters.status;
    if (filters.demo && !demoUrl(project)) return false;
    const haystack = [project.name, project.author, project.id, project.version, project.summary, project.bestFor, project.family,
      project.tradeoff, project.compatibility?.text, project.installation?.note, ...(project.latestChanges || []),
      ...(project.features || []), ...categories, ...categories.map(category => CATEGORIES[category])].map(value => searchText(String(value || ''))).join('|');
    return (!term || haystack.includes(term)) && (!filters.family || filters.family === 'all' || project.family === filters.family) && (!filters.category || filters.category === 'all' || categories.includes(filters.category)) && stageMatch;
  }).sort((a, b) => filters.sort === 'recent' ? (String(b.releaseDate || '').localeCompare(String(a.releaseDate || '')) || a.name.localeCompare(b.name)) : a.name.localeCompare(b.name));
}
function text(value, fallback = '') { return typeof value === 'string' || typeof value === 'number' ? String(value) : fallback; }
function dateLabel(value, short = false) {
  if (!value || !/^\d{4}-\d{2}-\d{2}/.test(value)) return 'No published release date';
  const date = new Date(String(value).slice(0, 10) + 'T12:00:00Z');
  return Number.isNaN(date.getTime()) ? 'Date not established' : new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: short ? 'short' : 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}
function node(tag, className, content) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (content !== undefined) result.textContent = text(content);
  return result;
}
function button(label, className = '') { const result = node('button', className, label); result.type = 'button'; return result; }
function externalLink(label, url, className = '') {
  const valid = safeHttpUrl(url);
  if (!valid) return null;
  const result = node('a', className, label); result.href = valid; result.target = '_blank'; result.rel = 'noopener noreferrer'; return result;
}
function addExternal(parent, label, url, className = '') { const link = externalLink(label, url, className); if (link) parent.append(link); return link; }
function icon(kind = 'wave') {
  const paths = {
    rhythm: '<rect x="7" y="8" width="7" height="7" rx="1.5"/><rect x="21" y="8" width="7" height="7" rx="1.5"/><rect x="35" y="8" width="7" height="7" rx="1.5"/><rect x="7" y="23" width="7" height="7" rx="1.5"/><rect x="21" y="23" width="7" height="7" rx="1.5"/><rect x="35" y="23" width="7" height="7" rx="1.5"/>',
    wave: '<path d="M3 21c7-28 14 28 21 0s14 28 21 0M3 29c7-18 14 18 21 0s14 18 21 0"/>',
    chord: '<path d="M8 30V17m11 13V8m11 22V13m11 17V5M4 34h42"/><circle cx="8" cy="17" r="3"/><circle cx="19" cy="8" r="3"/><circle cx="30" cy="13" r="3"/><circle cx="41" cy="5" r="3"/>',
    operator: '<rect x="3" y="5" width="14" height="11" rx="3"/><rect x="31" y="5" width="14" height="11" rx="3"/><rect x="17" y="26" width="14" height="11" rx="3"/><path d="M10 16v6h14v4m14-10v6H24"/>',
    code: '<path d="m16 9-11 12 11 12m17-24 11 12-11 12M28 5l-7 32"/>',
  };
  const wrapper = node('span', 'fd-icon'); wrapper.setAttribute('aria-hidden', 'true');
  wrapper.innerHTML = `<svg viewBox="0 0 48 42" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[kind] || paths.wave}</svg>`;
  return wrapper;
}
function familyIcon(family) { return ({ official: 'operator', felucca: 'wave', sloop: 'rhythm', fomni: 'chord', independent: 'code' })[family] || 'wave'; }

function bootDirectory() {
  const $ = selector => document.querySelector(selector);
  let data, projects = [], projectMap = new Map(), updates = [], selected = new Set(), activeProject = null;
  const defaults = { search: '', family: 'all', category: 'all', status: 'all', sort: 'name', demo: false };
  const filters = { ...defaults };
  const detailDialog = $('#fd-detail-dialog'), compareDialog = $('#fd-compare-dialog');
  const input = $('#fd-search');
  let loading = false;
  let lastProjectTrigger = null;

  function announce(message) { $('#fd-announcement').textContent = message; }
  function normalizeProject(project) {
    return { ...project, id: text(project.id), name: text(project.name), author: text(project.author), family: Object.hasOwn(FAMILIES, project.family) ? project.family : 'independent', status: Object.hasOwn(STAGES, project.status) ? project.status : 'source', categories: Array.isArray(project.categories) ? project.categories.filter(category => Object.hasOwn(CATEGORIES, category)) : [], features: Array.isArray(project.features) ? project.features.map(value => text(value)).filter(Boolean) : [], links: Array.isArray(project.links) ? project.links : [], evidence: Array.isArray(project.evidence) ? project.evidence : [], latestChanges: Array.isArray(project.latestChanges) ? project.latestChanges : [], sinceBaseline: Array.isArray(project.sinceBaseline) ? project.sinceBaseline : [], prerelease: project.prerelease === true };
  }
  function makeTag(label, className = '') { return node('span', `fd-tag ${className}`, label); }
  function stageTag(project) { return makeTag(projectStage(project), `fd-stage fd-stage-${project.prerelease ? 'prerelease' : project.status}`); }
  function getView() { const hash = location.hash.slice(1); return ['catalog', 'updates', 'guide', 'tools'].includes(hash) ? hash : 'catalog'; }
  function renderView() {
    const view = getView();
    for (const section of document.querySelectorAll('.fd-section')) section.hidden = section.id !== view;
    for (const link of document.querySelectorAll('[data-view-link]')) {
      if (link.dataset.viewLink === view) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    }
  }
  function navigate(view) {
    const url = new URL(location.href); url.hash = view; url.searchParams.delete('firmware');
    history.pushState(null, '', url); closeDetail(false); renderView();
    const section = document.getElementById(view); section.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  // Keep shared searches and the update window intact across project links and browser history.
  function syncFiltersFromUrl() {
    const params = new URL(location.href).searchParams;
    filters.search = input.value = params.get('q') || '';
    filters.demo = $('#fd-demo').checked = params.get('demo') === '1';
    $('#fd-latest').checked = params.get('since') === 'latest';
    for (const key of ['category', 'family', 'status', 'sort']) {
      const select = $('#fd-' + key);
      select.value = params.get(key) || defaults[key];
      if (!select.value) select.value = defaults[key];
      filters[key] = select.value;
    }
    syncGoalState(); renderProjects(); renderUpdates();
  }
  function syncUrl() {
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(filters)) {
      const param = key === 'search' ? 'q' : key;
      if (value === defaults[key]) url.searchParams.delete(param);
      else url.searchParams.set(param, value === true ? '1' : value);
    }
    if ($('#fd-latest').checked) url.searchParams.set('since','latest');
    else url.searchParams.delete('since');
    if (url.href !== location.href) history.replaceState(null, '', url);
  }
  function syncRoute() {
    if (!data) return;
    renderView();
    const id = new URL(location.href).searchParams.get('firmware');
    if (id && projectMap.has(id)) openProject(id, false); else closeDetail(false);
  }
  function renderStats() {
    const stats = $('#fd-stats'); stats.replaceChildren();
    for (const [count, label] of [[projects.length, 'firmware projects'], [projects.filter(demoUrl).length, 'browser demos'], [updates.length, 'recent updates'], [data.tools.length, 'tools & services']]) {
      const item = node('div', 'fd-stat'); item.append(node('strong', '', String(count).padStart(2, '0')), node('span', '', label)); stats.append(item);
    }
    $('#fd-snapshot').textContent = `Sources checked · ${dateLabel(data.checkedAt, true)}`;
  }
  function renderGoals() {
    const root = $('#fd-goals'); root.replaceChildren();
    for (const goal of GOALS) {
      const control = button('', 'fd-goal'); control.dataset.goal = goal.id; control.setAttribute('aria-pressed', String(filters.category === goal.id));
      const copy = node('span'); copy.append(node('b', '', goal.title), node('small', '', goal.description)); control.append(icon(goal.icon), copy);
      control.addEventListener('click', () => { filters.category = filters.category === goal.id ? 'all' : goal.id; $('#fd-category').value = filters.category; syncGoalState(); renderProjects(); }); root.append(control);
    }
  }
  function syncGoalState() { document.querySelectorAll('[data-goal]').forEach(control => control.setAttribute('aria-pressed', String(control.dataset.goal === filters.category))); }
  function fillSelect(selector, values) {
    const select = $(selector);
    for (const [value, label] of values) { const option = node('option', '', label); option.value = value; select.append(option); }
  }
  function resetFilters() {
    Object.assign(filters, defaults); $('#fd-demo').checked = false;
    input.value = ''; $('#fd-family').value = 'all'; $('#fd-category').value = 'all'; $('#fd-status').value = 'all'; $('#fd-sort').value = 'name'; syncGoalState(); renderProjects();
  }
  function renderProjects() {
    syncUrl();
    const visible = filterProjects(projects, filters);
    const root = $('#fd-projects'); root.replaceChildren();
    $('#fd-result-count').replaceChildren(node('strong', '', visible.length), document.createTextNode(` of ${projects.length} projects`));
    $('#fd-empty').hidden = visible.length !== 0;
    $('#fd-reset').disabled = !filters.demo && !filters.search && filters.family === 'all' && filters.category === 'all' && filters.status === 'all' && filters.sort === 'name';
    for (const project of visible) {
      const card = node('article', `fd-project fd-family-${project.family}`); card.dataset.projectId = project.id;
      const top = node('div', 'fd-card-top'); const stamp = node('div', 'fd-project-stamp'); stamp.append(icon(familyIcon(project.family))); top.append(stamp, stageTag(project));
      const family = node('p', 'fd-card-family', FAMILIES[project.family]); const name = node('h3', '', project.name);
      const summary = node('p', 'fd-card-summary', project.summary);
      const tags = node('div', 'fd-card-tags'); for (const category of project.categories.slice(0, 2)) tags.append(makeTag(CATEGORIES[category]));
      const demo = demoUrl(project);
      if (demo) addExternal(tags, 'Try in browser →', demo, 'fd-demo').setAttribute('aria-label', 'Try ' + project.name + ' in the browser');
      const version = node('div', 'fd-card-version'); version.append(node('code', '', project.version || 'Source snapshot'), node('span', '', project.releaseDate ? dateLabel(project.releaseDate, true) : project.buildSource || 'Undated build'));
      const footer = node('div', 'fd-card-footer'); const explore = button('Explore project →', 'fd-explore'); explore.setAttribute('aria-label', `Explore ${project.name}`);
      explore.addEventListener('click', () => { lastProjectTrigger = explore; openProject(project.id); });
      const compare = node('label', 'fd-compare-check'); const checkbox = node('input'); checkbox.type = 'checkbox'; checkbox.dataset.compareId = project.id; checkbox.checked = selected.has(project.id); checkbox.setAttribute('aria-label', `Compare ${project.name}`); checkbox.addEventListener('change', () => toggleCompare(project.id, checkbox.checked)); compare.append(checkbox, document.createTextNode('Compare'));
      footer.append(explore, compare); card.append(top, family, name, summary, tags, version, footer); root.append(card);
    }
    syncCompareControls();
  }
  function toggleCompare(id, next = !selected.has(id)) {
    if (next && !selected.has(id) && selected.size >= 3) { announce('Choose up to three projects. Remove one from the shortlist first.'); syncCompareControls(); return; }
    if (next) selected.add(id); else selected.delete(id);
    renderTray(); syncCompareControls(); announce(`${selected.size} of 3 comparison slots selected.`);
    if (compareDialog.open) renderComparison();
  }
  function syncCompareControls() {
    for (const input of document.querySelectorAll('[data-compare-id]')) { input.checked = selected.has(input.dataset.compareId); input.disabled = selected.size >= 3 && !input.checked; }
    const control = $('#fd-detail-content [data-detail-compare]');
    if (control && activeProject) { const checked = selected.has(activeProject); control.textContent = checked ? 'Remove from comparison' : 'Add to comparison'; control.setAttribute('aria-pressed', String(checked)); control.disabled = selected.size >= 3 && !checked; }
  }
  function renderTray() {
    const tray = $('#fd-compare-tray'); tray.hidden = selected.size === 0; document.body.classList.toggle('fd-has-shortlist', selected.size > 0);
    const chips = $('#fd-compare-chips'); chips.replaceChildren();
    for (const id of selected) {
      const project = projectMap.get(id); const chip = node('span', 'fd-compare-chip'); const remove = button('×'); remove.setAttribute('aria-label', `Remove ${project.name} from comparison`); remove.addEventListener('click', () => toggleCompare(id, false)); chip.append(node('span', '', project.name), remove); chips.append(chip);
    }
    $('#fd-open-compare').textContent = selected.size < 2 ? 'Choose one more' : `Compare ${selected.size} →`; $('#fd-open-compare').disabled = selected.size < 2;
  }
  function detailSection(title, content) { const section = node('section', 'fd-detail-section'); section.append(node('h3', '', title)); if (content) section.append(node('p', '', content)); return section; }
  function openProject(id, push = true) {
    const project = projectMap.get(id); if (!project) return;
    if (detailDialog.open && activeProject === id) return;
    activeProject = id;
    if (push) { const url = new URL(location.href); url.searchParams.set('firmware', id); history.pushState(null, '', url); }
    const content = $('#fd-detail-content'); content.replaceChildren();
    const header = node('header', `fd-detail-hero fd-family-${project.family}`);
    const mark = node('div', 'fd-detail-mark'); mark.append(icon(familyIcon(project.family)));
    const copy = node('div'); copy.append(node('p', 'fd-eyebrow', FAMILIES[project.family])); const heading = node('h2', '', project.name); heading.id = 'fd-detail-name'; copy.append(heading, node('p', 'fd-detail-author', `By ${project.author}`));
    header.append(mark, copy); const summary = node('p', 'fd-detail-summary', project.summary);
    const meta = node('div', 'fd-detail-meta'); meta.append(stageTag(project), makeTag(project.version || 'Source snapshot'), node('span', '', [project.buildSource, project.releaseDate ? dateLabel(project.releaseDate) : 'Build date unavailable'].filter(Boolean).join(' · ')));
    if (project.prerelease && project.stableVersion) meta.append(node('span', 'fd-stable-note', `Previous stable: ${project.stableVersion}`));
    const actions = node('div', 'fd-detail-actions'); const repositoryLink = addExternal(actions, 'Original repository →', project.repository, 'fd-button fd-primary');
    const demo = demoUrl(project);
    if (demo) addExternal(actions, demo === project.installation?.url ? 'Demo & installer →' : 'Try in browser →', demo, 'fd-button');
    if (project.installation?.url && project.installation.url !== project.repository && project.installation.url !== demo) {
      const label = project.id === 'stock' ? 'Product & downloads' : project.installation.method || 'Installation instructions';
      addExternal(actions, label + ' →', project.installation.url, repositoryLink ? 'fd-button' : 'fd-button fd-primary');
    }
    const secondaryLinks = node('div', 'fd-detail-secondary-links');
    const seen = new Set([demo, safeHttpUrl(project.repository), safeHttpUrl(project.installation?.url)]);
    for (const item of project.links) { const url = safeHttpUrl(item.url); if (url && !seen.has(url)) { addExternal(secondaryLinks, `${item.label || item.kind || 'Project link'} →`, url); seen.add(url); } }
    content.append(header, summary, meta, actions, secondaryLinks);
    const columns = node('div', 'fd-detail-columns');
    const primary = node('div'); const use = detailSection('A good fit for', project.bestFor); const features = node('ul', 'fd-feature-list'); for (const feature of project.features) features.append(node('li', '', feature)); use.append(features);
    primary.append(use, detailSection('The workflow trade-off', project.tradeoff));
    const secondary = node('div'); const install = detailSection('Before you install', project.installation?.note || 'Read the exact release’s installation and migration instructions.');
    if (project.compatibility?.text) install.append(node('p', '', project.compatibility.text));
    addExternal(install, 'Compatibility / project notes →', project.compatibility?.source, 'fd-inline-source'); secondary.append(install);
    const license = detailSection('License & source', project.license?.label || 'Not established'); addExternal(license, 'License information & source →', project.license?.url, 'fd-inline-source');
    if (project.revision) license.append(node('code', 'fd-revision', `Inspected revision: ${project.revision}`)); secondary.append(license); columns.append(primary, secondary); content.append(columns);
    const changes = detailSection(project.buildSource || 'In the inspected release');
    if (project.latestChanges.length) { const list = node('ul', 'fd-change-list'); for (const change of project.latestChanges) list.append(node('li', '', typeof change === 'string' ? change : change.summary)); changes.append(list); } else changes.append(node('p', '', project.releaseUrl ? 'Follow the original release notes for version-specific details.' : 'The author distributes a device build without a dated release. See the original package and hardware notes before installing.'));
    addExternal(changes, 'Original release notes →', project.releaseUrl, 'fd-inline-source'); if (project.prerelease) addExternal(changes, 'Previous stable release →', project.stableReleaseUrl, 'fd-inline-source'); content.append(changes);
    const evidence = node('details', 'fd-evidence'); evidence.append(node('summary', '', `Sources & verification · ${dateLabel(data.checkedAt, true)}`)); const list = node('ul');
    for (const item of project.evidence) { const li = node('li'); if (addExternal(li, item.label || 'Primary source', item.url)) list.append(li); }
    evidence.append(list, node('p', '', 'This is a source-backed reading of the project, not an FM-1 Lab hardware test. Release status, compatibility and asset licenses remain version-specific.')); content.append(evidence);
    const bottom = node('div', 'fd-detail-bottom'); const compare = button('', 'fd-button'); compare.dataset.detailCompare = ''; compare.addEventListener('click', () => toggleCompare(id)); const share = button('Copy project link', 'fd-button'); const shareStatus = node('p', 'fd-share-status'); shareStatus.setAttribute('role', 'status');
    share.addEventListener('click', async () => {
      const url = new URL(location.href); url.searchParams.set('firmware', id);
      share.disabled = true;
      try { await navigator.clipboard.writeText(url.href); if (shareStatus.isConnected) shareStatus.textContent = 'Project link copied.'; }
      catch { if (detailDialog.open && activeProject === id && shareStatus.isConnected) { shareStatus.replaceChildren(document.createTextNode('Copy this link: ')); const field = node('input'); field.readOnly = true; field.value = url.href; field.setAttribute('aria-label', 'Shareable project URL'); shareStatus.append(field); field.focus(); field.select(); } }
      finally { share.disabled = false; }
    }); bottom.append(compare, share, shareStatus); content.append(bottom); syncCompareControls();
    if (!detailDialog.open) detailDialog.showModal();
    detailDialog.scrollTop = 0; detailDialog.querySelector('[data-close-dialog]').focus({ preventScroll: true });
  }
  function closeDetail(updateRoute = true) {
    if (!detailDialog.open) return;
    // Native close events are queued: update state now so an older event cannot erase a reopened route.
    if (updateRoute) { const url = new URL(location.href); url.searchParams.delete('firmware'); history.replaceState(null, '', url); }
    activeProject = null; detailDialog.close();
    if (lastProjectTrigger?.isConnected && lastProjectTrigger.getClientRects().length) lastProjectTrigger.focus({ preventScroll: true });
    lastProjectTrigger = null;
  }
  detailDialog.addEventListener('cancel', event => { event.preventDefault(); closeDetail(); });
  function renderComparison() {
    const root = $('#fd-comparison'); root.replaceChildren();
    const items = [...selected].map(id => projectMap.get(id)); if (!items.length) { compareDialog.close(); return; }
    const table = node('table'); const caption = node('caption', 'fd-sr-only', 'Comparison of selected FM-1 firmware projects'); const thead = node('thead'); const head = node('tr'); const corner = node('th', '', 'Your decision'); corner.scope = 'col'; head.append(corner);
    for (const item of items) { const th = node('th'); th.scope = 'col'; th.append(node('strong', '', item.name), node('span', '', FAMILIES[item.family])); head.append(th); } thead.append(head);
    const body = node('tbody');
    const rows = [
      ['Best for', p => p.bestFor], ['What it offers', p => p.features.join(' · ')], ['Workflow trade-off', p => p.tradeoff], ['Availability', p => `${projectStage(p)} · ${p.version || 'Source snapshot'}`], ['Published', p => p.releaseDate ? dateLabel(p.releaseDate, true) : (p.buildSource || 'Undated build') + ' · date unavailable'], ['Install route', p => p.installation?.method || 'Read project instructions'], ['Hardware notes', p => p.compatibility?.text || 'Check the exact destination release against your hardware.'], ['License', p => p.license?.label || 'Not established'],
    ];
    for (const [label, value] of rows) { const row = node('tr'); const th = node('th', '', label); th.scope = 'row'; row.append(th); for (const item of items) row.append(node('td', '', value(item))); body.append(row); }
    const final = node('tr'); const title = node('th', '', 'Go to the source'); title.scope = 'row'; final.append(title); for (const item of items) { const td = node('td'); addExternal(td, item.repository ? 'Original project →' : 'Manufacturer downloads →', item.repository || item.installation?.url); final.append(td); } body.append(final); table.append(caption, thead, body); root.append(table);
  }
  function renderUpdates() {
    const filter = $('#fd-update-project').value;
    const newest = $('#fd-latest').checked;
    const visible = updates.filter(row => (filter === 'all' || row.project.id === filter) && (!newest || row.date > data.previousCheck));
    const root = $('#fd-updates-list'); root.replaceChildren();
    $('#fd-update-count').textContent = `${visible.length} verified update ${visible.length === 1 ? 'entry' : 'entries'} in this selection`;
    for (const release of visible) {
      const row = node('article', 'fd-update'); const stamp = node('div', 'fd-update-date', dateLabel(release.date, true)); const body = node('div', 'fd-update-body');
      const heading = node('div', 'fd-update-title'); heading.append(node('h3', '', release.project.name), makeTag(release.tag)); if (release.prerelease) heading.append(makeTag('Pre-release', 'fd-stage-prerelease'));
      body.append(heading, node('p', '', release.summary || 'Read the author’s original update notes.')); const links = node('div', 'fd-update-links'); addExternal(links, 'Read original notes →', release.url); const projectLink = button('Explore this project →', 'fd-text-button'); projectLink.addEventListener('click', () => { lastProjectTrigger = projectLink; openProject(release.project.id); }); links.append(projectLink); body.append(links); row.append(stamp, body); root.append(row);
    }
    if (!visible.length) { const empty = node('div', 'fd-empty'); empty.append(node('h3', '', 'No verified updates in this window.'), node('p', '', 'An active repository may have source changes without a documented firmware release or device build.')); root.append(empty); }
  }
  function renderGuide() {
    const guide = data.guide && typeof data.guide === 'object' ? data.guide : DEFAULT_GUIDE;
    if (guide.intro) $('#fd-guide-intro').textContent = text(guide.intro);
    const steps = Array.isArray(guide.steps) && guide.steps.length ? guide.steps : DEFAULT_GUIDE.steps; const root = $('#fd-guide-steps'); root.replaceChildren();
    steps.forEach((step, index) => {
      const detail = node('details', 'fd-guide-step'); detail.open = index === 0; const summary = node('summary'); summary.append(node('span', 'fd-step-index', String(index + 1).padStart(2, '0')), node('span', '', step.title), node('b', 'fd-step-toggle', '+'));
      const body = node('div', 'fd-guide-step-body'); const paragraphs = Array.isArray(step.body) ? step.body : [step.body]; for (const paragraph of paragraphs.filter(Boolean)) body.append(node('p', '', paragraph));
      if (Array.isArray(step.links)) { const links = node('div', 'fd-guide-links'); for (const link of step.links) addExternal(links, `${link.label} →`, link.url); body.append(links); } detail.append(summary, body); root.append(detail);
    });
    const checks = Array.isArray(guide.checklist) && guide.checklist.length ? guide.checklist : DEFAULT_GUIDE.checklist; const checklist = $('#fd-checklist-items'); checklist.replaceChildren(); let checked = [];
    try { const stored = JSON.parse(localStorage.getItem('fm1-directory-checklist-v1') || '[]'); if (Array.isArray(stored)) checked = stored; } catch { /* Checklist still works without browser storage. */ }
    checks.forEach((value, index) => { const label = node('label'); const input = node('input'); input.type = 'checkbox'; input.checked = checked.includes(text(value)); input.id = `fd-check-${index}`; input.addEventListener('change', () => { const values = [...checklist.querySelectorAll('input:checked')].map(control => control.nextElementSibling.textContent); try { localStorage.setItem('fm1-directory-checklist-v1', JSON.stringify(values)); } catch { /* Optional persistence. */ } }); label.append(input, node('span', '', value)); checklist.append(label); });
    const sources = $('#fd-guide-sources'); sources.replaceChildren(); if (Array.isArray(guide.sources) && guide.sources.length) { sources.append(node('h3', '', 'Keep the original instructions close.')); for (const item of guide.sources) addExternal(sources, `${item.label} →`, item.url); }
  }
  function renderTools() {
    const root = $('#fd-tools-list'); root.replaceChildren();
    for (const tool of data.tools) {
      const card = node('article', 'fd-tool'); const top = node('div', 'fd-tool-top'); top.append(icon(tool.category?.toLowerCase().includes('editor') ? 'operator' : 'code'), makeTag(tool.category || 'Resource')); card.append(top, node('h3', '', tool.name), node('p', '', tool.summary));
      if (tool.note) card.append(node('p', 'fd-tool-note', tool.note)); const links = node('div', 'fd-tool-links'); addExternal(links, 'Open resource →', tool.url, 'fd-text-link'); for (const item of (tool.links || [])) { if (item.url !== tool.url) addExternal(links, `${item.label} →`, item.url); } card.append(links); root.append(card);
    }
    if (!data.tools.length) root.append(node('p', '', 'Find project-specific installers, editors and demos inside each firmware’s notes.'));
  }
  async function load() {
    if (loading) return;
    loading = true; $('#fd-retry').disabled = true;
    $('#fd-loading').hidden = false; $('#fd-error').hidden = true;
    try {
      const incoming = await loadDirectory();
      data = { ...incoming, tools: Array.isArray(incoming.tools) ? incoming.tools : [] }; projects = incoming.projects.map(normalizeProject);
      if (projects.some(p => !p.id || !p.name) || new Set(projects.map(p => p.id)).size !== projects.length) throw new Error('Project IDs must be present and unique.');
      projectMap = new Map(projects.map(project => [project.id, project]));
      updates = projects.flatMap(project => project.sinceBaseline.map(release => ({ ...release, project }))).filter(release => release.date && release.date.slice(0, 10) > data.baseline && release.date.slice(0, 10) <= data.checkedAt && safeHttpUrl(release.url));
      updates.sort((a, b) => b.date.localeCompare(a.date) || a.project.name.localeCompare(b.project.name));
      renderStats(); renderGoals();
      $('#fd-category').length = 1; $('#fd-family').length = 1; $('#fd-update-project').length = 1;
      fillSelect('#fd-category', Object.entries(CATEGORIES).filter(([id]) => projects.some(p => p.categories.includes(id))));
      fillSelect('#fd-family', Object.entries(FAMILIES).filter(([id]) => projects.some(p => p.family === id)));
      fillSelect('#fd-update-project', projects.filter(p => updates.some(row => row.project.id === p.id)).sort((a, b) => a.name.localeCompare(b.name)).map(p => [p.id, p.name]));
      $('#fd-update-intro').textContent = `Verified releases and dated device builds in this directory after ${dateLabel(data.baseline)} and through ${dateLabel(data.checkedAt)}. Versions belong to their own projects.`;
      $('#fd-latest-label').textContent = 'Only updates since ' + dateLabel(data.previousCheck, true);
      syncFiltersFromUrl(); renderGuide(); renderTools(); $('#fd-loading').hidden = true; syncRoute();
      if (['#catalog', '#updates', '#guide', '#tools'].includes(location.hash) && !new URL(location.href).searchParams.has('firmware')) document.getElementById(getView()).scrollIntoView({ block: 'start', behavior: 'auto' });
    } catch (error) { console.error('Firmware directory could not load:', error); $('#fd-loading').hidden = true; $('#fd-error').hidden = false; $('#fd-snapshot').textContent = 'Directory temporarily unavailable'; }
    finally { loading = false; $('#fd-retry').disabled = false; }
  }
  for (const link of document.querySelectorAll('[data-view-link]')) link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); navigate(link.dataset.viewLink);
  });
  document.querySelector('.fd-hero a[href="#guide"]').addEventListener('click', event => { event.preventDefault(); navigate('guide'); });
  input.addEventListener('input', () => { filters.search = input.value; renderProjects(); });
  for (const [selector, key] of [['#fd-family', 'family'], ['#fd-category', 'category'], ['#fd-status', 'status'], ['#fd-sort', 'sort']]) $(selector).addEventListener('change', event => { filters[key] = event.target.value; syncGoalState(); renderProjects(); });
  $('#fd-demo').addEventListener('change', event => { filters.demo = event.target.checked; renderProjects(); });
  $('#fd-latest').addEventListener('change', () => { syncUrl(); renderUpdates(); });
  $('#fd-reset').addEventListener('click', resetFilters); document.querySelector('[data-reset-filters]').addEventListener('click', resetFilters);
  $('#fd-update-project').addEventListener('change', renderUpdates);
  $('#fd-clear-compare').addEventListener('click', () => { selected.clear(); renderTray(); syncCompareControls(); });
  $('#fd-open-compare').addEventListener('click', () => { if (selected.size >= 2) { renderComparison(); compareDialog.showModal(); } });
  $('#fd-clear-checklist').addEventListener('click', () => { $('#fd-checklist-items').querySelectorAll('input').forEach(input => { input.checked = false; }); try { localStorage.removeItem('fm1-directory-checklist-v1'); } catch { /* Optional persistence. */ } });
  for (const dialog of [detailDialog, compareDialog]) {
    dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog === detailDialog ? closeDetail() : dialog.close());
    dialog.addEventListener('click', event => { if (event.target !== dialog) return; const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog === detailDialog ? closeDetail() : dialog.close(); });
  }
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !detailDialog.open && !compareDialog.open && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) && !document.activeElement?.isContentEditable) { event.preventDefault(); if (getView() !== 'catalog') navigate('catalog'); input.focus(); }
  });
  window.addEventListener('popstate', () => {
    if (!data) return;
    syncRoute();
    // Avoid replacing the focused project button when only a dialog opens or closes.
    const params = new URL(location.href).searchParams;
    if (Object.keys(filters).some(key => {
      const value = params.get(key === 'search' ? 'q' : key);
      return filters[key] !== (key === 'demo' ? value === '1' : value || defaults[key]);
    }) || $('#fd-latest').checked !== (params.get('since') === 'latest')) syncFiltersFromUrl();
  }); window.addEventListener('hashchange', syncRoute); $('#fd-retry').addEventListener('click', load); load();
}
if (typeof document !== 'undefined') bootDirectory();
