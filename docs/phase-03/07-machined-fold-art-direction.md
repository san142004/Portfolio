# 07 · Machined Fold art direction

## Selected geometry

**Folded Precision.** Use a single constant-width metal strip. Its side profile rises from a short lower landing into a long diagonal face and then turns into a short upper landing. Two generous, continuous bend radii join the three spans. Both ends are cut square, visibly open and separated. This silhouette reads as formed metal even at phone size and gives a short camera movement enough contrast to reveal the geometry.

![Folded Precision, canonical three-quarter concept render](assets/sculpture/folded-precision-origin-v1.png)

## Four visual concepts

| Concept | Material and shape | Design judgment |
|---|---|---|
| [Folded Precision](assets/sculpture/folded-precision-origin-v1.png) | Constant section, face with directional satin brushing, square ends, polished edge with a small green reflection. | Selected. Open profile survives a reduced crop and has clear physical landmarks for an authored mesh. |
| [Liquid Engineering](assets/sculpture/liquid-engineering-v1.png) | Controlled outer folds around a highly polished liquid-like inner surface. | Striking surface study. Curved highlights compete for attention, and the bright interior would put more pressure on geometry, lighting and compression. |
| [Architectural Fold](assets/sculpture/architectural-fold-v1.png) | Long thin planes, open negative space, separated levels like a pair of cantilevers. | Precise and legible in landscape. Pronounced horizontal spans demand more edge clearance and weaker crop freedom on mobile. |
| [Transformative Geometry](assets/sculpture/transformative-geometry-v1.png) | Compact concertina-like silver form with a larger bend in the profile. | Looks more animated at rest. A different state can hide one or both ends, weakening the signature profile. The selected design can demonstrate depth with smaller pose changes. |

## Image and lighting references

| Review asset | Purpose |
|---|---|
| [Three-quarter canonical](assets/sculpture/folded-precision-origin-v1.png) | Overall silhouette, dimensions relative to the central plane, opposite side treatment and bevel width. |
| [Near-front](assets/sculpture/machined-fold-front-v1.png) and [near-side](assets/sculpture/machined-fold-side-v1.png) | Two additional references for apparent proportion and separation between end planes. Use the canonical view to resolve any generated-view disagreement. |
| [Material detail](assets/sculpture/machined-fold-material-v1.png) | Longitudinal brushing, softened key on the bend and a crisp edge. |
| [Wide still](assets/hero/machined-fold-wide-v1.png) | Right-weighted desktop hero art. Keep the entire sculpture in the art area and preserve a quiet left field for composition. |
| [Portrait still](assets/mobile/machined-fold-mobile-v1.png) | Mobile and reduced-motion default artwork. Art follows the message and both hero actions. |
| [Alpha cutout](assets/sculpture/machined-fold-isolated-v1.png) | Compositing reference for smaller art panels. Transparency verified. |

The broad neutral key is above and left of camera, with soft gray fill in darker spans. A tiny olive-to-lime reflection on the near bevel ties the metal to the site accent. In the chosen art, the metal is opaque. The light treatment should read as a single reflective object with enough darkness between planes to recover the shape.

Use a three-quarter camera that shows both end faces and the large central one. Begin around a 45–55 mm equivalent for a restrained perspective. Keep the silhouette in the visual rail, the controls separate, and the left headline and enquiry action on the base page surface. The selected render set shares the same supplied origin. These are directionally consistent conceptual views with small generated differences, so use the canonical image and the written profile as the modeling authority.

## Future modeling direction

- **Procedural route.** Define one longitudinal planar profile with three straight runs and two tangential radiused joins. Extrude across the width and preserve constant thickness with an offset shell. Keep a very small bevel and square end faces. Author UVs deliberately so the grain follows the length of the strip. A single component makes lighting and pose changes cheap to test.
- **Blender route.** Model the same side profile, extrude across width, and use bevels and weighted normals to preserve the flat faces. Test the primary three-quarter camera before exporting; match the image layout instead of matching every mark in the AI render. Export one scaled glTF or GLB only after the object meets the silhouette and file-budget checks.
- **Material starting point.** Try a fully metallic satin face with roughness about 0.28–0.40 and a narrower smoother bevel around 0.16–0.24. Use a compact neutral studio environment. The desired highlight direction can begin with mapped or baked detail. Introduce an optional shader only if ordinary material controls fail to match the approved appearance.
- **Interaction.** Keep the mesh stable. Use a modest local rigid pose change to show the near bevel and a limited light or environment change if warranted. Preserve the complete still when motion or WebGL is disabled. Avoid heavy real-time reflection, continuous idle work, and whole-page camera behavior.

[Phase 01 sculpture direction](../phase-01/09-signature-3d-concepts.md) · [Phase 02 motion mapping](../phase-02/14-animation-and-content-mapping.md) · [Asset manifest and original prompts](assets/machined-fold-manifest.md)

## Motion storyboard

![Eight-panel Machined Fold motion storyboard](storyboards/machined-fold-motion-board-v1.png)

Read left to right across both rows. The quiet frame before the final static alternative intentionally leaves the art out of view as the page returns to project and contact content. [Storyboard notes](storyboards/README.md)
