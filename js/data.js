/* ============================================================
   data.js - tipos, Pokedex, itens e mapas
   ============================================================ */

const TIPOS = {
  normal:   { nome: 'Normal',   cor: '#a8a77a' },
  fogo:     { nome: 'Fogo',     cor: '#ee8130' },
  agua:     { nome: 'Agua',     cor: '#6390f0' },
  planta:   { nome: 'Planta',   cor: '#7ac74c' },
  eletrico: { nome: 'Eletrico', cor: '#f7d02c' },
  sombrio:  { nome: 'Sombrio',  cor: '#705746' }
};

const EFETIVIDADE = {
  normal:   {},
  fogo:     { planta: 2, agua: 0.5, fogo: 0.5 },
  agua:     { fogo: 2, planta: 0.5, agua: 0.5 },
  planta:   { agua: 2, fogo: 0.5, planta: 0.5 },
  eletrico: { agua: 2, planta: 0.5, eletrico: 0.5 },
  sombrio:  { normal: 2 }
};

const POKEDEX = {
  bulbasaur: {
    n: 1, nome: 'Bulbasaur', tipo: 'planta',
    hp: 45, atk: 49, def: 50, spd: 45, xpBase: 64,
    cor: '#7ac74c', cor2: '#2e6b3a', forma: 'bulbo',
    desc: 'Tem um bulbo nas costas que cresce com ele.',
    golpes: [
      { nome: 'Chicote Cipo', poder: 11, tipo: 'planta' },
      { nome: 'Investida', poder: 8, tipo: 'normal' }
    ]
  },
  charmander: {
    n: 4, nome: 'Charmander', tipo: 'fogo',
    hp: 44, atk: 52, def: 43, spd: 65, xpBase: 62,
    cor: '#ee8130', cor2: '#9a4a10', forma: 'lagarto',
    desc: 'A chama na cauda revela seu estado de espirito.',
    golpes: [
      { nome: 'Brasas', poder: 11, tipo: 'fogo' },
      { nome: 'Arranhao', poder: 8, tipo: 'normal' }
    ]
  },
  squirtle: {
    n: 7, nome: 'Squirtle', tipo: 'agua',
    hp: 48, atk: 48, def: 65, spd: 43, xpBase: 63,
    cor: '#6390f0', cor2: '#3b5aa8', forma: 'tartaruga',
    desc: 'Se esconde no casco e contra-ataca.',
    golpes: [
      { nome: 'Jato d Agua', poder: 11, tipo: 'agua' },
      { nome: 'Investida', poder: 8, tipo: 'normal' }
    ]
  },
  pikachu: {
    n: 25, nome: 'Pikachu', tipo: 'eletrico',
    hp: 40, atk: 55, def: 40, spd: 90, xpBase: 82,
    cor: '#f7d02c', cor2: '#a08000', forma: 'rato',
    desc: 'Armazena eletricidade nas bochechas.',
    golpes: [
      { nome: 'Choque do Trovao', poder: 12, tipo: 'eletrico' },
      { nome: 'Investida', poder: 7, tipo: 'normal' }
    ]
  },
  pidgey: {
    n: 16, nome: 'Pidgey', tipo: 'normal',
    hp: 40, atk: 45, def: 40, spd: 56, xpBase: 55,
    cor: '#c9a97a', cor2: '#7a5c32', forma: 'passaro',
    desc: 'Bate as asas para levantar poeira.',
    golpes: [
      { nome: 'Tornado', poder: 8, tipo: 'normal' },
      { nome: 'Bicada', poder: 7, tipo: 'normal' }
    ]
  },
  rattata: {
    n: 19, nome: 'Rattata', tipo: 'normal',
    hp: 35, atk: 56, def: 35, spd: 72, xpBase: 57,
    cor: '#a58f7a', cor2: '#5e4a3a', forma: 'ratazana',
    desc: 'Roedor veloz que aparece em todo lugar.',
    golpes: [
      { nome: 'Mordida', poder: 9, tipo: 'normal' },
      { nome: 'Investida', poder: 7, tipo: 'normal' }
    ]
  },
  weedle: {
    n: 13, nome: 'Weedle', tipo: 'planta',
    hp: 40, atk: 35, def: 30, spd: 50, xpBase: 50,
    cor: '#c8a44a', cor2: '#7a6020', forma: 'lagarta',
    desc: 'Tem um ferrão venenoso na cabeça.',
    golpes: [
      { nome: 'Picada Venenosa', poder: 8, tipo: 'planta' },
      { nome: 'Investida', poder: 6, tipo: 'normal' }
    ]
  },
  gastly: {
    n: 92, nome: 'Gastly', tipo: 'sombrio',
    hp: 35, atk: 60, def: 30, spd: 80, xpBase: 62,
    cor: '#705746', cor2: '#3a2a20', forma: 'fantasma',
    desc: 'Um gas rodeado de uma aura misteriosa.',
    golpes: [
      { nome: 'Lambida', poder: 9, tipo: 'sombrio' },
      { nome: 'Confusao', poder: 8, tipo: 'sombrio' }
    ]
  }
};

const INICIAIS = ['bulbasaur', 'charmander', 'squirtle'];

const POOL_SELVAGEM = ['pidgey', 'rattata', 'weedle', 'gastly', 'pikachu'];

const ITENS = {
  pokebola:  { nome: 'Pokebola',   desc: 'Tenta capturar um Pokemon selvagem.', tipo: 'pokebola' },
  poco:      { nome: 'Pocao',      desc: 'Recupera 20 de HP.',                  tipo: 'cura', valor: 20 },
  superpoco: { nome: 'Super Pocao', desc: 'Recupera 50 de HP.',                 tipo: 'cura', valor: 50 },
  baga:      { nome: 'Baga Doce',  desc: 'Comida favorita. Recupera 10 de HP.', tipo: 'cura', valor: 10 },
  reviver:   { nome: 'Reviver',    desc: 'Revive um Pokemon desmaiado.',        tipo: 'revive' }
};

/* Mapas: matriz de strings.
   . grama  , grama escura  b gramado alto  # agua  T arvore  C cerca
   P caminho  F flor  R pedra  D porta/portal */
const MAPAS = {
  vila: {
    nome: 'Vila Folha',
    tiles: [
      'TTTTTTTTTTTTTTTTTTTT',
      'T..................T',
      'T..CCCC......CCCC..T',
      'T..C..C......C..C..T',
      'T..C..D......C..D..T',
      'T..................T',
      'T....P........P....T',
      'T....P..PPPP..P....T',
      'T....P..PPPP..P....T',
      'T....P........P....T',
      'T.......bbb........T',
      'T..................T',
      'T..................T',
      'TTTTTTTTTDTTTTTTTTTT'
    ],
    npcs: [
      { x: 10, y: 6, tipo: 'oak',  nome: 'Professor Oak', cor: '#e8e8f0' },
      { x: 6,  y: 5, tipo: 'cura', nome: 'Enfermeira Joy', cor: '#ff9ab5' },
      { x: 15, y: 5, tipo: 'loja', nome: 'Vendedor', cor: '#8ecae6' },
      { x: 3,  y: 9, tipo: 'fala', nome: 'Jovem', cor: '#ffb703',
        fala: 'Dica: ande no gramado alto para encontrar Pokemon selvagens!' }
    ],
    warps: { '9,13': { mapa: 'rota', x: 9, y: 2 } }
  },
  rota: {
    nome: 'Rota 1',
    tiles: [
      'TTTTTTTTTTTTTTTTTTTTTT',
      'T.........D..........T',
      'T..bbbb.....####.....T',
      'T..bbbb.....####.....T',
      'T..bbbb.....####.....T',
      'T...........####.....T',
      'T....PPPP............T',
      'T....PPPP.....bbbb...T',
      'T....................T',
      'T...T....T.....bbbb..T',
      'T...T....T...........T',
      'T..bbbb..............T',
      'T..bbbb.....TTTT.....T',
      'T...........TTTT.....T',
      'T....................T',
      'TTTTTTTTTTTTTTTTTTTTTT'
    ],
    npcs: [
      { x: 5,  y: 8, tipo: 'item', nome: 'Item', item: 'poco', cor: '#ffd166' },
      { x: 16, y: 14, tipo: 'item', nome: 'Item', item: 'pokebola', cor: '#ffd166' },
      { x: 18, y: 6, tipo: 'fala', nome: 'Pescador', cor: '#90be6d',
        fala: 'Dizem que Pokemon mais fortes aparecem no gramado escuro...' }
    ],
    warps: { '10,1': { mapa: 'vila', x: 9, y: 12 } },
    encontroMaisFacil: true
  }
};
