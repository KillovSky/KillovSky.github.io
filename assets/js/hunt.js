import { treasures, found, find, complete } from './treasure.js';

const $ = (s) => document.querySelector(s);
const themes = { tango: 'Tango', aqua: 'Aqua 2001', fosforo: 'Fósforo', madrugada: 'Madrugada', ouro: 'Ouro' };
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };

function notify(text) {
  const toast = $('#toast');
  toast.textContent = text;
  toast.hidePopover?.();
  toast.showPopover?.();
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.hidePopover?.(), 4500);
}

function setTheme(id) {
  if (!Object.hasOwn(themes, id) || (id === 'ouro' && !complete())) return false;
  document.documentElement.dataset.theme = id;
  try { localStorage.setItem('tema', id); } catch { /* sem armazenamento */ }
  document.querySelectorAll('[name=theme]').forEach((r) => { r.checked = r.value === id; });
  return true;
}

function render() {
  const have = found();
  $('#score').textContent = `${have.length} de ${Object.keys(treasures).length} tesouros`;
  $('#map-list').replaceChildren(...Object.entries(treasures).map(([id, [name, hint]]) => {
    const li = document.createElement('li');
    li.className = have.includes(id) ? 'got' : '';
    li.textContent = have.includes(id) ? `${name}: encontrado` : hint;
    return li;
  }));
  $('[value=ouro]').disabled = !complete();
}

export function award(id) {
  if (!find(id)) return;
  render();
  notify(complete() ? 'Você achou tudo! O tema Ouro foi liberado nos Ajustes.' : `Tesouro encontrado: ${treasures[id][0]}`);
}

$('#themes').append(...Object.entries(themes).map(([id, name]) => {
  const label = document.createElement('label');
  label.innerHTML = `<input type="radio" name="theme" value="${id}"> ${name}`;
  label.firstChild.addEventListener('change', () => setTheme(id));
  return label;
}));
render();
if (!setTheme(read('tema'))) setTheme('tango');

$('#reset').addEventListener('click', () => {
  try { localStorage.removeItem('tesouros'); } catch { /* sem armazenamento */ }
  if (document.documentElement.dataset.theme === 'ouro') setTheme('tango');
  render();
});

const out = $('#output');
const print = (text) => { out.textContent += `${text}\n`; out.scrollTop = out.scrollHeight; };
const konami = () => { setTheme('fosforo'); award('konami'); };
const commands = {
  ajuda: () => 'Comandos: ls, cat, tema, whoami, limpar. O resto você descobre.',
  ls: (arg) => (arg === '-a' ? '.mapa  leiame.txt' : 'leiame.txt'),
  cat: (arg) => {
    if (arg === 'leiame.txt') return 'Tem coisa escondida nesta página. O Mapa guarda as pistas.';
    if (arg !== '.mapa') return 'cat: arquivo não encontrado';
    award('mapa');
    return 'X marca o lugar. Você achou o X.';
  },
  tema: (arg) => (setTheme(arg) ? 'Tema trocado.' : `Temas: ${Object.keys(themes).join(', ')} (ouro precisa ser conquistado)`),
  whoami: () => 'visitante (e muito curioso)',
  sudo: () => 'Boa tentativa. Este incidente será contado pra Íris.',
  cafe: () => { award('cafe'); return 'Café passado. Agora sim.'; },
  uuddlrlrba: () => { konami(); return '+30 vidas. Brincadeira, só o tema mesmo.'; },
};
$('#prompt').addEventListener('submit', (e) => {
  e.preventDefault();
  const line = $('#command').value.trim();
  $('#command').value = '';
  if (!line) return;
  const [name, arg] = line.toLowerCase().replace('é', 'e').split(/\s+/);
  if (name === 'limpar' || name === 'clear') { out.textContent = ''; return; }
  print(`$ ${line}`);
  const run = name === 'help' ? commands.ajuda : Object.hasOwn(commands, name) && commands[name];
  print(run ? run(arg) : `${name}: comando não encontrado. Tente "ajuda".`);
});

const code = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a';
let keys = [];
addEventListener('keydown', (e) => {
  if (e.target.matches('input')) return;
  keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10);
  if (keys.join(' ') === code) konami();
});

let pokes = 0;
$('#tray').addEventListener('click', () => {
  pokes += 1;
  if (pokes === 4) notify('Que foi? Tá com pressa?');
  if (pokes === 7) award('relogio');
});

const hour = new Date().getHours();
$('#greeting').textContent = hour < 5 ? 'Boa madrugada. Ainda acordado?' : hour < 12 ? 'Bom dia, visitante.' : hour < 18 ? 'Boa tarde, visitante.' : 'Boa noite, visitante.';
console.log('Olha só quem veio espiar os bastidores. Abra o Terminal e digite: cafe');
