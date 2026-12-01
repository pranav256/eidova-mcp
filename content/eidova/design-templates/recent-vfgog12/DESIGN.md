# Eidova Magnetic Field

A dark article layout with navigation tags that respond to a simulated magnetic field.

## Design direction

- Palette: #090a0c, #f1f1f2, #121821, #a9c9ff, #151619, #ccc, #e7e8eb, #121316
- Typography: families: System/browser defaults; no local font files are required.; scale: 14 explicit font-size rules; samples: 21px, 17px, 25px, clamp(44px,7vw,74px).
- Spacing and composition: The page contains 1 semantic section and 1 heading; its stylesheet uses grid and flex layout patterns with width constraints 980px, 38px, 700px, 48px, 405px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 650px. Narrow view behavior is defined in the preview CSS., Move or touch the tag row; the tags shift away from the pointer and nearby tags highlight.,Select a tag to keep it as the chosen library item.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
