/* ============================================================
   battle.js - batalha por turnos com animacoes (entrada, luta,
   saida com indice de XP)
   ============================================================ */

const StateBatalha = {
  ativa: false,
  fase: 'idle',     // entrada | menu | golpe | inimigo | captura | saida | resumo
  selvagem: null,
  meu: null,
  tempo: 0,
  flashSlider: 0,
  mensagem: '',
  podeConfirmar: false,
  xpGanho: 0,
  capturado: false,
  animNum: 0
};

let batalhaIniciadaEm = 0;

function iniciarBatalha(selvagem) {
  const vivo = equipeViva()[0];
  if (!vivo) return;
  StateBatalha.ativa = true;
  StateBatalha.selvagem = selvagem;
  StateBatalha.meu = vivo;
  StateBatalha.fase = 'entrada';
  StateBatalha.tempo = 0;
  StateBatalha.xpGanho = 0;
  StateBatalha.capturado = false;
  StateBatalha.mensagem = '';
  StateBatalha.animNum = 0;
  batalhaIniciadaEm = performance.now();
}

/* ------------------------------------------------------------
   Regras
   ------------------------------------------------------------ */
function multiplicador(tipoGolpe, tipoDefensor) {
  const tab = EFETIVIDADE[tipoGolpe] || {};
  const m = tab[tipoDefensor];
  return typeof m === 'number' ? m : 1;
}

function calcularDano(atacante, golpe, defensor) {
  const base = golpe.poder * 2 + atacante.atk * 0.4;
  const defesa = defensor.def * 0.35;
  const mult = multiplicador(golpe.tipo, POKEDEX[defensor.id].tipo);
  const rand = 0.85 + Math.random() * 0.15;
  return Math.max(1, Math.floor((base - defesa) * mult * rand));
}

function golpeDoInimigo(p) {
  const golpes = POKEDEX[p.id].golpes;
  // inimigo escolhe golpe aleatorio
  return golpes[Math.floor(Math.random() * golpes.length)];
}

/* ------------------------------------------------------------
   Acoes do jogador
   ------------------------------------------------------------ */
function batalhaGolpe() {
  if (StateBatalha.fase !== 'menu') return;
  const g = POKEDEX[StateBatalha.meu.id].golpes[0];
  StateBatalha.fase = 'golpe';
  StateBatalha.tempo = 0;
}

function batalhaPokebola() {
  if (StateBatalha.fase !== 'menu') return;
  if (!Game.mochila.pokebola || Game.mochila.pokebola <= 0) {
    toast('Voce nao tem Pokebolas!');
    return;
  }
  Game.mochila.pokebola--;
  StateBatalha.fase = 'captura';
  StateBatalha.tempo = 0;
  const s = StateBatalha.selvagem;
  const prob = 0.55 * (1 - s.hp / s.maxHp) + 0.25;
  StateBatalha.capturado = Math.random() < prob;
}

function batalhaMochila() {
  if (StateBatalha.fase !== 'menu') return;
  const p = StateBatalha.meu;
  if (Game.mochila.poco > 0 && p.hp < p.maxHp) {
    Game.mochila.poco--;
    p.hp = Math.min(p.maxHp, p.hp + ITENS.poco.valor);
    StateBatalha.mensagem = 'Voce usou uma Pocao!';
    StateBatalha.fase = 'inimigo';
    StateBatalha.tempo = 0;
  } else {
    toast('Nenhuma Pocao util.');
  }
}

function batalhaFugir() {
  if (StateBatalha.fase !== 'menu') return;
  StateBatalha.fase = 'saida';
  StateBatalha.tempo = 0;
  StateBatalha.capturado = false;
  StateBatalha.mensagem = 'Voce fugiu!';
}

/* ------------------------------------------------------------
   Atualizacao + animacao
   ------------------------------------------------------------ */
function atualizarTela() {
  if (!StateBatalha.ativa) return;
  StateBatalha.tempo += 16;
  const t = StateBatalha.tempo;
  const fase = StateBatalha.fase;

  if (fase === 'entrada' && t > 700) {
    StateBatalha.fase = 'menu';
    StateBatalha.tempo = 0;
  } else if (fase === 'golpe' && t > 350) {
    const g = POKEDEX[StateBatalha.meu.id].golpes[0];
    const dano = calcularDano(StateBatalha.meu, g, StateBatalha.selvagem);
    StateBatalha.selvagem.hp = Math.max(0, StateBatalha.selvagem.hp - dano);
    StateBatalha.mensagem = StateBatalha.meu.nome || POKEDEX[StateBatalha.meu.id].nome + ' usou ' + g.nome + '!';
    if (StateBatalha.selvagem.hp <= 0) {
      fimVitoria();
    } else {
      StateBatalha.fase = 'inimigo';
      StateBatalha.tempo = 0;
    }
  } else if (fase === 'inimigo' && t > 350) {
    const g = golpeDoInimigo(StateBatalha.selvagem);
    const dano = calcularDano(StateBatalha.selvagem, g, StateBatalha.meu);
    StateBatalha.meu.hp = Math.max(0, StateBatalha.meu.hp - dano);
    StateBatalha.mensagem = POKEDEX[StateBatalha.selvagem.id].nome + ' usou ' + g.nome + '!';
    if (StateBatalha.meu.hp <= 0) {
      const prox = equipeViva().find(function (p) { return p !== StateBatalha.meu; });
      if (prox) {
        StateBatalha.meu = prox;
        StateBatalha.mensagem = POKEDEX[prox.id].nome + ' entrou na batalha!';
        StateBatalha.fase = 'menu';
      } else {
        StateBatalha.mensagem = 'Todos os seus Pokemon desmaiaram...';
        StateBatalha.fase = 'saida';
      }
    } else {
      StateBatalha.fase = 'menu';
    }
    StateBatalha.tempo = 0;
  } else if (fase === 'captura' && t > 900) {
    if (StateBatalha.capturado) {
      registrarPokedex(StateBatalha.selvagem.id, true);
      Game.caixa.push(StateBatalha.selvagem);
      StateBatalha.xpGanho = Math.floor(POKEDEX[StateBatalha.selvagem.id].xpBase / 2);
      darXP(StateBatalha.meu, StateBatalha.xpGanho);
      StateBatalha.mensagem = 'Gotcha! ' + POKEDEX[StateBatalha.selvagem.id].nome + ' foi capturado!';
    } else {
      StateBatalha.mensagem = 'Oh nao! O Pokemon escapou!';
    }
    StateBatalha.fase = 'saida';
    StateBatalha.tempo = 0;
  } else if (fase === 'saida' && t > 1000) {
    StateBatalha.fase = 'resumo';
    Game.ultimoXP = {
      ganho: StateBatalha.xpGanho,
      pokemon: POKEDEX[StateBatalha.meu.id].nome,
      nivel: StateBatalha.meu.nivel
    };
    StateBatalha.tempo = 0;
    salvarJogo();
  } else if (fase === 'resumo') {
    // aguarda confirmacao
  }
}

function fimVitoria() {
  const s = StateBatalha.selvagem;
  const ganho = Math.floor(POKEDEX[s.id].xpBase * s.nivel / 5);
  StateBatalha.xpGanho = ganho;
  const subiu = darXP(StateBatalha.meu, ganho);
  StateBatalha.mensagem = POKEDEX[s.id].nome + ' desmaiou! +' + ganho + ' XP' + (subiu ? ' (Subiu de nivel!)' : '');
  StateBatalha.fase = 'saida';
  StateBatalha.tempo = 0;
  Game.dinheiro += 50;
}

function encerrarBatalha() {
  StateBatalha.ativa = false;
  StateBatalha.fase = 'idle';
  StateBatalha.tempo = 0;
}

/* ------------------------------------------------------------
   Render da batalha
   ------------------------------------------------------------ */
function desenharBatalha() {
  if (!StateBatalha.ativa) return;
  const fase = StateBatalha.fase;
  const t = StateBatalha.tempo;

  // fundo da batalha
  ctx.fillStyle = '#cfe8a0';
  ctx.fillRect(0, 0, W, H);
  // faixa de grama
  ctx.fillStyle = '#9ed36a';
  ctx.fillRect(0, H - 120, W, 120);
  ctx.fillStyle = '#7cbf50';
  ctx.fillRect(0, H - 96, W, 96);

  const s = StateBatalha.selvagem;
  const m = StateBatalha.meu;

  // entrada: slide dos dois lados
  let offSelvagem = 0, offMeu = 0;
  if (fase === 'entrada') {
    const k = Math.min(1, t / 600);
    offSelvagem = (1 - k) * 220;
    offMeu = (1 - k) * -220;
  }

  // selvagem: canto superior direito
  desenharPokemon(ctx, s.id, W - 150 + offSelvagem, 110, 100, true);
  // seu: canto inferior esquerdo
  desenharPokemon(ctx, m.id, 130 + offMeu, H - 150, 120, false);

  // caixa de HP do selvagem
  desenharCaixaHP(26, 26, POKEDEX[s.id].nome, 'L' + s.nivel, s.hp, s.maxHp);
  // caixa de HP seu
  desenharCaixaHP(W - 236, H - 196, POKEDEX[m.id].nome, 'L' + m.nivel, m.hp, m.maxHp);

  // flash de golpe
  if (fase === 'golpe' || fase === 'inimigo') {
    const fl = Math.sin(t / 40) > 0;
    if (fl) {
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(0, 0, W, H);
    }
  }

  // menu inferior
  if (fase === 'menu') {
    desenharMenuBatalha();
  } else if (fase === 'resumo') {
    desenharResumoXP();
  } else {
    desenharMensagem(StateBatalha.mensagem);
  }
}

function desenharCaixaHP(x, y, nome, lvl, hp, maxHp) {
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.fillRect(x, y, 200, 44);
  ctx.strokeRect(x, y, 200, 44);
  ctx.fillStyle = '#222';
  ctx.font = 'bold 13px monospace';
  ctx.fillText(nome, x + 8, y + 18);
  ctx.font = '11px monospace';
  ctx.fillText(lvl, x + 160, y + 18);
  // barra
  const pct = Math.max(0, hp / maxHp);
  ctx.fillStyle = '#ccc';
  ctx.fillRect(x + 8, y + 28, 184, 8);
  ctx.fillStyle = pct > 0.5 ? '#4caf50' : (pct > 0.2 ? '#ffb703' : '#e53935');
  ctx.fillRect(x + 8, y + 28, 184 * pct, 8);
}

function desenharMensagem(texto) {
  if (!texto) return;
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.fillRect(12, H - 64, W - 24, 52);
  ctx.strokeRect(12, H - 64, W - 24, 52);
  ctx.fillStyle = '#222';
  ctx.font = '13px monospace';
  quebrarTexto(texto, 30).forEach(function (linha, i) {
    ctx.fillText(linha, 24, H - 44 + i * 18);
  });
}

function desenharMenuBatalha() {
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.fillRect(12, H - 72, W - 24, 60);
  ctx.strokeRect(12, H - 72, W - 24, 60);
  ctx.fillStyle = '#222';
  ctx.font = 'bold 13px monospace';
  const opcoes = [
    ['[A] LUTAR', 26],
    ['[B] POKEBOLA', 130],
    ['[D] MOCHILA', 260],
    ['[Q] FUGIR', 380]
  ];
  opcoes.forEach(function (o) {
    ctx.fillText(o[0], o[1], H - 40);
  });
  ctx.font = '10px monospace';
  ctx.fillText('A = atacar   B = pokebola   D = pocao   Q = fugir', 26, H - 20);
}

function desenharResumoXP() {
  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#e8ffe8';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('RESUMO DE XP', W / 2, 100);
  ctx.font = '14px monospace';
  const u = Game.ultimoXP || { ganho: 0, pokemon: '-', nivel: 1 };
  ctx.fillText(u.pokemon + ' recebeu +' + u.ganho + ' XP', W / 2, 140);
  ctx.fillText('Nivel atual: ' + u.nivel, W / 2, 164);
  ctx.fillText('XP total: ' + Game.xpTotal, W / 2, 188);
  ctx.font = '12px monospace';
  ctx.fillText('Pressione [A] para continuar', W / 2, 230);
  ctx.textAlign = 'left';
}

function quebrarTexto(txt, max) {
  const palavras = txt.split(' ');
  const linhas = [];
  let linha = '';
  palavras.forEach(function (p) {
    if ((linha + ' ' + p).trim().length > max) {
      linhas.push(linha);
      linha = p;
    } else {
      linha = (linha + ' ' + p).trim();
    }
  });
  if (linha) linhas.push(linha);
  return linhas;
}
