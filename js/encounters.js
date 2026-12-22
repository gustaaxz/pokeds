/* ============================================================
   encounters.js - encontros selvagens no gramado, Pokebolas
   ============================================================ */

const CHANCE_ENCONTRO = 0.18; // por passo no gramado alto

function escolherSelvagem() {
  const id = POOL_SELVAGEM[Math.floor(Math.random() * POOL_SELVAGEM.length)];
  const nivel = 3 + Math.floor(Math.random() * 4); // 3-6
  return criarPokemon(id, nivel);
}

function chanceEncontro(forcado) {
  if (StateBatalha.ativa) return;
  if (Game.equipe.length === 0) return;
  if (equipeViva().length === 0) return;
  if (!forcado && Math.random() > CHANCE_ENCONTRO) return;

  const selvagem = escolherSelvagem();
  registrarPokedex(selvagem.id, false);
  // animacao de encontro
  iniciarBatalha(selvagem);
}

function usarPokebolaNoMundo() {
  toast('Use a Pokebola durante uma batalha (aperte B no menu de batalha).');
}
