/* ============================================================
   ui.js - modais (dialogo, escolha, loja), Pokedex, inventario,
   menu de pausa e mensagens rapidas
   ============================================================ */

const Modal = {
  ativo: false,
  dados: null,   // { titulo, texto, opcoes:[{valor,rotulo}], aoEscolher }
  indice: 0
};

const Toasts = [];

function toast(texto) {
  Toasts.push({ texto: texto, tempo: 0 });
}

function abrirDialogo(titulo, texto) {
  abrirModal({ titulo: titulo, texto: texto, opcoes: [{ valor: 'ok', rotulo: 'OK' }] });
}

function abrirModal(dados) {
  Modal.ativo = true;
  Modal.dados = dados;
  Modal.indice = 0;
}

function fecharModal() {
  Modal.ativo = false;
  Modal.dados = null;
}

function abrirMenuPausa() {
  abrirModal({
    titulo: 'Menu',
    texto: 'O que deseja fazer?',
    opcoes: [
      { valor: 'pokedex', rotulo: 'Pokedex' },
      { valor: 'inventario', rotulo: 'Mochila' },
      { valor: 'equipe', rotulo: 'Equipe' },
      { valor: 'salvar', rotulo: 'Salvar jogo' },
      { valor: 'fechar', rotulo: 'Voltar' }
    ],
    aoEscolher: function (v) {
      fecharModal();
      if (v === 'pokedex') abrirTela('pokedex');
      else if (v === 'inventario') abrirTela('inventario');
      else if (v === 'equipe') abrirTela('equipe');
      else if (v === 'salvar') { salvarJogo(); toast('Jogo salvo!'); }
    }
  });
}

function abrirTela(tipo) {
  if (tipo === 'pokedex') {
    abrirModal({
      titulo: 'Pokedex',
      texto: 'Registros: ' + Object.keys(Game.pokedex).filter(function (k) { return Game.pokedex[k].capturado; }).length + ' capturados de ' + Object.keys(POKEDEX).length,
      opcoes: [{ valor: 'ok', rotulo: 'Fechar' }],
      extra: 'pokedex'
    });
  } else if (tipo === 'inventario') {
    const itens = Object.keys(Game.mochila).filter(function (k) { return Game.mochila[k] > 0; });
    abrirModal({
      titulo: 'Mochila',
      texto: itens.length ? itens.map(function (k) { return ITENS[k].nome + ' x' + Game.mochila[k]; }).join('  |  ') : 'Mochila vazia.',
      opcoes: [{ valor: 'ok', rotulo: 'Fechar' }]
    });
  } else if (tipo === 'equipe') {
    const t = Game.equipe.map(function (p) {
      return POKEDEX[p.id].nome + ' L' + p.nivel + ' HP ' + p.hp + '/' + p.maxHp;
    }).join('\n');
    abrirModal({
      titulo: 'Equipe',
      texto: t || 'Nenhum Pokemon.',
      opcoes: [{ valor: 'ok', rotulo: 'Fechar' }]
    });
  } else if (tipo === 'inicio') {
    abrirModal({
      titulo: 'PokeDS',
      texto: 'Jogo de Pokemon estilo Nintendo DS. Use setas/WASD para andar.\n\nFale com o Professor Oak para escolher seu primeiro Pokemon!',
      opcoes: [{ valor: 'ok', rotulo: 'Comecar' }]
    });
  }
}

/* ------------------------------------------------------------
   Render do modal
   ------------------------------------------------------------ */
function desenharModal() {
  const d = Modal.dados;
  if (!d) return;
  // fundo escurecido
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fillRect(0, 0, W, H);

  const x = 40, y = 50, w = W - 80, h = H - 100;
  ctx.fillStyle = 'rgba(16,32,20,0.96)';
  ctx.strokeStyle = '#9be7ff';
  ctx.lineWidth = 2;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);

  ctx.fillStyle = '#7ee787';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(d.titulo, x + 16, y + 28);

  ctx.fillStyle = '#d8ffe8';
  ctx.font = '12px monospace';
  const linhas = String(d.texto).split('\n');
  linhas.forEach(function (l, i) {
    ctx.fillText(l, x + 16, y + 54 + i * 16);
  });

  // Pokedex extra: lista
  if (d.extra === 'pokedex') {
    let ly = y + 54 + linhas.length * 16 + 8;
    Object.keys(POKEDEX).forEach(function (id) {
      const reg = Game.pokedex[id];
      const visto = reg && reg.visto;
      const cap = reg && reg.capturado;
      ctx.fillStyle = cap ? '#7ee787' : (visto ? '#ffd166' : '#555');
      ctx.fillText((cap ? '● ' : visto ? '○ ' : '· ') + (visto ? POKEDEX[id].nome : '???'), x + 16, ly);
      ly += 14;
    });
  }

  // opções
  if (d.opcoes) {
    let oy = y + h - 24 - d.opcoes.length * 22;
    d.opcoes.forEach(function (o, i) {
      const sel = i === Modal.indice;
      ctx.fillStyle = sel ? '#7ee787' : '#9be7ff';
      ctx.font = sel ? 'bold 13px monospace' : '13px monospace';
      ctx.fillText((sel ? '> ' : '  ') + o.rotulo, x + 20, oy + i * 22);
    });
  }
}

function confirmarModal() {
  const d = Modal.dados;
  if (!d || !d.opcoes) return;
  const o = d.opcoes[Modal.indice];
  if (d.aoEscolher && o) {
    d.aoEscolher(o.valor);
  } else {
    fecharModal();
  }
}

function navegarModal(delta) {
  if (!Modal.dados || !Modal.dados.opcoes) return;
  const n = Modal.dados.opcoes.length;
  Modal.indice = ((Modal.indice + delta) % n + n) % n;
}

/* ------------------------------------------------------------
   Toasts
   ------------------------------------------------------------ */
function atualizarToasts() {
  for (let i = Toasts.length - 1; i >= 0; i--) {
    Toasts[i].tempo += 16;
    if (Toasts[i].tempo > 2200) Toasts.splice(i, 1);
  }
}

function desenharToasts() {
  Toasts.forEach(function (t, i) {
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.fillRect(W / 2 - 150, 30 + i * 26, 300, 22);
    ctx.fillStyle = '#fff';
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(t.texto, W / 2, 45 + i * 26);
    ctx.textAlign = 'left';
  });
}
