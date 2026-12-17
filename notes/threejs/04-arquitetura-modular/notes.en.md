# Modular architecture

[Português](notes.pt-BR.md)

Date: 2026-12-17. How [lab-03b-modular](../../../lab-03b-modular/README.md) splits the lab-03 code into files, and why.

## The files

Each file takes care of one thing:

- `estado.js`: the shared state (in lab-03b, only `progresso`, from 0 to 1).
- `scroll.js`: the only file that knows GSAP.
- `loop.js`: reads the state, updates the scene and renders.
- `cena.js`, `luzes.js`, `objetos.js`: build the scene, the lights and the objects.
- `main.js`: wires everything together.

The full table is in the [lab-03b README](../../../lab-03b-modular/README.md).

## One-way flow

Data moves in one direction only:

```
scroll -> state -> loop -> scene
```

The scroll never touches the scene directly, and the scene never writes to the state. It is the same path described in "Scroll flow" in [Scene, camera, renderer and the render loop](../01-scene-camera-renderer-loop/notes.en.md), now with each step in its own file.

## Single writer

Single writer means each part of the state has only one file that writes to it. Everyone else only reads. In lab-03b, `scroll.js` writes `progresso` and `loop.js` only reads it.

## Separation of responsibilities, not SOLID

The name for this is separation of responsibilities in modules. SOLID is a set of object-oriented principles, not the name of this architecture.

## Factories or classes

A factory is a function that builds and returns an object. A class plays the same role with `class` and `new`. Both work. The labs use factories because they are simpler.

## Order inside the loop

Update the state and the scene first, then render. The reason is in [Scene, camera, renderer and the render loop](../01-scene-camera-renderer-loop/notes.en.md).

Related lab: [lab-03b-modular](../../../lab-03b-modular/README.md)
