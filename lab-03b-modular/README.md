# lab-03b-modular

[Português](README.pt-BR.md)

A 3D sphere that spins down to the floor as you scroll. It behaves like [lab-03](../lab-03/README.md), with the code split into modules.

## How to run

1. Inside `lab-03b-modular/`, run `npm install`.
2. In VS Code with the Live Server extension, right-click `index.html` and choose "Open with Live Server".

Scroll to move the sphere. A and D toggle the lights.

## Files

| File | What it does |
|---|---|
| `index.html` | page and importmap |
| `main.js` | connects the modules |
| `cena.js` | scene, camera, renderer and resize |
| `luzes.js` | lights and the A and D keys |
| `objetos.js` | sphere and floor |
| `scroll.js` | GSAP and ScrollTrigger; writes the progress |
| `estado.js` | the shared progress value |
| `loop.js` | reads the progress and draws each frame |

The progress goes one way: `scroll.js` → `estado.js` → `loop.js`. Only `scroll.js` writes it.

## Notes

- [Modular architecture](../notes/threejs/04-arquitetura-modular/notes.en.md)
- [GSAP and ScrollTrigger: tween, timeline, scrub and pin](../notes/gsap/01-scrolltrigger-scrub-pin/notes.en.md)
- [Scene, camera, renderer and the render loop](../notes/threejs/01-scene-camera-renderer-loop/notes.en.md)
- [Setup: npm, importmap and modules](../notes/threejs/02-setup-npm-modulos/notes.en.md)
- [Light, material and shadow](../notes/threejs/03-luz-material-sombra/notes.en.md)
