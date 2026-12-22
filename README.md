# PokéDS

Jogo de Pokémon estilo Nintendo DS (visão de cima, grade de tiles) para navegador, feito em HTML/CSS/JavaScript puro, sem dependências.

## Jogar

Abra `index.html` no navegador ou acesse a versão publicada no GitHub Pages.

## Controles

Mover: setas ou WASD. Interagir: E. Menu: M. Pokédex: Tab. Mochila: I.
Na batalha: A atacar, B Pokébola, D Poção, Q fugir.

## Funcionalidades

- Mapa explorável com câmera, colisão e portais entre áreas (Vila Folha e Rota 1)
- Encontros selvagens no gramado alto
- Batalhas por turnos com animações de entrada, golpes e saída
- Índice de XP ao final de cada batalha, com nível e XP total
- Pokédex (visto/capturado), mochila, equipe e caixa de capturados
- Professor Oak para escolher o inicial, enfermeira (cura) e loja
- Pokémon desenhados por código no canvas, sem imagens externas
- Salvamento automático em localStorage

## Estrutura

```
index.html
css/style.css
js/data.js         dados: tipos, Pokédex, itens, mapas
js/systems.js      estado do jogo, equipe, XP, save
js/game.js         canvas, sprites, movimento, câmera, HUD, input
js/encounters.js   encontros selvagens
js/npcs.js         Professor Oak, cura, loja
js/battle.js       batalha por turnos e resumo de XP
js/ui.js           modais, Pokédex, mochila, menu
```
