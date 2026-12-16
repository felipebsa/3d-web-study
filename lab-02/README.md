# lab-02

[Português](README.pt-BR.md)

A bouncing sphere over a floor that shows light, material and shadow.

## How to run

1. Inside `lab-02/`, run `npm install`.
2. In VS Code with the Live Server extension, right-click `index.html` and choose "Open with Live Server".

## Try it

Press A to toggle the ambient light and D to toggle the directional light. With D off, the cast shadow disappears. With A off, the dark side of the sphere gets darker.

You can also change the constants at the top of `main.js`:

- `INTENSIDADE_AMBIENTE`: ambient light intensity.
- `INTENSIDADE_DIRECIONAL`: directional light intensity.
- `POSICAO_DIRECIONAL`: where the directional light comes from.
- `TAMANHO_MAPA_SOMBRA`: shadow map size. Bigger is sharper and heavier.
- `BIAS_SOMBRA`: shadow bias.
- `CREME` and `OLIVA`: the colors.
- `RAIO`: sphere radius.
- `ALTURA_QUIQUE`: bounce height.
- `DURACAO_QUIQUE`: seconds per bounce.

## Notes

- [Light, material and shadow](../notes/threejs/03-luz-material-sombra/notes.en.md)
- [Setup: npm, importmap and modules](../notes/threejs/02-setup-npm-modulos/notes.en.md)
- [Scene, camera, renderer and the render loop](../notes/threejs/01-scene-camera-renderer-loop/notes.en.md)
