# Lab-04 effects: glow, trail and impact

[Português](notes.pt-BR.md)

Date: 2026-12-17. The effects in [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.md): a meteor falls toward a tower as the page scrolls. How the models were loaded and optimized is in [Loading and optimizing .glb models](../05-carregar-glb/notes.en.md).

## Lab phases

1. Scene, meteor and light.
2. Trail.
3. Impact.

Test keys: R resets and I fires the impact.

## Glow made in code

The meteor has no color texture, so the glow comes from code:

- An orange emissive color on the material (emissive is the color the material shows even with no light hitting it).
- An orange `PointLight` parented to the meteor, with no shadow. Because it is a child, it moves with the meteor (parent and child hierarchy is in [Scene, camera, renderer and the render loop](../01-scene-camera-renderer-loop/notes.en.md)).

The dark tower against that light becomes a silhouette.

The meteor light has no shadow, which follows the rule of at most one light with a shadow from [Light, material and shadow](../03-luz-material-sombra/notes.en.md).

## Trail

The trail uses `THREE.Points` with additive blending. The particles come from a pool: a fixed number of particles that get reused, so no objects are created or destroyed every frame.

## Path by scroll, impact by time

- The meteor path depends on the scroll: its position is a function of `progress`.
- The impact depends on time: it uses delta time in seconds (explained in [Scene, camera, renderer and the render loop](../01-scene-camera-renderer-loop/notes.en.md)). It fires once, when `progress` crosses the end point.

### Trigger flag

A flag is a yes or no variable. Without it, the impact would restart every frame while `progress` sits at the end. The flag records that the impact already fired, and resets when `progress` goes back below the threshold.

## Impact

- A shockwave ring.
- Sparks with gravity, also from a pool.
- A flash on the light.
- A short camera shake that dies down.

The tower is not destroyed in this lab.

## Pixel ratio

The pixel ratio is capped at 2. That value is still to be checked (see the end, and [Scene, camera, renderer and the render loop](../01-scene-camera-renderer-loop/notes.en.md)).

## Ideas for later

- Tower destruction: a cheap trick, a baked animation from Blender, or real-time physics (the last one is not recommended).
- Orange cracks on the meteor: a Meshy texture, painting in Blender, or emissive, light and particles in code.
- Sun glint and lens flare: leave for the end.

## Claude and Claude Code difficulties with three.js and GSAP

What tends to go wrong:

- It has no visual feedback, it cannot see the screen.
- Library versions change.
- Spatial numbers (positions, distances).
- Model axis, scale and pivot.
- Mobile performance.
- Shaders.
- Black screens with no error.

How to reduce this: give the versions, the structure and the limits, send screenshots and console output, and ask for small steps.

## To check later

- The value 2 for the pixel ratio cap.
- The shadow bias sign and range, and light intensities in the new three.js version. These are already pending in [Light, material and shadow](../03-luz-material-sombra/notes.en.md) and the [ROADMAP](../../../ROADMAP.md).

Related lab: [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.md)
