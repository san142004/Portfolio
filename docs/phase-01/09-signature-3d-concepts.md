# 09 — Signature 3D concepts

## What the scene should prove

One interactive artifact should show that Sanchit can make an unusual browser experience feel responsive, legible, and intentional. The most useful evidence is the relationship between a predictable gesture and a visible change in a material or silhouette. Keep work, services, and contact available in ordinary page content. The hospitality case study can explain how these same interaction principles help a guest explore a room.

## Five original concepts

### 1. Machined Fold · recommended

A satin-chrome strip turns through two offset bends and reconnects as a single asymmetric form. Fine machining lines catch light along the outer bend and disappear on inner faces. The continuous surface suggests craft across the spectrum from polished websites to production interfaces. It can also suggest the two strokes of an SP monogram without representing either letter literally.

- **Interaction.** A small look-around follows a fine pointer inside the artwork. A deliberate horizontal drag on touch rotates the object within its panel. Release returns gradually to its resting pose. A same-size button chooses a still view. If scroll response survives prototype testing, a short, bounded camera shift reveals the back edge during the first exit from the hero and reverses on the way back.
- **Light and material.** Soft white rectangular reflections, cool graphite shadows, and a trace of the brand accent in a rim or reflection. Keep the broad front faces satin so the highlights read at phone size. Use an inexpensive environment map or baked reflection treatment. High-frequency ribs should survive at normal density without shimmering when the form moves.
- **Feasibility.** High. A single indexed mesh or artist-approved glTF, one primary opaque material, one camera, and a low-resolution environment keep scope bounded. A custom shader is optional. At smaller sizes, use fewer subdivisions, lower render resolution, and no autoplay. A pre-rendered three-quarter view keeps the same silhouette and crop when reduced motion or device capabilities call for it. [Three.js geometry and material documentation](https://threejs.org/docs/) · [WebGL performance guidance](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)

### 2. Alignment Study

Three nested angular profiles pass through a recognizable aperture when viewed head-on. Other angles reveal how the independent layers form one mark. The idea connects reusable components to a coherent finished interface.

- **Interaction.** Fine pointer offsets the view and reveals depth. A labeled Align control toggles between a separated arrangement and the registered form. Limited scroll can ease the profiles together once within the hero. Users can reverse the state with the same control.
- **Light and material.** Anodized charcoal plates and brushed silver edges with pale lime light visible between layers. A large soft key light distinguishes front and rear pieces through changes in tone.
- **Feasibility.** High with a small set of opaque extrusions and transform animation. Mobile gets a tap-triggered two-pose treatment on capable devices or the aligned still. The main design risk is resemblance to a product demo if the pieces look like a hardware enclosure. [Three.js examples](https://threejs.org/examples/)

### 3. Section Model

An abstract architectural cutaway shows two connected spaces in a floating volume. One route through the rooms reads at a glance. It connects the interaction directly to the 360-degree hospitality evidence and makes spatial interface design tangible.

- **Interaction.** Pointer movement or a touch drag lightly changes the viewing angle. A labeled Room view toggle opens the cutaway through a short transform. A scroll transition could settle the model in the cutaway state just before the hospitality project appears in the page. Case-study links remain HTML.
- **Light and material.** Chalk plaster, dark stone, tinted silvery metal, a warm floor bounce, and a cool studio rim. Baked lighting can preserve the soft look at a lower real-time cost.
- **Feasibility.** Medium. Mesh optimization, lighting assets, and a meaningful touch interaction add scope. Use a simplified two-room silhouette on smaller screens. Use a static axonometric render with the same visible rooms for reduced motion and unsupported WebGL. Give it an abstract shape so it cannot be mistaken for an image of the real hotel. [Brice Deguigne’s account of baked lighting](https://tympanus.net/codrops/2026/11/25/brice-deguigne-3d-portfolio/)

### 4. Signal Weave

A set of short, bright filaments traces a diagonal woven surface, with the pattern becoming clearer near its edges. The weave connects broad systems such as CRM flows to individual decisions and interactions.

- **Interaction.** Pointer movement bends nearby strands by a small amount and a slow recovery makes the effect visible. Scroll can alter the broad angle of the weave without scattering particles or moving the document. Touch gets a single manual tilt state and can scroll through normally.
- **Light and material.** Matte graphite board, thin off-white fibers, a sparse blue or lime edge. Keep most strands opaque and avoid bloom across the whole panel.
- **Feasibility.** Medium. Instancing or batched geometry can limit draw calls. Excess strand count, overdraw, busy motion, and low mobile contrast are the main risks. Build a sparser phone preset and use a high-contrast still crop if the pattern gets lost. [Three.js examples](https://threejs.org/examples/) · [WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)

### 5. Letterpress SP

An S and P are built from two rounded slabs, legible in the canonical pose and visibly separate at oblique angles. Their alignment creates a compact monogram that can appear in concept graphics and as a still ident.

- **Interaction.** A fine pointer tilts the object a few degrees. A keyboard and touch operable view control turns between the face and the edge. On scroll it can settle to the front pose on the way to the work. Sanchit's plain-text name stays independently readable.
- **Light and material.** Satin silver face, blackened metal bevels, and one restrained amber or cool neutral reflection. The accents come from lighting and can stay consistent across print and screen imagery.
- **Feasibility.** High with prebuilt outlined extrusions. A front-facing still is compact and easy to crop. The risk is a generic floating logo unless the profiles are distinctive. It becomes more valuable after the wordmark and monogram have been approved. [Three.js shape and extrusion documentation](https://threejs.org/docs/)

## Recommendation and decision gates

Explore Machined Fold first because it offers an ownable silhouette and shows progressive enhancement without requiring a room-scale experience or a particular monogram. Keep Alignment Study as the lower-complexity alternative if the fold reads like an anonymous torus. Keep Section Model as a later case-study experiment if the original hospitality imagery is approved and a clear interaction is demonstrated.

Before a later implementation is approved, compare a desktop still, a crop around 320–390 CSS pixels, and a low-density silhouette. During a later prototype, observe whether the visitor sees the role, finds the work, and understands the gesture without instruction. If motion obscures the object or warms the device unnecessarily, simplify the lighting and geometry, drop scroll response, and use the still by default on that device tier. These are design proposals. The renderer and assets have not been tested in Phase 01.
