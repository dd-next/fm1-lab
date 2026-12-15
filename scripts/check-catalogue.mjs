import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildComparison } from '../assets/firmwares.js';
import { demoUrl, filterProjects, safeHttpUrl, projectStage } from '../assets/firmware-directory.js';

const data = JSON.parse(await readFile(new URL('../assets/data/firmware-directory.json', import.meta.url), 'utf8'));
const categories = new Set(['fm', 'groovebox', 'sampler', 'ambient', 'chords', 'drums', 'performance', 'learning', 'experimental']);
const families = new Set(['official', 'felucca', 'sloop', 'fomni', 'independent']);
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(value).toISOString().slice(0, 10) === value;
const repositories = new Set();
assert(validDate(data.checkedAt) && validDate(data.baseline) && data.baseline < data.checkedAt);
assert(validDate(data.previousCheck) && data.baseline < data.previousCheck && data.previousCheck < data.checkedAt);
assert(data.projects.length >= 50, 'Keep at least 50 distinct firmware projects; do not count tools or versions.');
assert.equal(new Set(data.projects.map(p => p.id)).size, data.projects.length, 'Duplicate project ID');
let updates = 0;
function urlsIn(value, context) {
  if (Array.isArray(value)) { value.forEach(v => urlsIn(v, context)); return; }
  if (!value || typeof value !== 'object') return;
  for (const [key, v] of Object.entries(value)) {
    if (v != null && ['url', 'repository', 'releaseUrl', 'stableReleaseUrl', 'source'].includes(key)) {
      assert(safeHttpUrl(v), `${context}: unsafe or invalid URL in ${key}`);
    } else if (typeof v === 'object') urlsIn(v, context);
  }
}
for (const p of data.projects) {
  const context = p.id;
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id), context);
  for (const field of ['name','author','summary','bestFor','tradeoff','version']) assert(typeof p[field] === 'string' && p[field].trim(), `${context}: ${field}`);
  assert(families.has(p.family), `${context}: family`);
  assert(p.categories.length && p.categories.every(c => categories.has(c)), `${context}: categories`);
  assert(['release','experimental','source'].includes(p.status), `${context}: status`);
  assert(p.features.length >= 2 && p.features.every(f => typeof f === 'string' && f.length), `${context}: features`);
  if (p.repository) {
    const canonical = p.repository.toLowerCase().replace(/\/$/, '').replace(/\.git$/, '');
    assert(!repositories.has(canonical), `${context}: duplicate repository`);
    repositories.add(canonical);
  } else assert(p.id === 'stock', 'Only stock lacks an established source repository.');
  assert(p.releaseDate === null || (validDate(p.releaseDate) && p.releaseDate <= data.checkedAt), `${context}: release date`);
  assert(p.releaseDate || p.buildSource, `${context}: identify the undated device package`);
  if (p.releaseDate > data.baseline) {
    const latest = p.sinceBaseline[0];
    assert(latest?.tag.split(' (')[0] === p.version && latest.date === p.releaseDate &&
      latest.url === p.releaseUrl && latest.prerelease === Boolean(p.prerelease), `${context}: project and latest update disagree`);
  } else assert.equal(p.sinceBaseline.length, 0, `${context}: unexpected timeline for an older or undated build`);
  // Keep full Git object IDs for both SHA-1 repositories and SHA-256 repositories such as SiZhu.
  assert(p.revision === null || /^(?:[a-f\d]{40}|[a-f\d]{64})$/.test(p.revision), `${context}: revision`);
  assert(p.license.label && p.license.url && p.compatibility.text && p.compatibility.source, `${context}: license/compatibility`);
  assert(['Web installer','Release download','Build from source'].includes(p.installation.method) && p.installation.note, `${context}: installation`);
  assert(p.evidence.length >= 2 && p.evidence.every(e => e.label && e.url && e.checkedAt === data.checkedAt), `${context}: evidence`);
  assert(p.links.some(l => l.kind === 'source') || p.id === 'stock', `${context}: original source link`);
  if (p.stableVersion) assert(p.prerelease && p.stableReleaseUrl, `${context}: stable alternative`);
  const versions = new Set();
  let previousDate = data.checkedAt;
  for (const update of p.sinceBaseline) {
    assert(update.date <= previousDate, `${context}: sort the timeline by descending date`);
    previousDate = update.date;
    assert(validDate(update.date) && update.date > data.baseline && update.date <= data.checkedAt, `${context}: update outside research window`);
    assert(update.tag && update.summary && typeof update.prerelease === 'boolean', `${context}: incomplete update`);
    const key = `${update.tag}:${update.date}`;
    assert(!versions.has(key), `${context}: duplicate update`); versions.add(key); updates++;
  }
  urlsIn(p, context);
}
assert.equal(new Set(data.tools.map(t => t.id)).size, data.tools.length, 'Duplicate tool ID');
assert(data.guide.steps.length >= 5 && data.guide.checklist.length >= 4);
urlsIn(data.tools, 'tools'); urlsIn(data.guide, 'guide');
const firmwareCatalog = buildComparison(data);
assert.equal(new Set(firmwareCatalog.map(p => p.id)).size, 7);
for (const highlight of firmwareCatalog) {
  const project = data.projects.find(p => p.id === highlight.id);
  assert(project && highlight.version === project.version, `Stale field-guide version: ${highlight.id}`);
  assert(highlight.links.some(([, href]) => href === project.releaseUrl), highlight.id);
}
const home = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const lesson = await readFile(new URL('../session.html', import.meta.url), 'utf8');
const demos = filterProjects(data.projects, {demo:true});
const recent = data.projects.flatMap(p => p.sinceBaseline).filter(u => u.date > data.previousCheck);
assert(home.includes('Explore ' + data.projects.length + ' projects') && home.includes(updates + ' updates since') &&
  home.includes(recent.length + ' updates since') && home.includes(demos.length + ' browser demos'), 'Refresh the totals on the home page');
assert(home.includes(new Intl.DateTimeFormat('en-GB', {dateStyle:'medium',timeZone:'UTC'}).format(new Date(data.checkedAt))), 'Refresh the home page date');
const picks = [...lesson.matchAll(/firmware\.html\?firmware=([\w-]+)/g)].map(m => m[1]);
assert(picks.length && picks.every(id => demos.some(p => p.id === id)), 'Practice links need a browser demo');
assert(demos.length && demos.every(demoUrl) && demos.length === data.projects.filter(p => p.links.some(l => l.kind === 'demo')).length);
// Exercise actual user operations and the external-link trust boundary.
assert.equal(safeHttpUrl('javascript:alert(1)'), null);
assert.equal(safeHttpUrl('data:text/html,hello'), null);
assert.equal(safeHttpUrl('/relative'), null);
assert.equal(safeHttpUrl('https://github.com/m-vave/fm1_open'), 'https://github.com/m-vave/fm1_open');
const beta = filterProjects(data.projects, { search: 'MELODEE', status: 'prerelease' });
assert.equal(beta.length, 1); assert.equal(projectStage(beta[0]), 'Pre-release');
assert.equal(filterProjects(data.projects, { search: 'no-such-firmware-123' }).length, 0);
const chords = filterProjects(data.projects, { family: 'fomni', category: 'chords' });
assert(chords.length && chords.every(p => p.family === 'fomni' && p.categories.includes('chords')));
const staged = ['release','experimental','prerelease','source'].flatMap(status => filterProjects(data.projects, {status}));
assert.equal(staged.length, data.projects.length, 'Stage filters should be mutually exclusive');
assert.equal(new Set(staged).size, staged.length);
assert(filterProjects(data.projects, { search:'wifi' }).some(p => p.id === 'obervave'));
assert(filterProjects(data.projects, { search:beta[0].version }).includes(beta[0]));
const sorted = filterProjects(data.projects, { sort: 'recent' });
assert(sorted.every((p, i) => i === 0 || (sorted[i-1].releaseDate || '') >= (p.releaseDate || '')));
console.log(`Passed: ${data.projects.length} distinct firmware projects, ${updates} dated updates, ${data.tools.length} separate tools; sources, filters, dates and safe links validated.`);
