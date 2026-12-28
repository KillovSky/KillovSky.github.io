import { projects } from './projects.js';
import { find } from './treasure.js';

const path = decodeURIComponent(location.pathname.replace(/%(?![\da-f]{2})/gi, '%25'));
const wanted = path.split('/')[1]?.toLowerCase() ?? '';

function distance(a, b) {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
    row = next;
  }
  return row[b.length];
}

const [best] = projects
  .map((p) => ({ p, d: distance(wanted, p.name.toLowerCase()) }))
  .sort((a, b) => a.d - b.d);

document.getElementById('path').textContent = path;
if (best.d <= (best.p.name.length > 3 ? 2 : 1)) {
  const link = document.getElementById('guess');
  link.href = best.p.page ?? best.p.url;
  link.textContent = best.p.label ?? best.p.name;
  link.parentElement.hidden = false;
}
document.getElementById('list').innerHTML = projects.map((p) => `<a href="${p.page ?? p.url}">${p.name}/</a>`).join(' ');

document.documentElement.dataset.theme = (() => { try { return localStorage.getItem('tema'); } catch { return null; } })() ?? 'tango';
if (wanted === 'tesouro') {
  find('perdido');
  document.getElementById('message').textContent = 'Você saiu do mapa e achou um tesouro. Ele já está anotado no seu Mapa.';
}
