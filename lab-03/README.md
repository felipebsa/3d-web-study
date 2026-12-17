# lab-03

[Português](README.pt-BR.md)

The lab-02 sphere, now driven by scroll. The scene stays pinned while the page scrolls, and the sphere spins down to the floor.

## How to run

1. Inside `lab-03/`, run `npm install`.
2. In VS Code with the Live Server extension, right-click `index.html` and choose "Open with Live Server".

## Try it

Scroll the page and watch the progress value in the bottom left corner go from 0 to 1. The ScrollTrigger markers show where that stretch starts and ends. A and D still toggle the lights.

At the top of `main.js`, `TAMANHO_DO_SCROLL` sets how far you scroll (in screen heights) and `SUAVIZACAO_SCRUB` how many seconds the progress takes to catch up.

## Notes

- [GSAP and ScrollTrigger: tween, timeline, scrub and pin](../notes/gsap/01-scrolltrigger-scrub-pin/notes.en.md)
- [Light, material and shadow](../notes/threejs/03-luz-material-sombra/notes.en.md)
- [Setup: npm, importmap and modules](../notes/threejs/02-setup-npm-modulos/notes.en.md)
- [Scene, camera, renderer and the render loop](../notes/threejs/01-scene-camera-renderer-loop/notes.en.md)
