# Eidova Frame Practice

Dark, rotating mosaic of desaturated photographic-style studies with orbit/scatter layout change and simple studio profile overlay.

## Design direction

- Palette: #050506, #eee, #141516, #fff9, #aaa, #030304eF, #bbb, #fff
- Typography: families: System/browser defaults; no local font files are required.; scale: 1 explicit font-size rules; samples: 8px.
- Spacing and composition: The page contains 1 semantic section and 1 heading; its stylesheet uses grid and flex layout patterns with width constraints 480px, 650px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, CSS filters. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 650px. Narrow view behavior is defined in the preview CSS., Click the central circular control to transform scattered image tiles into an orbit, then back again.,Select image studies to label them; open and close the studio About overlay.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
