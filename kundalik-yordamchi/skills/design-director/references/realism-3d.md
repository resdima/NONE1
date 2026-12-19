# Making Three.js look made, not assembled

Toy look comes from: flat lighting, no environment reflections, hard primitive edges, uniform colours, wrong colour management, wide-angle cameras, and empty white voids. Fix each.

## Libraries: modern Three.js as ES modules (preferred, checked December 2026)
```html
<script type="importmap">{"imports":{
  "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.min.js",
  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"}}</script>
<script type="module">
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
// ... scene code; GSAP/Lenis stay classic <script> tags and are reached as window.gsap
</script>
```
Import only what the page uses. Pin a release at least two weeks old and check the URLs return 200 before relying on a newer one.

**One path (0.13.0):** the website-animation template and starters use Three.js 0.187 ES modules from jsDelivr (import map). Old r128 UMD code (the global `THREE` build, `examples/js/` addons, `outputEncoding`, `physicallyCorrectLights`) is not used any more; when porting old code, multiply legacy light intensities by `Math.PI` (physical units since r155) and set texture `colorSpace = THREE.SRGBColorSpace` for colour maps.

## Renderer and colour (modern)
```js
const R = new THREE.WebGLRenderer({ antialias: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.toneMapping = THREE.ACESFilmicToneMapping;   // or THREE.AgXToneMapping for softer highlights
R.toneMappingExposure = 1.0;
// outputColorSpace is sRGB and colour management is on by default: hex colours are converted for you
```
Lights use physical units by default: a directional key light needs intensity around 2-4, point lights much more (candela) with `decay: 2`; if a scene from an old example looks dark, raise intensities rather than switching models.

**With post-processing** end the chain with `OutputPass` (it applies tone mapping and sRGB conversion); without it the composer output looks washed out or too dark. For night scenes made only of unlit lights (MeshBasicMaterial, additive points), `toneMapping = THREE.NoToneMapping` keeps colours exactly as authored.

## Light
- Environment: `scene.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture;` gives soft, believable reflections on metal and glass.
- One key light (directional, warm or cold by story) with soft shadows (`PCFSoftShadowMap`, mapSize 2048, small negative bias), plus the environment as fill. Avoid flat hemisphere-only lighting.
- Night scenes: emissive materials + bloom carry the light; keep ambient very low so glows read.

## Materials and geometry
- `MeshStandardMaterial` / `MeshPhysicalMaterial` with real values: metals metalness 0.8-1, roughness 0.25-0.5; concrete roughness 0.9; water/glass with low roughness and `transmission` or high env reflections.
- Add surface variation: slight colour noise via vertex colours, or a small generated canvas texture for roughness.
- Bevel boxes with `RoundedBoxGeometry(w, h, d, 4, radius)`. Hard 90° edges are the strongest toy signal.
- Detail density: real objects have many small parts (bolts, insulator stacks, cable sag, railings). Add instanced detail with `InstancedMesh`.
- Ground: never an endless flat white plane. Use a large disc that fades into fog, a subtle grid, terrain from noise, or a studio cyclorama curve.

## Procedural metal and the first frame (tested on a code-built knife)
- A plain `metalness 1` surface reads as a flat grey slab (Imagery 5). Add a brushed `roughnessMap` from a canvas of thin streaks along the length (2,000+ hair lines, low contrast), vertex-colour bands for the polished bevel and a darker grind line, and an exposure near 0.9 so the steel does not blow out to white.
- Parts that meet (a ferrule, a joint) are lathed profiles with a taper and a bead, not flat cylinders: a disc reads as a washer.
- The first paint is a rendered still of the same scene (WebP, `fetchpriority="high"`, `srcset`), captured once from the live renderer with the overlays hidden; live 3D replaces it after the first interaction. A silhouette poster scored as a static screen.
- Long objects: fit overview stops by the horizontal field of view (`fit = halfLength / tan(hfov / 2)`), or a phone crops both ends.

## Camera
- Product and object shots: narrow FOV (20-30°) from further away. Wide FOV close up looks like a toy.
- Move on eased spline paths (`CatmullRomCurve3` for position and target), never linear jumps.
- Depth: fog matched to the background, optional subtle depth of field (BokehPass) only on hero shots.

## Post-processing
```js
// also import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js" and { VignetteShader } from "three/addons/shaders/VignetteShader.js"
const composer = new EffectComposer(R);
composer.addPass(new RenderPass(scene, cam));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), 0.8 /*strength*/, 0.4 /*radius*/, 0.85 /*threshold*/));
const vig = new ShaderPass(VignetteShader); vig.uniforms.darkness.value = 1.1; composer.addPass(vig);
composer.addPass(new OutputPass());   // always last
// render with composer.render() and call composer.setSize on resize
```
Bloom only for things that emit light (power lines, cities, screens). Keep strength low on light pages.

## Night scenes made of light (worked pattern)
- Land: thin extruded country shapes in near-black `MeshBasicMaterial`, borders as faint `EdgesGeometry` lines, a darker sea plane; rivers as thin tubes in a muted blue.
- Cities: one `THREE.Points` cloud with a small custom shader: per-point `size`, `base` brightness, `tint` and a `grp` id, additive blending, `depthWrite:false`, soft round falloff in the fragment shader, size attenuated by distance. Each city = a few bright cores + 30-350 sprawl points with gaussian spread; keep random background points few and very dim or they read as stars.
- Story control: a uniform per group (for example which supply line feeds which cities) so scroll can brighten or dim whole regions.
- Lines of light: a thin warm core tube (radius ~0.2) plus a wide additive halo tube at ~0.12 opacity; reveal with `setDrawRange`; small bright spheres travelling along the curve.
- Bloom: strength 0.8-0.9, radius ~0.5, threshold ~0.2 so only lights glow; vignette darkness ~1.2.
- Label the map as an illustration when lights are not measured data.

## When to stop using 3D primitives
If the subject needs real-world objects to look real (people, vehicles, buildings with character, landscapes), use ai-media images or video, or the user's footage, as layers or textures, and keep Three.js for light, data, lines and camera movement.

## Performance
Cap pixel ratio at 2 (1.5 on phones), instance repeated parts, render only when the scene is visible, keep under ~150k triangles, and test on the phone width.
