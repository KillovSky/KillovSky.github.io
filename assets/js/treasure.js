export const treasures = {
  botao: ['O fujão', 'Tem um botão que não gosta de ser incomodado. No celular, chame ele pelos Ajustes.'],
  mapa: ['Arquivo escondido', 'No Terminal, nem todo arquivo aparece num ls comum.'],
  cafe: ['Recado nos bastidores', 'Quem programa costuma olhar o console do navegador.'],
  konami: ['Velha guarda', 'Cima, cima, baixo, baixo... você sabe o resto.'],
  relogio: ['Sem pressa', 'O relógio do painel aguenta sete cutucadas.'],
  perdido: ['Fora do mapa', 'Entre num endereço que não existe e se chama /tesouro.'],
};

export function found() {
  try {
    const list = JSON.parse(localStorage.getItem('tesouros'));
    return Array.isArray(list) ? list.filter((id) => id in treasures) : [];
  } catch { return []; }
}

export function find(id) {
  const list = found();
  if (list.includes(id)) return false;
  try { localStorage.setItem('tesouros', JSON.stringify([...list, id])); } catch { return false; }
  return true;
}

export const complete = () => found().length === Object.keys(treasures).length;
