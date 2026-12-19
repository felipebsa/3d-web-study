# Loading and optimizing .glb models

[Português](notes.pt-BR.md)

Date: 2026-12-17. Roadmap: Three.js, level 2, "Loading a glb model", with a bit of Blender, level 3, "Optimizing a model". Everything here came from [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.md), which uses two models: a meteor and a tower.

## Async loading

`GLTFLoader` loads the `.glb` in the background (asynchronously). That means the next line of code runs before the model arrives. Until it arrives, the model variable stays empty (`null`).

If the loop touches that variable too early, it throws an error.

Two fixes:

1. Start the loop only after loading finishes.
2. Have the loop check, every frame, whether the model exists yet.

The labs use the first one.

## GLTFLoader and the importmap

`GLTFLoader` is not in the main three.js file. It lives in the "addons", so the importmap needs one more entry, for `"three/addons/"`. In lab-04:

```json
"three": "./node_modules/three/build/three.module.js",
"three/addons/": "./node_modules/three/examples/jsm/"
```

The importmap basics are in [Setup: npm, importmap and modules](../02-setup-npm-modulos/notes.en.md).

## The Meshy models

Both models were generated in Meshy and came with no material and no UV:

| Model | Triangles | Size |
|---|---|---|
| Meteor | 101,452 | 1.74 MB |
| Tower | 37,016 | 0.64 MB |

After reducing: the meteor has 6,786 triangles and the tower 10,918.

The meteor kept a normal map, which is fake relief: the craters look deep, but the geometry does not have that detail. It has no color texture, so the orange cracks I wanted do not exist in the file. The options for them are in [Lab-04 effects](../06-efeitos-lab-04/notes.en.md).

## Origin (pivot)

The origin, or pivot, is the point the object rotates around. The tower has its origin at the base, so it stands on the ground. The meteor needs its origin at the center.

## Optimization script

The `optimize.mjs` script uses the gltf-transform tool:

- Tower: no texture, with a plain grey material.
- Meteor: center (moves the origin to the center), flatten, translation baked into the vertices, a 1024x1024 WebP texture and prune.

Result: tower at 0.28 MB and meteor at 0.30 MB. Both come out with Y up (Y-up) and 1 unit tall. The final size in the scene comes from a scale constant in the code.

These models went through gltf-transform, not the Blender exporter. The question about Blender's "+Y Up" option, in [Scene, camera, renderer and the render loop](../01-scene-camera-renderer-loop/notes.en.md), is still open.

The meteor file marks the `EXT_texture_webp` extension as required. three.js `GLTFLoader` reads this extension: I checked the three r187 source, where `GLTFLoader.js` registers the extension.

## Roadmap answers

The three questions of the "Loading a glb model" topic in the [ROADMAP](../../../ROADMAP.md), in my own words.

### What is glTF and why is it the web's format?

- glTF stands for "GL Transmission Format". It transmits 3D over the web in an optimized, light and fast-loading way.
- It stores the mesh, material, animations and the hierarchy of parts.
- `.glb` is the single-file (binary) version.
- It became the web standard because it is compact and browsers and 3D libraries read it well.

### How do I find a part of the model by name?

- In code, with three.js's `getObjectByName` method. I pass the part's name and it returns the part, so I can move only that one (e.g. open a door, pull a drawer).
- The names come from Blender. So it pays to name and separate the parts well before exporting. Without decent names I cannot animate one part at a time.

### What breaks when the model's scale or origin is wrong?

- Wrong scale: the model looks huge, tiny or invisible, or the camera ends up inside it.
- Wrong origin: the model rotates or scales around the wrong point (lab-04 example: the meteor rotated around its base).
- This has consequences with the camera's `near`/`far`: the model can get clipped (not show up) or look odd.

## To check later

- The three.js version used in lab-03b (do not upgrade in lab-04).

Related lab: [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.md)
