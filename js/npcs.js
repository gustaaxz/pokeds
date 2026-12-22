/* ============================================================
   npcs.js - Professor Oak (escolha do inicial), cura, loja
   ============================================================ */

function interagirNPC(npc, indice) {
  switch (npc.tipo) {
    case 'oak':
      if (Game.oakFeito) {
        abrirDialogo('Professor Oak', 'Cuide bem do seu Pokemon, treinador!');
      } else {
        abrirEscolhaInicial();
      }
      break;

    case 'cura':
      if (Game.equipe.length === 0) {
        abrirDialogo('Enfermeira Joy', 'Voce ainda nao tem Pokemon para curar.');
        return;
      }
      Game.equipe.forEach(function (p) { p.hp = p.maxHp; });
      salvarJogo();
      abrirDialogo('Enfermeira Joy', 'Seus Pokemon estao curados. Volte sempre!');
      break;

    case 'loja':
      abrirLoja();
      break;

    case 'item': {
      if (npc.removido) return;
      npc.removido = true;
      Game.mochila[npc.item] = (Game.mochila[npc.item] || 0) + 1;
      salvarJogo();
      abrirDialogo('Item', 'Voce encontrou: ' + ITENS[npc.item].nome + '!');
      break;
    }

    case 'fala':
    default:
      abrirDialogo(npc.nome, npc.fala || 'Ola, treinador!');
      break;
  }
  void indice;
}

function abrirEscolhaInicial() {
  const opcoes = INICIAIS.map(function (id) {
    const d = POKEDEX[id];
    return { valor: id, rotulo: d.nome + ' - ' + TIPOS[d.tipo].nome };
  });
  abrirModal({
    titulo: 'Professor Oak',
    texto: 'Bem-vindo, treinador! Escolha o seu primeiro Pokemon:',
    opcoes: opcoes,
    aoEscolher: function (id) {
      const novo = criarPokemon(id, 5);
      Game.equipe.push(novo);
      registrarPokedex(id, true);
      Game.oakFeito = true;
      Game.mochila.pokebola = (Game.mochila.pokebola || 0) + 5;
      salvarJogo();
      fecharModal();
      abrirDialogo('Professor Oak', 'Voce escolheu ' + POKEDEX[id].nome + '! Aqui estao 5 Pokebolas. Boa sorte!');
    }
  });
}

function abrirLoja() {
  abrirModal({
    titulo: 'Loja de Itens',
    texto: 'Dinheiro: $' + Game.dinheiro,
    opcoes: [
      { valor: 'pokebola', rotulo: 'Pokebola - $100' },
      { valor: 'poco', rotulo: 'Pocao - $200' },
      { valor: 'baga', rotulo: 'Baga Doce - $50' },
      { valor: 'sair', rotulo: 'Sair da loja' }
    ],
    aoEscolher: function (item) {
      if (item === 'sair') { fecharModal(); return; }
      const preco = { pokebola: 100, poco: 200, baga: 50 }[item];
      if (Game.dinheiro >= preco) {
        Game.dinheiro -= preco;
        Game.mochila[item] = (Game.mochila[item] || 0) + 1;
        salvarJogo();
        toast('Comprou: ' + ITENS[item].nome);
      } else {
        toast('Dinheiro insuficiente.');
      }
      abrirLoja();
    }
  });
}
