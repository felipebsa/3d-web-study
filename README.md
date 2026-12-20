# 3D Web Study

[Português](README.pt-BR.md)

I want to build websites with 3D and scroll animation and sell them to local businesses. I use AI to write most of the code, and I don't plan to write all the Three.js and GSAP by hand. But I want to understand it well enough to read what it generates, review it, fix it when it breaks and know why a scene looks good or runs slow. I already know Blender, so I model the pieces myself and use free libraries and AI tools to go faster.

So I'm studying Three.js, scroll animation with GSAP, Blender for the web and performance, from the basics up, focusing on what I need to do that.

This repository is where I keep my notes from that.

## How it's organized

Notes live in `notes/`, split by area: `threejs`, `gsap`, `blender`, `performance` and `real-places`. Each study session has its own numbered folder inside its area, in the order I studied it. A session can cover several topics, and the note separates them with headings. Every folder has the same note in two languages: `.en.md` for English and `.pt-BR.md` for Portuguese. Empty folders with a `.gitkeep` only hold the name of the next topic.

The `examples/` folder is for the things I build while studying. Each project has to end up published and working.

The `assets/` folder only holds the final, optimized `.glb` models used by the examples. Blender files, heavy textures and scans stay out of Git, and [assets/README.md](assets/README.md) explains where they live.

The topics I still want to study are in [ROADMAP.md](ROADMAP.md), as checklists by area and level.

## Projects

| Project | Status |
|---|---|
| [Bouncing ball with scroll](examples/bouncing-ball/README.md) | planned |
| [Woodshop scroll site](examples/woodshop-scroll/README.md) | planned |

## Labs

- [lab-01](./lab-01): spinning cube with scene, camera, renderer and render loop.
- [lab-02](./lab-02): bouncing sphere with light, material and shadow.
- [lab-03](./lab-03): sphere driven by scroll with GSAP and ScrollTrigger.
- [lab-03b-modular](./lab-03b-modular): lab-03 split into modules.
- [lab-04-meteoro-torre](./lab-04-meteoro-torre): meteor falling behind a tower with a particle trail, and an impact that turns the sky red.

## Notes

### Three.js

| # | Topic | English | Português |
|---|---|---|---|
| 01 | Scene, camera, renderer and the render loop | [English](notes/threejs/01-scene-camera-renderer-loop/notes.en.md) | [Português](notes/threejs/01-scene-camera-renderer-loop/notes.pt-BR.md) |
| 02 | Setup: npm, importmap and modules | [English](notes/threejs/02-setup-npm-modulos/notes.en.md) | [Português](notes/threejs/02-setup-npm-modulos/notes.pt-BR.md) |
| 03 | Light, material and shadow | [English](notes/threejs/03-luz-material-sombra/notes.en.md) | [Português](notes/threejs/03-luz-material-sombra/notes.pt-BR.md) |
| 04 | Modular architecture | [English](notes/threejs/04-arquitetura-modular/notes.en.md) | [Português](notes/threejs/04-arquitetura-modular/notes.pt-BR.md) |
| 05 | Loading, using and optimizing .glb models | [English](notes/threejs/05-carregar-glb/notes.en.md) | [Português](notes/threejs/05-carregar-glb/notes.pt-BR.md) |
| 06 | Lab-04 effects: glow, trail and impact | [English](notes/threejs/06-efeitos-lab-04/notes.en.md) | [Português](notes/threejs/06-efeitos-lab-04/notes.pt-BR.md) |

### GSAP and scroll

| # | Topic | English | Português |
|---|---|---|---|
| 01 | GSAP and ScrollTrigger: tween, timeline, scrub and pin | [English](notes/gsap/01-scrolltrigger-scrub-pin/notes.en.md) | [Português](notes/gsap/01-scrolltrigger-scrub-pin/notes.pt-BR.md) |

### Blender for the web

| # | Topic | English | Português |
|---|---|---|---|

### Performance

| # | Topic | English | Português |
|---|---|---|---|

### Real places

| # | Topic | English | Português |
|---|---|---|---|

## How I study

I watch or read something about the topic, write the notes in my own words, and then review them to fix what I got wrong. When I can, I connect the topic to a project I'm building, like the [woodshop scroll site](examples/woodshop-scroll/README.md).

## References

- [Discover three.js](https://discoverthreejs.com), free tutorial series
- [three.js manual](https://threejs.org/manual/)
- [GSAP Learning Center](https://gsap.com/community/learning)
- [Poly Haven](https://polyhaven.com), free CC0 models, textures and HDRIs
- [Kenney](https://kenney.nl) and [Quaternius](https://quaternius.com), free CC0 low poly models
