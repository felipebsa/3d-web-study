# GSAP and ScrollTrigger: tween, timeline, scrub and pin

[Português](notes.pt-BR.md)

Date: 2026-12-17. Roadmap: GSAP and scroll, level 1, "Scroll progress and ScrollTrigger". I saw what is here in [lab-03](../../../lab-03/README.md) and [lab-03b-modular](../../../lab-03b-modular/README.md).

## Tween and timeline

A tween is one animation from a point A to a point B (for example, a number going from 0 to 1). A timeline is a sequence of tweens, one after the other.

## ScrollTrigger

ScrollTrigger is the GSAP plugin that ties an animation to the page scroll. Instead of the animation running on its own over time, the scroll position drives it.

### scrub

- `scrub: true`: the animation follows the scroll directly, with no delay.
- `scrub: number`: the number is the time, in seconds, the animation takes to catch up with the scroll. This smooths the movement.

In lab-03 I tried `scrub` 23 and it was too slow: the animation took far too long to catch up with the scroll.

### pin

`pin` holds an element on screen while the scroll continues. In lab-03, without pin, the whole scene scrolled away with the page.

I checked both options (`scrub` with `true` or a number, and `pin`) in the official docs.

Example from lab-03b's `scroll.js`:

```js
gsap.to(estado, {
  progresso: 1,
  ease: 'none',
  scrollTrigger: {
    trigger: '#pagina',
    pin: '#cena',
    scrub: SUAVIZACAO_SCRUB, // 0.5 seconds
  },
});
```

## GSAP draws nothing

GSAP renders nothing. It animates a plain object, the state (in the example above, `estado.progresso`). The three.js loop reads that number every frame and uses it to move the scene. How this is split into files is in [Modular architecture](../../threejs/04-arquitetura-modular/notes.en.md), and the path from the scroll to the scene is in [Scene, camera, renderer and the render loop](../../threejs/01-scene-camera-renderer-loop/notes.en.md).

## To check later

- The GSAP license on client sites.

Related labs: [lab-03](../../../lab-03/README.md), [lab-03b-modular](../../../lab-03b-modular/README.md)
