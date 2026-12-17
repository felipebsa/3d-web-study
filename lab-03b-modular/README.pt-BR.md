# lab-03b-modular

[English](README.md)

Uma esfera 3D que desce girando até o chão conforme você rola a página. O comportamento é o do [lab-03](../lab-03/README.pt-BR.md), com o código dividido em módulos.

## Como rodar

1. Dentro de `lab-03b-modular/`, rode `npm install`.
2. No VS Code com a extensão Live Server, clique com o botão direito no `index.html` e escolha "Open with Live Server".

Role a página para mover a esfera. A e D ligam e desligam as luzes.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `index.html` | página e importmap |
| `main.js` | liga os módulos |
| `cena.js` | cena, câmera, renderizador e resize |
| `luzes.js` | luzes e teclas A e D |
| `objetos.js` | esfera e chão |
| `scroll.js` | GSAP e ScrollTrigger; escreve o progresso |
| `estado.js` | o progresso compartilhado |
| `loop.js` | lê o progresso e desenha cada quadro |

O progresso segue um caminho só: `scroll.js` → `estado.js` → `loop.js`. Só o `scroll.js` escreve nele.

## Notas

- [Arquitetura modular](../notes/threejs/04-arquitetura-modular/notes.pt-BR.md)
- [GSAP e ScrollTrigger: tween, timeline, scrub e pin](../notes/gsap/01-scrolltrigger-scrub-pin/notes.pt-BR.md)
- [Cena, câmera, renderizador e o loop de renderização](../notes/threejs/01-scene-camera-renderer-loop/notes.pt-BR.md)
- [Setup: npm, importmap e módulos](../notes/threejs/02-setup-npm-modulos/notes.pt-BR.md)
- [Luz, material e sombra](../notes/threejs/03-luz-material-sombra/notes.pt-BR.md)
