/* ============================================================
   systems.js - estado do jogo, equipe, Pokedex, XP, save
   ============================================================ */

const CURVA_XP = 30; // xp necessario por nivel = 30 * nivel

const Game = {
  iniciado: false,
  jogador: { x: 10, y: 12, dir: 'up', passo: 0 },
  mapa: 'vila',
  equipe: [],
  caixa: [],          // Pokemon capturados fora da equipe (reserva)
  mochila: { pokebola: 5, poco: 3, baga: 2 },
  dinheiro: 500,
  pokedex: {},        // { id: { visto, capturado } }
  xpTotal: 0,
  oakFeito: false,
  ultimoXP: null,     // { ganho, pokemon, subiuNivel }
  contadorPassos: 0
};

function criarPokemon(id, nivel) {
  const d = POKEDEX[id];
  nivel = nivel || 5;
  const maxHp = Math.floor(d.hp * (1 + (nivel - 1) * 0.1));
  return {
    id: id,
    nivel: nivel,
    hp: maxHp,
    maxHp: maxHp,
    atk: Math.floor(d.atk * (1 + (nivel - 1) * 0.1)),
    def: Math.floor(d.def * (1 + (nivel - 1) * 0.1)),
    xp: 0
  };
}

function xpParaProximoNivel(p) {
  return CURVA_XP * p.nivel;
}

function registrarPokedex(id, capturado) {
  if (!Game.pokedex[id]) Game.pokedex[id] = { visto: false, capturado: false };
  Game.pokedex[id].visto = true;
  if (capturado) Game.pokedex[id].capturado = true;
}

function darXP(p, quantidade) {
  p.xp += quantidade;
  Game.xpTotal += quantidade;
  let subiu = false;
  while (p.xp >= xpParaProximoNivel(p)) {
    p.xp -= xpParaProximoNivel(p);
    p.nivel++;
    const d = POKEDEX[p.id];
    p.maxHp = Math.floor(d.hp * (1 + (p.nivel - 1) * 0.1));
    p.hp = p.maxHp;
    p.atk = Math.floor(d.atk * (1 + (p.nivel - 1) * 0.1));
    p.def = Math.floor(d.def * (1 + (p.nivel - 1) * 0.1));
    subiu = true;
  }
  return subiu;
}

function equipeViva() {
  return Game.equipe.filter(function (p) { return p.hp > 0; });
}

function salvarJogo() {
  try {
    localStorage.setItem('pokeds_save', JSON.stringify(Game));
  } catch (e) { /* storage indisponivel */ }
}

function carregarJogo() {
  try {
    const raw = localStorage.getItem('pokeds_save');
    if (!raw) return false;
    const d = JSON.parse(raw);
    if (d && d.equipe) {
      Object.assign(Game, d);
      return true;
    }
  } catch (e) { /* save corrompido */ }
  return false;
}
