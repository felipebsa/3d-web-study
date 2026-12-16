# Light, material and shadow

[Português](notes.pt-BR.md)

Date: 2026-12-16. Roadmap: Three.js, level 1, "Meshes, materials and lights" and the shadow part of "Shadows and environment lighting".

## Light

The Standard material calculates color from the light hitting the surface. With no light there is nothing to calculate, so it stays black.

Light types, compared with Blender:

- Ambient: lights everything equally, no direction and no shadow. It is the fill, so the dark side does not go fully black.
- Directional: the Blender Sun. Parallel rays coming from one direction. It is the cheapest one and good for shadows.
- Point: a light bulb, lights in all directions and fades with distance.
- Spot: a cone of light, like a flashlight.

For the ball I use a weak Ambient plus a Directional.

In audiovisual terms, the directional is the key light and the ambient is the fill light. With little ambient the scene is dramatic and dark. With a lot of ambient it loses shadow and drama and feels "childish".

The directional light uses only direction, not distance, like the sun. That is why position (1, 0, 0) and position (3, 0, 0) give the same result: same direction. A Point light would change, because it fades with distance. One caveat: if the directional light is too far away, the shadow can get cut, because its shadow "photo" has a limited size. Position (0, 1, 0) lights fully from above. Position (3, 5, 2) is a three-quarter diagonal, which looks nicer and is the classic cinema angle.

The Standard material has roughness and metalness, similar to Blender's Principled. Old tutorials use light intensity values that give different results in the new version. So I adjust intensity by eye. I am not sure about all the details of that change.

## Shadow

The shadow is not drawn by the code. The renderer calculates it by itself from the light. The switches in the code are only permissions, and they are off by default because shadows are expensive. For a cast shadow to exist, four switches are needed:

1. On the renderer: turn on the shadow map (`shadowMap.enabled`).
2. On the light: `light.castShadow`, which says "this light can generate shadows".
3. On the object that blocks the light (the ball): `ball.castShadow`, which says "this object casts a shadow".
4. On the object where the shadow lands (the floor): `floor.receiveShadow`.

`castShadow` appears in two places with different meanings, on the light and on the object.

There are two kinds of shadow. The own shadow (core shadow) is the dark side of the object itself, where the light does not reach, and it does not depend on any shadow switch. The cast shadow is the one that falls on another surface, and it needs the four switches and a surface to receive it. Without a floor, the ball still has its dark side, but there is no cast shadow.

How it is born: the light "takes a photo" of the scene from its own point of view, depth only, and uses it to know what is in shadow. That is why shadows are expensive, especially on phones: each light with a shadow makes the scene be drawn one more time per frame. Rule: at most one light with a shadow.

With the light on a diagonal, the shadow moves away from the ball when it goes up and comes back together when it hits the floor. This is normal, not a bug. When the shadow edge looks like little stairs, it is the shadow map resolution. A bigger map smooths it, but costs more.

## Bias

Bias fixes a visual bug called shadow acne, which is stripes or noise on surfaces that should be lit. It happens because the surface compares its own depth with the light's "photo" and, due to limited precision, sometimes thinks it is in its own shadow. Bias is a small push on that comparison. Acne is not a mistake in my code, it is a limitation of the technique.

With too much bias the shadow detaches from the object (peter-panning). The sign matters. In my test, with bias +0.05 the ball's shadow disappeared (hypothesis: the whole floor went into shadow, but I did not confirm it by looking at the floor), and with -0.05 I saw no difference. Typical values I know are negative and tiny, around -0.0001 to -0.001, but I am not sure.

With bias 0 I saw no acne at all in my scene. Rule of thumb: I only touch the bias when acne shows up. If stripes appear, I try a small negative value. If the shadow detaches or disappears, the value is too big. If none of that happens, I leave it alone.

Related lab: [lab-02](../../../lab-02/README.md)
