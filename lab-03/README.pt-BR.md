# lab-03

[English](README.md)

A esfera do lab-02, agora controlada pelo scroll. A cena fica presa na tela enquanto a página rola, e a esfera desce girando até o chão.

## Como rodar

1. Dentro de `lab-03/`, rode `npm install`.
2. No VS Code com a extensão Live Server, clique com o botão direito no `index.html` e escolha "Open with Live Server".

## O que testar

Role a página e veja o progresso no canto inferior esquerdo ir de 0 a 1. Os markers do ScrollTrigger mostram onde esse trecho começa e termina. A e D continuam ligando e desligando as luzes.

No topo do `main.js`, `TAMANHO_DO_SCROLL` define quanto se rola (em alturas de tela) e `SUAVIZACAO_SCRUB`, quantos segundos o progresso leva pra alcançar o scroll.

## Notas

- [GSAP e ScrollTrigger: tween, timeline, scrub e pin](../notes/gsap/01-scrolltrigger-scrub-pin/notes.pt-BR.md)
- [Luz, material e sombra](../notes/threejs/03-luz-material-sombra/notes.pt-BR.md)
- [Setup: npm, importmap e módulos](../notes/threejs/02-setup-npm-modulos/notes.pt-BR.md)
- [Cena, câmera, renderizador e o loop de renderização](../notes/threejs/01-scene-camera-renderer-loop/notes.pt-BR.md)
