/* ============================================================
   game.js - renderizacao (canvas, estilo DS), sprites desenhados
   por codigo, movimento em grid, camera e teclado
   ============================================================ */

const TILE = 32;
const W = 480, H = 320;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const TECLAS = {};
const TECLA_ANTERIOR = {};
let ultimoTempo = 0;
let camera = { x: 0, y: 0 };

/* ------------------------------------------------------------
   Sprites de Pokemon desenhados no canvas (sem assets)
   ------------------------------------------------------------ */
function desenharPokemon(c, id, cx, cy, tamanho, frente) {
  const d = POKEDEX[id];
  const r = tamanho / 2;
  c.save();
  c.translate(cx, cy);

  // sombra
  c.fillStyle = 'rgba(0,0,0,0.18)';
  c.beginPath();
  c.ellipse(0, r * 0.85, r * 0.8, r * 0.18, 0, 0, Math.PI * 2);
  c.fill();

  // corpo base
  c.fillStyle = d.cor;
  c.strokeStyle = d.cor2;
  c.lineWidth = Math.max(2, tamanho / 30);

  const forma = d.forma;
  if (forma === 'bulbo') {
    c.beginPath(); c.ellipse(0, r * 0.2, r * 0.75, r * 0.55, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = d.cor2;
    c.beginPath(); c.ellipse(0, -r * 0.35, r * 0.4, r * 0.32, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.ellipse(-r * 0.3, r * 0.2, r * 0.16, r * 0.2, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(r * 0.3, r * 0.2, r * 0.16, r * 0.2, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111';
    c.beginPath(); c.arc(-r * 0.3, r * 0.22, r * 0.06, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(r * 0.3, r * 0.22, r * 0.06, 0, Math.PI * 2); c.fill();
  } else if (forma === 'lagarto') {
    c.beginPath(); c.ellipse(0, r * 0.15, r * 0.6, r * 0.7, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    // cauda com chama
    c.beginPath(); c.moveTo(r * 0.5, r * 0.7); c.quadraticCurveTo(r * 1.0, r * 0.9, r * 0.8, r * 0.2); c.lineWidth = Math.max(3, tamanho / 16); c.strokeStyle = d.cor2; c.stroke();
    c.fillStyle = '#ffd166';
    c.beginPath(); c.arc(r * 0.82, r * 0.05, r * 0.14, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ef5350';
    c.beginPath(); c.arc(r * 0.82, r * 0.05, r * 0.07, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(-r * 0.22, -r * 0.25, r * 0.14, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(r * 0.22, -r * 0.25, r * 0.14, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111';
    c.beginPath(); c.arc(-r * 0.22, -r * 0.25, r * 0.06, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(r * 0.22, -r * 0.25, r * 0.06, 0, Math.PI * 2); c.fill();
  } else if (forma === 'tartaruga') {
    c.beginPath(); c.ellipse(0, r * 0.1, r * 0.7, r * 0.6, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = d.cor2;
    c.beginPath(); c.ellipse(0, r * 0.3, r * 0.55, r * 0.35, 0, 0, Math.PI); c.fill();
    c.fillStyle = d.cor;
    c.beginPath(); c.ellipse(0, -r * 0.4, r * 0.42, r * 0.38, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#111';
    c.beginPath(); c.arc(-r * 0.16, -r * 0.45, r * 0.06, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(r * 0.16, -r * 0.45, r * 0.06, 0, Math.PI * 2); c.fill();
  } else if (forma === 'rato') {
    c.beginPath(); c.ellipse(0, r * 0.1, r * 0.55, r * 0.6, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    // orelhas pontudas
    c.fillStyle = d.cor;
    c.beginPath(); c.moveTo(-r * 0.45, -r * 0.4); c.lineTo(-r * 0.6, -r * 0.95); c.lineTo(-r * 0.1, -r * 0.6); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(r * 0.45, -r * 0.4); c.lineTo(r * 0.6, -r * 0.95); c.lineTo(r * 0.1, -r * 0.6); c.closePath(); c.fill();
    c.fillStyle = '#111';
    c.beginPath(); c.arc(-r * 0.2, -r * 0.1, r * 0.07, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(r * 0.2, -r * 0.1, r * 0.07, 0, Math.PI * 2); c.fill();
    // bochechas vermelhas
    c.fillStyle = '#ef5350';
    c.beginPath(); c.arc(-r * 0.4, r * 0.2, r * 0.12, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(r * 0.4, r * 0.2, r * 0.12, 0, Math.PI * 2); c.fill();
  } else if (forma === 'passaro') {
    c.beginPath(); c.ellipse(0, r * 0.05, r * 0.6, r * 0.6, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = d.cor2;
    c.beginPath(); c.ellipse(-r * 0.5, r * 0.05, r * 0.28, r * 0.42, 0.4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(r * 0.5, r * 0.05, r * 0.28, r * 0.42, -0.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffb703';
    c.beginPath(); c.moveTo(-r * 0.1, -r * 0.3); c.lineTo(r * 0.1, -r * 0.3); c.lineTo(0, -r * 0.5); c.closePath(); c.fill();
    c.fillStyle = '#111';
    c.beginPath(); c.arc(-r * 0.2, -r * 0.2, r * 0.06, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(r * 0.2, -r * 0.2, r * 0.06, 0, Math.PI * 2); c.fill();
  } else if (forma === 'ratazana') {
    c.beginPath(); c.ellipse(0, r * 0.15, r * 0.6, r * 0.45, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = d.cor2;
    c.beginPath(); c.ellipse(-r * 0.35, -r * 0.35, r * 0.2, r * 0.22, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(r * 0.35, -r * 0.35, r * 0.2, r * 0.22, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(r * 0.5, r * 0.3); c.quadraticCurveTo(r * 1.1, r * 0.3, r * 0.8, -r * 0.1); c.lineWidth = Math.max(3, tamanho / 18); c.stroke();
    c.fillStyle = '#111';
    c.beginPath(); c.arc(-r * 0.18, -r * 0.02, r * 0.06, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(r * 0.18, -r * 0.02, r * 0.06, 0, Math.PI * 2); c.fill();
  } else if (forma === 'lagarta') {
    c.fillStyle = d.cor;
    for (let i = -1; i <= 1; i++) {
      c.beginPath(); c.arc(i * r * 0.45, r * 0.15, r * 0.32, 0, Math.PI * 2); c.fill(); c.stroke();
    }
    c.fillStyle = d.cor2;
    c.beginPath(); c.arc(r * 0.6, -r * 0.2, r * 0.18, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ef5350';
    c.beginPath(); c.moveTo(r * 0.6, -r * 0.35); c.lineTo(r * 0.75, -r * 0.6); c.lineTo(r * 0.6, -r * 0.6); c.closePath(); c.fill();
    c.fillStyle = '#111';
    c.beginPath(); c.arc(r * 0.7, -r * 0.25, r * 0.05, 0, Math.PI * 2); c.fill();
  } else { // fantasma
    c.fillStyle = d.cor2;
    c.beginPath(); c.arc(0, 0, r * 0.65, 0, Math.PI * 2); c.fill();
    c.fillStyle = d.cor;
    c.beginPath(); c.arc(0, 0, r * 0.55, 0, Math.PI * 2); c.fill();
    // gás ao redor
    c.fillStyle = 'rgba(112,87,70,0.35)';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      c.beginPath(); c.arc(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8, r * 0.18, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(-r * 0.2, -r * 0.1, r * 0.14, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(r * 0.2, -r * 0.1, r * 0.14, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111';
    c.beginPath(); c.arc(-r * 0.2, -r * 0.1, r * 0.06, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(r * 0.2, -r * 0.1, r * 0.06, 0, Math.PI * 2); c.fill();
  }

  // frente falsa: nada extra (mantido para compatibilidade)
  void frente;
  c.restore();
}

/* ------------------------------------------------------------
   Sprites do mundo
   ------------------------------------------------------------ */
function desenharJogador(c, px, py, dir, passo) {
  const bob = Math.sin(passo) * 1.5;
  c.save();
  c.translate(px + TILE / 2, py + TILE / 2 + bob);
  // sombra
  c.fillStyle = 'rgba(0,0,0,0.2)';
  c.beginPath(); c.ellipse(0, 11, 9, 3, 0, 0, Math.PI * 2); c.fill();
  // corpo
  c.fillStyle = '#1e88e5';
  c.fillRect(-7, -2, 14, 12);
  // cabeça
  c.fillStyle = '#ffcc99';
  c.fillRect(-6, -12, 12, 11);
  // cabelo/gorro
  c.fillStyle = '#e53935';
  c.fillRect(-7, -15, 14, 6);
  c.fillStyle = '#fff';
  c.fillRect(-3, -14, 6, 3);
  // olhos conforme direcao
  c.fillStyle = '#111';
  if (dir === 'down') {
    c.fillRect(-4, -7, 2, 2);
    c.fillRect(2, -7, 2, 2);
  } else if (dir === 'left') {
    c.fillRect(-4, -7, 2, 2);
  } else if (dir === 'right') {
    c.fillRect(2, -7, 2, 2);
  }
  c.restore();
}

function desenharNPC(c, npc, px, py) {
  c.save();
  c.translate(px + TILE / 2, py + TILE / 2);
  c.fillStyle = 'rgba(0,0,0,0.2)';
  c.beginPath(); c.ellipse(0, 11, 9, 3, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = npc.cor;
  c.fillRect(-7, -2, 14, 12);
  c.fillStyle = '#ffcc99';
  c.fillRect(-6, -12, 12, 11);
  c.fillStyle = npc.tipo === 'oak' ? '#bdbdbd' : '#5d4037';
  c.fillRect(-7, -15, 14, 6);
  c.fillStyle = '#111';
  c.fillRect(-4, -7, 2, 2);
  c.fillRect(2, -7, 2, 2);
  c.restore();
}

function desenharTile(c, t, px, py) {
  switch (t) {
    case '.':
      c.fillStyle = '#9ed36a'; c.fillRect(px, py, TILE, TILE);
      c.fillStyle = 'rgba(0,0,0,0.04)';
      c.fillRect(px + 6, py + 8, 4, 2); c.fillRect(px + 20, py + 22, 4, 2);
      break;
    case ',':
      c.fillStyle = '#7cbf50'; c.fillRect(px, py, TILE, TILE);
      break;
    case 'b':
      c.fillStyle = '#5fae3d'; c.fillRect(px, py, TILE, TILE);
      c.strokeStyle = '#3f7d28'; c.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(px + 6 + i * 9, py + 28);
        c.quadraticCurveTo(px + 4 + i * 9, py + 14, px + 8 + i * 9, py + 6);
        c.stroke();
      }
      break;
    case '#':
      c.fillStyle = '#5aa9e6'; c.fillRect(px, py, TILE, TILE);
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(px + 4, py + 12); c.quadraticCurveTo(px + 12, py + 8, px + 20, py + 12); c.stroke();
      c.beginPath(); c.moveTo(px + 14, py + 24); c.quadraticCurveTo(px + 22, py + 20, px + 29, py + 24); c.stroke();
      break;
    case 'T':
      c.fillStyle = '#7cbf50'; c.fillRect(px, py, TILE, TILE);
      c.fillStyle = '#5d4037'; c.fillRect(px + 13, py + 20, 6, 10);
      c.fillStyle = '#2e7d32';
      c.beginPath(); c.arc(px + 16, py + 14, 11, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#43a047';
      c.beginPath(); c.arc(px + 12, py + 10, 7, 0, Math.PI * 2); c.fill();
      break;
    case 'C':
      c.fillStyle = '#7cbf50'; c.fillRect(px, py, TILE, TILE);
      c.fillStyle = '#8d6e63'; c.fillRect(px, py + 10, TILE, 14);
      c.fillStyle = '#a1887f'; c.fillRect(px + 2, py + 8, 10, 18); c.fillRect(px + 18, py + 8, 10, 18);
      break;
    case 'P':
      c.fillStyle = '#d7b98e'; c.fillRect(px, py, TILE, TILE);
      c.fillStyle = 'rgba(120,90,50,0.25)';
      c.fillRect(px + 4, py + 6, 8, 4); c.fillRect(px + 18, py + 18, 8, 4);
      break;
    case 'F':
      c.fillStyle = '#9ed36a'; c.fillRect(px, py, TILE, TILE);
      c.fillStyle = '#ef5350';
      c.beginPath(); c.arc(px + 16, py + 16, 5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffd166';
      c.beginPath(); c.arc(px + 16, py + 16, 2, 0, Math.PI * 2); c.fill();
      break;
    case 'R':
      c.fillStyle = '#9ed36a'; c.fillRect(px, py, TILE, TILE);
      c.fillStyle = '#9e9e9e';
      c.beginPath(); c.arc(px + 16, py + 18, 9, Math.PI, 0); c.fill();
      break;
    default:
      c.fillStyle = '#9ed36a'; c.fillRect(px, py, TILE, TILE);
  }
}

/* ------------------------------------------------------------
   Mapa
   ------------------------------------------------------------ */
function mapaAtual() { return MAPAS[Game.mapa]; }

function tileEm(col, row) {
  const m = mapaAtual();
  if (row < 0 || row >= m.tiles.length) return null;
  if (col < 0 || col >= m.tiles[row].length) return null;
  return m.tiles[row][col];
}

function bloqueado(col, row, jogador) {
  const t = tileEm(col, row);
  if (t === null) return true;
  if (t === 'T' || t === 'C' || t === '#') return true;
  const npcs = mapaAtual().npcs || [];
  for (let i = 0; i < npcs.length; i++) {
    if (npcs[i].x === col && npcs[i].y === row && !npcs[i].removido) return true;
  }
  void jogador;
  return false;
}

function desenharMapa() {
  const m = mapaAtual();
  for (let r = 0; r < m.tiles.length; r++) {
    for (let c = 0; c < m.tiles[r].length; c++) {
      desenharTile(ctx, m.tiles[r][c], c * TILE - camera.x, r * TILE - camera.y);
    }
  }
}

function entidadesOrdenadas() {
  const lista = [];
  lista.push({ y: Game.jogador.y, tipo: 'jogador' });
  (mapaAtual().npcs || []).forEach(function (n, i) {
    if (!n.removido) lista.push({ y: n.y, tipo: 'npc', npc: n, i: i });
  });
  lista.sort(function (a, b) { return a.y - b.y; });
  return lista;
}

function desenharMundo() {
  desenharMapa();
  entidadesOrdenadas().forEach(function (e) {
    if (e.tipo === 'jogador') {
      desenharJogador(ctx, Game.jogador.x * TILE - camera.x, Game.jogador.y * TILE - camera.y, Game.jogador.dir, Game.jogador.passo);
    } else {
      desenharNPC(ctx, e.npc, e.npc.x * TILE - camera.x, e.npc.y * TILE - camera.y);
    }
  });
}

function atualizarCamera() {
  const m = mapaAtual();
  camera.x = Game.jogador.x * TILE - W / 2 + TILE / 2;
  camera.y = Game.jogador.y * TILE - H / 2 + TILE / 2;
  const maxX = m.tiles[0].length * TILE - W;
  const maxY = m.tiles.length * TILE - H;
  camera.x = Math.max(0, Math.min(camera.x, Math.max(0, maxX)));
  camera.y = Math.max(0, Math.min(camera.y, Math.max(0, maxY)));
}

/* ------------------------------------------------------------
   Movimento
   ------------------------------------------------------------ */
const TEMPO_ANDAR = 140; // ms por tile
let tempoAndar = 0;

function tentarMover(dx, dy) {
  const nx = Game.jogador.x + dx;
  const ny = Game.jogador.y + dy;
  if (!bloqueado(nx, ny, Game.jogador)) {
    Game.jogador.x = nx;
    Game.jogador.y = ny;
    Game.contadorPassos++;
    aoPisar(nx, ny);
    return true;
  }
  return false;
}

function aoPisar(col, row) {
  const t = tileEm(col, row);
  // warp
  const w = (mapaAtual().warps || {})[col + ',' + row];
  if (w) {
    Game.mapa = w.mapa;
    Game.jogador.x = w.x;
    Game.jogador.y = w.y;
    salvarJogo();
    return;
  }
  // gramado alto
  if (t === 'b') chanceEncontro();
}

/* ------------------------------------------------------------
   HUD
   ------------------------------------------------------------ */
function desenharHUD() {
  // barra superior estilo DS
  ctx.fillStyle = 'rgba(20,30,20,0.85)';
  ctx.fillRect(0, 0, W, 22);
  ctx.fillStyle = '#e8ffe8';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('Vila: ' + mapaAtual().nome, 8, 15);
  ctx.textAlign = 'right';
  ctx.fillText('$' + Game.dinheiro, W - 8, 15);
  ctx.textAlign = 'left';

  // barra inferior com equipe
  ctx.fillStyle = 'rgba(20,30,20,0.85)';
  ctx.fillRect(0, H - 26, W, 26);
  ctx.font = '12px monospace';
  Game.equipe.forEach(function (pk, i) {
    const x = 8 + i * 118;
    ctx.fillStyle = POKEDEX[pk.id].cor;
    ctx.fillRect(x, H - 21, 8, 8);
    ctx.fillStyle = '#e8ffe8';
    ctx.fillText(POKEDEX[pk.id].nome + ' L' + pk.nivel, x + 12, H - 14);
    ctx.fillStyle = pk.hp / pk.maxHp > 0.5 ? '#7ee787' : (pk.hp / pk.maxHp > 0.2 ? '#ffd166' : '#ef5350');
    ctx.fillText(pk.hp + '/' + pk.maxHp, x + 42, H - 5);
  });
}

/* ------------------------------------------------------------
   Menu (canto) + botoes
   ------------------------------------------------------------ */
function desenharMenuCanto() {
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fillRect(W - 118, 26, 112, 64);
  ctx.fillStyle = '#e8ffe8';
  ctx.font = '11px monospace';
  ctx.fillText('[E] Acao', W - 110, 42);
  ctx.fillText('[B] Pokebola', W - 110, 56);
  ctx.fillText('[M] Menu', W - 110, 70);
  ctx.fillText('[Tab] Dex', W - 110, 84);
}

/* ------------------------------------------------------------
   Input
   ------------------------------------------------------------ */
function pressionado(k) { return !!TECLAS[k]; }
function apertou(k) { return !!TECLAS[k] && !TECLA_ANTERIOR[k]; }

function atualizarInput(dt) {
  // modal tem prioridade
  if (Modal.ativo) {
    if (apertou('ArrowUp') || apertou('w')) navegarModal(-1);
    if (apertou('ArrowDown') || apertou('s')) navegarModal(1);
    if (apertou('a') || apertou('Enter') || apertou(' ')) confirmarModal();
    if (apertou('Escape')) fecharModal();
    for (const k in TECLAS) TECLA_ANTERIOR[k] = TECLAS[k];
    return;
  }

  // batalha tem prioridade sobre o mundo
  if (StateBatalha.ativa) {
    const fase = StateBatalha.fase;
    if (fase === 'menu') {
      if (apertou('a') || apertou('Enter')) batalhaGolpe();
      else if (apertou('b')) batalhaPokebola();
      else if (apertou('d')) batalhaMochila();
      else if (apertou('q')) batalhaFugir();
    } else if (fase === 'resumo') {
      if (apertou('a') || apertou('Enter') || apertou(' ')) encerrarBatalha();
    }
    for (const k in TECLAS) TECLA_ANTERIOR[k] = TECLAS[k];
    return;
  }

  // movimento
  tempoAndar -= dt;
  let dx = 0, dy = 0;
  if (pressionado('ArrowLeft') || pressionado('a')) { dx = -1; Game.jogador.dir = 'left'; }
  else if (pressionado('ArrowRight') || pressionado('d')) { dx = 1; Game.jogador.dir = 'right'; }
  else if (pressionado('ArrowUp') || pressionado('w')) { dy = -1; Game.jogador.dir = 'up'; }
  else if (pressionado('ArrowDown') || pressionado('s')) { dy = 1; Game.jogador.dir = 'down'; }

  if ((dx || dy) && tempoAndar <= 0) {
    tentarMover(dx, dy);
    tempoAndar = TEMPO_ANDAR;
    Game.jogador.passo += 0.9;
  }

  // acoes
  if (apertou('e')) interagir();
  if (apertou('b')) usarPokebolaNoMundo();
  if (apertou('m')) abrirMenuPausa();
  if (apertou('Tab')) abrirTela('pokedex');
  if (apertou('i')) abrirTela('inventario');

  // salva estado anterior
  for (const k in TECLAS) TECLA_ANTERIOR[k] = TECLAS[k];
}

window.addEventListener('keydown', function (e) {
  TECLAS[e.key] = true;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Tab', ' '].indexOf(e.key) !== -1) {
    e.preventDefault();
  }
});
window.addEventListener('keyup', function (e) {
  TECLAS[e.key] = false;
  TECLA_ANTERIOR[e.key] = false;
});
window.addEventListener('blur', function () {
  for (const k in TECLAS) TECLAS[k] = false;
});

/* ------------------------------------------------------------
   Loop
   ------------------------------------------------------------ */
function loop(t) {
  requestAnimationFrame(loop);
  if (!ultimoTempo) ultimoTempo = t;
  const dt = Math.min(50, t - ultimoTempo);
  ultimoTempo = t;

  atualizarTela();
  atualizarInput(dt);
  atualizarCamera();
  atualizarToasts();

  ctx.imageSmoothingEnabled = false;
  desenharMundo();
  desenharHUD();
  desenharMenuCanto();
  desenharBatalha(dt);
  desenharToasts();

  // tela sobreposta
  if (Modal.ativo) desenharModal();
}

/* ------------------------------------------------------------
   Interacoes do mundo
   ------------------------------------------------------------ */
function alvoInteracao() {
  const d = Game.jogador.dir;
  let x = Game.jogador.x, y = Game.jogador.y;
  if (d === 'up') y--;
  else if (d === 'down') y++;
  else if (d === 'left') x--;
  else if (d === 'right') x++;
  return { x: x, y: y };
}

function interagir() {
  const alvo = alvoInteracao();
  const npcs = mapaAtual().npcs || [];
  for (let i = 0; i < npcs.length; i++) {
    const n = npcs[i];
    if (!n.removido && n.x === alvo.x && n.y === alvo.y) {
      interagirNPC(n, i);
      return;
    }
  }
  const t = tileEm(alvo.x, alvo.y);
  if (t === 'b') {
    chanceEncontro(true);
  } else if (t === 'D') {
    toast('Porta trancada.');
  }
}

function iniciarJogo() {
  if (!Game.iniciado) {
    Game.iniciado = true;
    // tenta carregar save
    carregarJogo();
    if (Game.equipe.length === 0) {
      // sem save: tela inicial / escolha com Oak
      abrirTela('inicio');
    }
  }
  requestAnimationFrame(loop);
}

window.addEventListener('load', iniciarJogo);
