# Roadmap

[Português](ROADMAP.pt-BR.md)

The topics I want to study, by area and level. I start with the Three.js basics and the bouncing ball, then GSAP and scroll, then Blender for the web, and real places last. Performance goes alongside everything, because I test on a phone from the first project. The notes do not exist until I study each topic, so there are no links here. When I finish one, I tick it and add the note to the table in the README.

The questions under each topic are what I want to be able to answer in my own words.

## Three.js

### Level 1: basics

- [x] Scene, camera, renderer and the render loop
  - What do the scene, the camera and the renderer each do?
  - What is the render loop and why does the page redraw many times per second?
  - How do I resize the canvas when the window changes?
- [x] Meshes, materials and lights
  - What is a mesh made of?
  - What do roughness and metalness change?
  - What is the difference between ambient, directional and point light?
- [ ] Shadows and environment lighting (shadows done, HDRI pending)
  - [x] Shadows
  - [ ] HDRI pending
  - What do a light, an object and a floor each need to cast and receive a shadow?
  - What is an HDRI and how does it light a scene?
  - Why does an object with no shadow look like it is floating?

### Level 2: intermediate

- [ ] Loading a glb model
  - What is glTF and why is it the format for the web?
  - How do I find a part of the model by its name?
  - What breaks when the scale or the origin of the model is wrong?
- [ ] Animating objects
  - How do I move an object using the time between frames?
  - What makes a bounce look heavy instead of robotic?
  - How do I group objects so they move together?
- [ ] Reviewing AI-generated Three.js
  - Does the scene free what it no longer uses?
  - Does it keep a steady frame rate on a phone?
  - Can I still change it when the client asks for something new?
  - What is on my checklist for reviewing 3D code?

### Level 3: advanced

- [ ] React Three Fiber
  - What does React Three Fiber add to Three.js?
  - When is plain Three.js enough?
  - How do the two fit with a Next.js site?

## GSAP and scroll

### Level 1: basics

- [ ] Scroll progress and ScrollTrigger
  - How does the scroll position become a number from 0 to 1?
  - What do scrub and pin do?
  - What do start and end mean?
- [ ] Timelines and easing
  - What is a timeline and how do I place things on it?
  - How does easing change the feel of a movement?
  - When is CSS enough?

### Level 2: intermediate

- [ ] Scroll controlling the 3D camera
  - How do I connect the scroll progress to the camera position?
  - How do I plan the scroll in sections, with the percentage, the camera and what each piece does?
  - How do I keep the text sections and the canvas in sync?
- [ ] Smooth scroll
  - Why does smooth scroll have to be synced with GSAP and the render loop?
  - What breaks when it is not?

### Level 3: advanced

- [ ] Choreography with several objects
  - How do I move many pieces in one timeline?
  - How does parenting let a piece ride on a moving truck?
  - How do I test one section at a time?

## Blender for the web

### Level 1: basics

- [ ] Modeling simple panels and low poly
  - How do I model a panel as a thin box with the right scale?
  - Which modifiers save the most time, like array, bevel and boolean?
  - How do I name and separate the parts so I can animate them one by one?
- [ ] Exporting a glb
  - Which export settings matter for the web?
  - How do I check that names, scale and origin survived the export?

### Level 2: intermediate

- [ ] UVs, textures and baked light
  - What is a UV map?
  - What does baking do and what can not be baked on moving parts?
  - What texture size is enough?
- [ ] Libraries and AI as a starting point
  - Which libraries are free for commercial use and how do I check a license?
  - What do I fix in a Meshy model before using it?
  - How do I mix pieces from different sources and keep one style?

### Level 3: advanced

- [ ] Optimizing a model
  - How do I reduce polygons and texture size without ruining the look?
  - How do I compress a glb?
  - What is a good size for a model on a client's page?

## Performance

### Level 1: basics

- [ ] Performance budget for 3D
  - How heavy can the model and its textures be on a client's page?
  - How do I measure frame rate and load time?
  - How do I load the 3D only when it is needed?

### Level 2: intermediate

- [ ] Mobile and fallbacks
  - How do I test on a weak phone?
  - What is the fallback when the device cannot render the scene?
  - How do I respect the reduced motion setting?
- [ ] 3D and SEO
  - How does heavy 3D affect loading and search ranking?
  - Which content stays in plain HTML so a search engine can read it?

## Real places

### Level 2: intermediate

- [ ] Scanning a real place
  - How do I capture a place with a phone?
  - How big are the files and how do I make them load on a phone?
  - What are the limits of the free plans of the capture apps?
- [ ] Google Photorealistic 3D Tiles
  - What does it show and how is the use charged?
  - What attribution is required on the page?
  - Whose API key is used when the site is for a client?

### Level 3: advanced

- [ ] Stylized versions of a real place
  - How do I turn a place into a simple low poly scene in Blender?
  - Which details are worth keeping so people recognize the place?
  - When is this better than a scan?

## To check later

- The sign and the typical range of bias values.
- Whether with +0.05 the whole floor really went into shadow.
- How light intensities changed in the new three.js version.
- Whether `^` accepts only 0.187.x for versions starting with 0.
- In which version three.js dropped the global `THREE` file (I think near 160).
- The "+Y Up" option in the Blender exporter.
- The limit of 2 on pixel ratio.
- Whether three.js `GLTFLoader` reads `EXT_texture_webp`.
- The three.js version used in lab-03b (do not upgrade in lab-04).
- The GSAP license on client sites.
