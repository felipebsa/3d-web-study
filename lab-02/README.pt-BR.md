# lab-02

[English](README.md)

Uma esfera quicando sobre um chão, que mostra luz, material e sombra.

## Como rodar

1. Dentro de `lab-02/`, rode `npm install`.
2. No VS Code com a extensão Live Server, clique com o botão direito no `index.html` e escolha "Open with Live Server".

## O que testar

A tecla A liga e desliga a luz ambiente, e a D liga e desliga a direcional. Sem a direcional, a sombra projetada some. Sem a ambiente, o lado escuro da esfera fica mais escuro.

Também dá pra mudar as constantes no topo do `main.js`:

- `INTENSIDADE_AMBIENTE`: intensidade da luz ambiente.
- `INTENSIDADE_DIRECIONAL`: intensidade da luz direcional.
- `POSICAO_DIRECIONAL`: de onde vem a luz direcional.
- `TAMANHO_MAPA_SOMBRA`: tamanho do mapa de sombra. Maior fica mais nítido e mais pesado.
- `BIAS_SOMBRA`: bias da sombra.
- `CREME` e `OLIVA`: as cores.
- `RAIO`: raio da esfera.
- `ALTURA_QUIQUE`: altura do quique.
- `DURACAO_QUIQUE`: segundos por quique.

## Notas

- [Luz, material e sombra](../notes/threejs/03-luz-material-sombra/notes.pt-BR.md)
- [Setup: npm, importmap e módulos](../notes/threejs/02-setup-npm-modulos/notes.pt-BR.md)
- [Cena, câmera, renderizador e o loop de renderização](../notes/threejs/01-scene-camera-renderer-loop/notes.pt-BR.md)
