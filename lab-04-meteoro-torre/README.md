# lab-04-meteoro-torre

[Português](README.pt-BR.md)

A meteor falls at night behind a tower as you scroll, and explodes when the scroll reaches the end. The code starts from [lab-03b-modular](../lab-03b-modular/README.md) and keeps its rules: only `scroll.js` knows GSAP, and the progress flows one way.

The meteor glows orange, leaves a trail of sparks and comes down on the ground behind the tower, slightly to the left. On impact a flash lights the scene, a shockwave and a fireball spread out, sparks fly and bounce, and the camera shakes. Then a scarlet red rises from the bottom of the screen and fills the sky. The tower stays in front as a dark silhouette with a golden contour on the edges that face the impact, as if a sun had come up behind it. The tower is not destroyed.

## How to run

1. Inside `lab-04-meteoro-torre/`, run `npm install`.
2. In VS Code with the Live Server extension, right-click `index.html` and choose "Open with Live Server". The models load with `fetch`, so opening the file straight from disk does not work.

Scroll to bring the meteor down. I triggers the impact by hand, R jumps back to the top, A toggles the ambient light and D toggles the moon.

## Files

| File | What it does |
|---|---|
| `index.html` | page and importmap (`three/addons/` points to `examples/jsm/`) |
| `main.js` | connects the modules and starts loading the models |
| `cena.js` | scene, fog, fixed camera and its shake, renderer (pixel ratio capped at 2) and resize |
| `luzes.js` | ambient light, the moon (the only light that casts shadow) and the A and D keys |
| `ceu.js` | sky dome where the scarlet red rises after the impact; also turns the fog red |
| `chao.js` | the floor |
| `carregador.js` | the single GLTFLoader shared by the models |
| `torre.js` | tower group, loads `torre-otimizada.glb`, paints it as a dark silhouette and lights its contour on impact |
| `meteoro.js` | meteor group with the orange PointLight, loads `meteoro-otimizado.glb`, sets the emissive, position by progress, spin by time, the impact flash and hiding the rock |
| `particulas.js` | the round sprite shared by the trail and the sparks |
| `rastro.js` | the meteor's trail: a fixed pool of particles (`THREE.Points`, additive blending) |
| `faiscas.js` | impact sparks: another fixed pool, with gravity and bounce |
| `impacto.js` | shockwave ring, fireball, and the time curves for flash, shake and red sky |
| `scroll.js` | GSAP and ScrollTrigger (pin, scrub, markers); writes the progress and the impact flag; R and I keys |
| `estado.js` | progress, impact flag and impact counter |
| `loop.js` | reads the state, uses `THREE.Timer` for the delta time, runs trail and impact, applies their effects and draws each frame |
| `assets/` | the two optimized `.glb` models |

The state goes one way: `scroll.js` → `estado.js` → `loop.js` → scene. Only `scroll.js` writes it, which is why the I key lives there too.

The tower and meteor groups exist before their models arrive. The loop moves the groups from the first frame, and each model shows up inside its group once loaded, so nothing waits for the download. The meteor's light is a child of its group, so it moves and lights the scene even before the model appears.

The meteor's position depends only on the scroll progress, so scrolling back up returns it to the same place. Its spin depends on time and keeps going while the page is still.

## The trail

`rastro.js` allocates every particle once, in a pool of `TAMANHO_POOL` slots, and never creates objects while the animation runs. Each frame it writes numbers into the same arrays. New particles take the slot of the oldest one, going around the pool in a circle.

How many particles are born depends on time, so the trail looks the same at 60 or 144 Hz. Each one lives `VIDA_PARTICULA` seconds, counted with the delta time, and cools from yellow to dark red until it turns black. Blending is additive, so a black particle adds no light and disappears without being removed. When a fast scroll moves the meteor several units in one frame, the new particles spread along the path between the old and new positions, so the trail does not break into clumps.

The trail is kept minimal on purpose: few small particles with a short life, so it reads as a thin line of embers rather than a flame.

## The impact

The trigger depends on the scroll; everything after it depends on time. `scroll.js` checks the progress every time GSAP updates it. When the progress crosses `LIMIAR_IMPACTO` going up, it sets `impactoDisparado` and adds 1 to `contadorImpactos`. When the progress drops below the threshold, it clears the flag, so the impact fires again on the next descent. The I key only adds to the counter.

The loop does not write to the state, so it cannot clear a "fire now" request. It keeps the last counter value it handled and fires the impact when the number changes. From then on `impacto.js` counts seconds with the delta time and works out each effect: the ring grows and fades in about 1 s, the fireball swells, the flash peaks almost at once and decays, and the shake fades out quadratically. `meteoro.js` applies the flash to the meteor's light, multiplying its intensity and range so the glow reaches the whole scene.

The red sky lives in `ceu.js`, as a sphere around the scene with a small shader. The height of each pixel on the screen decides whether it has turned red, so the red rises from the bottom edge of the image whatever the camera is looking at. The tower is in front of the sphere and stays a silhouette. The red holds while the scroll stays at the end and goes back down when you scroll up. When fired with I away from the end, it holds `SEGURAR_VERMELHO_TESTE` seconds and goes down.

The tower's contour is a rim light added to its standard material with `onBeforeCompile`. A fresnel term lights the edges that turn away from the camera, and a second term keeps only the edges facing `DIRECAO_SOL`, the direction of the impact. Without that second term almost every surface of the thin beams counted as an edge and the whole tower lit up. The contour peaks with the flash and then follows the red sky, rising and falling with it.

While the scroll is at the end the rock stays hidden and the trail stops emitting. The meteor's light stays on as embers on the ground. The particles have fog turned off: fog paints even black (dead) particles with its color, and once it turned red they showed up as a stain in the sky.

## The meteor's tangents

The first version of `meteoro-otimizado.glb` had a broken `TANGENT` attribute: 3 components instead of the 4 glTF requires, and about half of them zero vectors. With it the normal map made the rock dark. The current file has no `TANGENT`, so three.js computes the tangents in the shader. `meteoro.js` still prints a console warning if a file with that problem comes back.

## Related

- [lab-03](../lab-03/README.md) and [lab-03b-modular](../lab-03b-modular/README.md): the same scroll-driven setup with a sphere
- [Lab-04 effects: glow, trail and impact](../notes/threejs/06-efeitos-lab-04/notes.en.md)
- [Loading and optimizing .glb models](../notes/threejs/05-carregar-glb/notes.en.md)
- [Modular architecture](../notes/threejs/04-arquitetura-modular/notes.en.md)
- [GSAP and ScrollTrigger: tween, timeline, scrub and pin](../notes/gsap/01-scrolltrigger-scrub-pin/notes.en.md)
- [Scene, camera, renderer and the render loop](../notes/threejs/01-scene-camera-renderer-loop/notes.en.md)
- [Setup: npm, importmap and modules](../notes/threejs/02-setup-npm-modulos/notes.en.md)
- [Light, material and shadow](../notes/threejs/03-luz-material-sombra/notes.en.md)
