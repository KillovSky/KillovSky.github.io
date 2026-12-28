import { projects } from './projects.js';
import { award } from './hunt.js';

const $ = (s) => document.querySelector(s);
const store = {
  get: (k) => { try { return localStorage.getItem(k) === 'true'; } catch { return false; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* armazenamento bloqueado */ } },
};

$('#project-list').innerHTML = projects.map((p) => `<li>
  <a href="${p.url}">${p.label ?? p.name}</a><span>${p.lang}</span>
  <p>${p.about}${p.page ? ` <a href="${p.page}">Abrir a página</a>` : ''}</p></li>`).join('');

document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => document.getElementById(b.dataset.open).showModal()));
document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));

const tick = () => {
  const now = new Date();
  $('#clock').textContent = `${now.toLocaleTimeString('pt-BR')}\n${now.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })}`;
};
tick();
setInterval(tick, 1000);

const wallpapers = [
  'https://picsum.photos/1920/1080',
  '/Nurse.jpg',
  'https://unsplash.it/1920/1080?random',
  'https://github.com/KillovSky/Iris/assets/55511420/14c9f979-e7a1-440e-80d7-21d5e65c5036',
];
let current = 0;
let request = 0;
function show(index, failures = 0) {
  current = index % wallpapers.length;
  const id = ++request;
  const img = new Image();
  img.onload = () => { if (id === request) $('#wallpaper').style.backgroundImage = `url("${img.src}")`; };
  img.onerror = () => { if (id === request && failures < wallpapers.length - 1) show(current + 1, failures + 1); };
  img.src = wallpapers[current];
}
show(0);
$('#next-bg').addEventListener('click', () => show(current + 1));
setInterval(() => { if (!document.hidden) show(current + 1); }, 60000);

document.querySelectorAll('.profile').forEach((link) => {
  link.querySelector('img').addEventListener('error', (e) => { e.target.src = '/Nurse.jpg'; }, { once: true });
  link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    $('#status').textContent = `Entrando como ${link.textContent.trim()}…`;
    setTimeout(() => { location.href = link.href; }, 1200);
  });
});
window.addEventListener('pageshow', () => { $('#status').textContent = ''; });

const login = $('#login');
const small = matchMedia('(max-width: 600px)');
const touch = matchMedia('(pointer: coarse)');
let clicks = 0;
const jump = () => {
  const { offsetWidth: w, offsetHeight: h } = login;
  login.style.position = 'fixed';
  login.style.left = `${Math.random() * (innerWidth - w)}px`;
  login.style.top = `${70 + Math.random() * (innerHeight - h - 70)}px`;
};
const sync = () => { login.hidden = clicks >= 3 || (small.matches && !store.get('isEasterEgg')); };
login.classList.toggle('sleeping', touch.matches);
login.addEventListener('pointerenter', (e) => {
  if (e.pointerType === 'mouse' && !matchMedia('(prefers-reduced-motion: reduce)').matches) jump();
});
login.addEventListener('click', () => {
  clicks += 1;
  if (clicks < 3) {
    alert('Pare de me perturbar, eu sou só um botão inútil, fique longe de mim!');
    jump();
  } else {
    alert('Cansei de você me perturbando! Vou procurar um lugar mais divertido e calmo, adeus!');
    $('#status').textContent = 'Botão Login desistiu de viver nesse website e saiu em novas aventuras...';
    sync();
    award('botao');
  }
});
small.addEventListener('change', sync);

for (const id of ['isDarkMode', 'isEasterEgg']) {
  const box = document.getElementById(id);
  box.checked = store.get(id);
  box.addEventListener('change', () => {
    store.set(id, box.checked);
    document.documentElement.classList.toggle('dark', $('#isDarkMode').checked);
    login.hidden = clicks >= 3 || (small.matches && !$('#isEasterEgg').checked);
  });
}
document.documentElement.classList.toggle('dark', store.get('isDarkMode'));
sync();
