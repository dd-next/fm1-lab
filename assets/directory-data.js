export function safeHttpUrl(value) {
  try { const url = new URL(String(value)); return /^https?:$/.test(url.protocol) ? url.href : null; } catch { return null; }
}

export async function loadDirectory() {
  const response = await fetch(new URL('./data/firmware-directory.json', import.meta.url), { cache: 'no-cache' });
  if (!response.ok) throw new Error('Directory request returned ' + response.status);
  const data = await response.json();
  if (!Array.isArray(data.projects) || !data.projects.length) throw new Error('The directory has no project records.');
  return data;
}
