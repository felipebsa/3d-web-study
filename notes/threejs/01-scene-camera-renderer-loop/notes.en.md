# Scene, camera, renderer and the render loop

[Português](notes.pt-BR.md)

Date: 2026-12-15. Roadmap: Three.js, level 1, "Scene, camera, renderer and the render loop". Along the way I also touched meshes, coordinates, hierarchy and delta time, which have their own sections below.

## Big picture

Think of a film set. The scene is the set, the camera is where I film from, the renderer develops the image on the screen, and the loop repeats this many times per second to make an animation. Without the loop, the renderer takes only one photo.

## Scene

The scene is the world, a container. Everything I want to see (objects, lights) has to be added to it. If I create an object and forget to add it, it exists in memory but never shows up. The scene holds the objects, the renderer does not.

Creating the geometry, the material and the mesh does not put anything in the scene. What connects the object to the scene is a separate line, `scene.add`.

## Camera

The camera is the point of view: where I look at the scene from, and where I look. I use `PerspectiveCamera` because it imitates the eye. Things far away look smaller, which gives the feeling of depth.

It has four numbers:

- `fov`: field of view, how wide the camera opens.
- `aspect`: width divided by height. If it is wrong, the image looks stretched or too thin.
- `near`: the minimum distance it can see.
- `far`: the maximum distance it can see. Anything outside the range disappears.

If the camera and the object both start at 0, 0, 0, the camera is inside the object and I see nothing. I need to move the camera back.

## Renderer and canvas

The renderer (`WebGLRenderer`) receives the scene and the camera and gives back an image. The image appears in a canvas. The heavy math runs on the graphics card (GPU), through WebGL.

The canvas is an HTML element, the `<canvas>` tag: a blank rectangle inside the page where code can draw pixel by pixel. It is unrelated to the canvas in slide apps. The renderer creates it, but I have to put it inside the page, or it does not show up.

I set two things on the renderer: the canvas size and the pixel ratio. On phones, a high density screen makes the image sharper but heavier, so the ratio is usually capped at 2 (to check, see the end).

## Render loop

The renderer takes one photo per call. For animation, I call it again every frame, about 60 times per second. The browser has `requestAnimationFrame` for this, and three.js has `setAnimationLoop` as a shortcut.

Each turn of the loop goes in this order: update the state first (move the ball, read the scroll), then render. The other way around, the photo shows the state from the previous frame, so the image is always one frame behind.

Updating without rendering: the change happens but I do not see it. Rendering without updating: I see the same photo forever.

## Resize

When the window changes size, or the phone rotates, the fix does not happen inside the loop. It happens when the window reports the new size. The listener does three things: updates the camera `aspect` (width divided by height), updates the renderer size, and tells the camera to recalculate its projection (`updateProjectionMatrix`). If I forget, the image looks stretched or blurry.

The `projectionMatrix` is a table of math the camera uses to turn a 3D point in the world into a 2D point on the screen, using `fov`, `aspect`, `near` and `far`. If the `aspect` changes, the table is stale and must be recalculated.

## Mesh: geometry and material

A visible object (mesh) has two parts. The geometry is the physical shape, like the mesh in Blender. The material is the look: color, shine, and there are ready-made types (a basic one, a metallic one, and so on). Some materials depend on light and look black without it. 

The cube from the first lab, with the Standard material and no light at all, came out black, as expected. The Basic material ignores light, so it shows a flat color with no shading. Both accept a color (I used hexadecimal with my palette: cream for the background and olive green for the object). Standard is the one that depends on light, and it is the one we will use for the rest of the project. More in [Light, material and shadow](../03-luz-material-sombra/notes.en.md).

## Coordinates and Blender

In three.js, x is horizontal, y is vertical (up) and z is depth. In Blender, the up axis is z, so an imported model can show up lying down or backwards.

My fix is to export from Blender as `.glb` instead of `.obj`, because `.glb` already converts to the right axis. When exporting, I should check that the "+Y Up" option is on. I think it is on by default, but I have not confirmed it.

## Hierarchy (parent and child)

It works like parenting in Blender (Ctrl+P). In three.js I group objects: when I move the parent, the children move with it. A child's position is measured from the parent, not from the world. I still create each piece, but I group them under one parent and move only that. This will be useful for the carpentry cabinet, which has several panels moving as one piece.

## Delta time

If I move the ball "one step per frame", on a 120 Hz screen it moves twice as fast as on a 60 Hz one. This is a subtle bug. The fix is to move by time: measure how long passed since the previous frame (delta time) and multiply the speed by it. three.js has `Timer` to measure this. It has an `update` method that must be called every frame, and `getDelta` returns the time in seconds. Milliseconds are only the timestamp that goes into `update`. Movement speed depends on that delta and not on fps.

`Clock` has been marked as deprecated since version r183, with a warning to use `Timer` (I checked it in the source of version 0.187.0).

When the animation runs faster on one device than on another, the first suspect is missing delta time.

## Scroll flow

Scroll does not move the ball directly. The path is:

1. The user scrolls the page.
2. The page updates a variable.
3. The loop reads that variable every frame.
4. The loop changes the ball position.
5. The renderer renders.

The part that stores the value and the part that uses it are separate roles. The renderer stores none of this, it only draws. Later, GSAP will handle the step of updating the variable smoothly.

## Black screen checklist

When the screen is black, check in this order:

1. Was the object added to the scene?
2. Is something calling render every frame?
3. Is the camera far from the object, and not at 0, 0, 0 together with it?

After that, if the object shows up but is black, the material needs light. If the image is stretched, check `aspect` and the resize.

## What comes next

Suggested order:

1. Light, material and shadow. The lights are similar to Blender's (the Sun becomes a directional light). Shadows in three.js have to be turned on on purpose and are heavy on phones.
2. Import my own `.glb` model. Done in lab-04, see [Loading and optimizing .glb models](../05-carregar-glb/notes.en.md).
3. Performance and optimization.

The goal is not to memorize this flow. It is to understand enough to review, test and fix AI-generated code.

## To check later

- The "+Y Up" option in the Blender exporter.
- The limit of 2 on pixel ratio.
- Which three.js version the Discover three.js book uses, compared to the version in my project.
- Whether the default no-light behavior (flat color) described in an old web.dev article is still the same today.

Related lab: [lab-01](../../../lab-01/README.md)
