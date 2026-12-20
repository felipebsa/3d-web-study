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

## Explaining it two ways

From here down each topic has two versions. The "with an analogy" one is for understanding it and explaining it to a beginner. The "technical version" is for explaining it with the right vocabulary.

### glTF and GLB, more details

The basics are in "What is glTF and why is it the web's format?", above. Only what was missing goes here.

- With an analogy: glTF is the "JPEG of 3D" for the web, a format made to transmit 3D lightly and load fast. `.glb` is like a zip that comes with everything inside (mesh, material, animations and the hierarchy of parts).
- Technical version: glTF ("GL Transmission Format", Khronos) stores geometry, PBR materials, animations and the node hierarchy. `.gltf` splits this into several files (JSON, `.bin` and images) and `.glb` packs everything into one binary.

### Loading: load and loadAsync

Since loading is asynchronous (see "Async loading"), there are two ways to be told when the model arrives.

- With an analogy: loading is like ordering a pizza. You place the order and carry on, the pizza arrives later. That is why `load` does not return the model right away. You can leave a phone number for it to call (callback) or get a voucher you redeem when it arrives (Promise with `await`).
- Technical version:
  - Loading uses `fetch`, so it needs a local server. It does not work by opening the HTML from disk.
  - `loader.load(url, onLoad, onProgress, onError)` is the callback style. `onProgress` receives a `ProgressEvent`. `total` can be 0 if the server does not report the size, so a percentage bar sometimes does not work (not tested yet, see the end of the note).
  - `loader.loadAsync(url)` returns a Promise. With `await` the code reads top to bottom and errors go to a `try/catch`.
  - Only the writing style changes. The loader and the result are the same. It is not about file size: nested callbacks get hard to read, and `await` fixes that. You can load several in sequence, or at the same time with `Promise.all`.

Callback version:

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const carregador = new GLTFLoader();
carregador.load(
  './assets/torre.glb',
  (gltf) => { scene.add(gltf.scene); },          // chegou
  (progresso) => { console.log(progresso.loaded, progresso.total); },
  (erro) => { console.error(erro); }
);
```

`async`/`await` version:

```js
async function carregarTorre() {
  const gltf = await carregador.loadAsync('./assets/torre.glb');
  scene.add(gltf.scene);
}
```

### Several models, one loading

- With an analogy: like a courier bringing several packages. Instead of announcing each one, a manager counts "2 of 3 arrived" and says when everything is here.
- Technical version: `THREE.LoadingManager` is passed to the `GLTFLoader` constructor (`new GLTFLoader(manager)`) and counts everything the loaders request. `onProgress(url, itemsLoaded, itemsTotal)` feeds a loading bar and `onLoad` fires when everything has finished.

```js
const gerente = new THREE.LoadingManager();
gerente.onProgress = (url, feitos, total) => { barra.style.width = `${(feitos / total) * 100}%`; };
gerente.onLoad = () => { /* tudo chegou: some o loading */ };
const carregador = new GLTFLoader(gerente);
```

### The lab-04 pattern: group first, model later

This pattern is in [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.md). It is an alternative to the two fixes in "Async loading": it neither waits for loading before starting the loop nor checks for `null` every frame.

- With an analogy: it is a picture frame. You hang the empty frame on the wall first and the photo goes in when it arrives from the lab. Whoever moves the frame (moves, rotates) does not need to know whether the photo has arrived. In lab-04 the group is the frame, the model is the photo, and the loop only touches the frame.
- Technical version:
  - The group (`THREE.Group`) is created and added to the scene synchronously. The loop transforms the group from the first frame (position, rotation). When `loadAsync` resolves, `gltf.scene` is added as a child of the group and inherits its transforms.
  - Advantages: the loop never checks for `null`, the page does not wait for the download, and the group's children (like the meteor's `PointLight`, see [Lab-04 effects](../06-efeitos-lab-04/notes.en.md)) already work before the model shows up.
  - Alternative: wait for everything to load before starting the loop. Simpler, but the user sees an empty screen while waiting and a loading screen is needed.
  - Cost: the model "pops in" when it arrives. On a client site a loading screen or a fade-in is worth having so this does not look like a bug.

```js
export const torre = new THREE.Group();            // já existe na cena
export async function carregarTorre() {
  const gltf = await carregador.loadAsync('./assets/torre-otimizada.glb');
  torre.add(gltf.scene);                           // entra quando chegar
}
```

### What the result contains

- With an analogy: the result is a box of parts. The main piece (`gltf.scene`) comes with the animations and cameras that came from Blender, if they exist.
- Technical version:
  - `gltf.scene`: the main `THREE.Group`, what you use almost every time.
  - `gltf.scenes`: all scenes in the file.
  - `gltf.animations`: list of `AnimationClip`, played with an `AnimationMixer`.
  - `gltf.cameras`: cameras from the file.
  - `gltf.asset`: metadata.

### Working with parts: getObjectByName and traverse

`getObjectByName` already shows up in "How do I find a part of the model by name?". Here come `traverse` and both versions.

- With an analogy: `getObjectByName` is asking for a part by name from a labeled drawer ("porta_esquerda"). The names come from Blender, so it pays to name parts well before exporting. `traverse` is running your hand through every drawer, one by one, including the ones inside other drawers.
- Technical version:
  - `getObjectByName(name)` returns the first object in the hierarchy with that name. It lets you animate a single part.
  - `traverse(callback)` visits the object and all its descendants recursively (children, grandchildren, great-grandchildren). Inside it, `part.isMesh` filters what is a mesh (geometry + material), leaving out groups, lights and cameras. Typical use: turning on `castShadow` and `receiveShadow` for every mesh of the model.

```js
const porta = gltf.scene.getObjectByName('porta_esquerda');
porta.rotation.y = Math.PI / 2;

gltf.scene.traverse((peca) => {
  if (peca.isMesh) {
    peca.castShadow = true;
    peca.receiveShadow = true;
  }
});
```

### Wrong scale and origin, in other words

The consequences are already in "What breaks when the model's scale or origin is wrong?" and the pipeline is in "Optimization script". The two versions go here.

- With an analogy: a wrong scale is ordering a table and receiving a dollhouse one (or a building). A wrong origin is turning a door around its middle instead of its hinges.
- Technical version:
  - Wrong scale: if the model falls outside the camera's `near`/`far` range, it gets clipped.
  - Wrong origin (pivot): the object rotates and scales around the wrong point. Fix it in Blender or by normalizing the model in the pipeline.
  - In the lab-04 pipeline, `optimize.mjs` (gltf-transform) leaves both models 1 unit tall, and the final size comes from a scale constant in code.

### Other formats and compression

- `.gltf` (separate files) uses the same loader. `.fbx` and `.obj` have their own loaders, but the web standard is glTF.
- `DRACOLoader` and `MeshoptDecoder` (attached to the `GLTFLoader` with `setDRACOLoader` and `setMeshoptDecoder`) compress geometry. `KTX2Loader` is for compressed textures.

## To check later

- The three.js version used in lab-03b (do not upgrade in lab-04).
- Configuration details for `DRACOLoader`, `MeshoptDecoder` and `KTX2Loader` (decoder path, etc.): check the three.js docs before using or teaching them.
- Whether the `load` progress really reports a `total` of 0 on servers without `Content-Length`. The behavior is described but not tested.

Related lab: [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.md)
