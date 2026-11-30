# WebGL Portfolio

An interactive WebGL portfolio experiment built with Three.js where each Sony cassette tape in a dark 3D scene acts as a navigable project card with colorful thumbnail previews and HUD overlays.

## Design direction

- Palette: #aaa, #eee, #ddd, #080808, #bbb, #777, #999, #e6e6e6
- Typography: families: System/browser defaults; no local font files are required.; scale: 8 explicit font-size rules; samples: 7px, 16px, 28px, clamp(40px,7vw,75px).
- Spacing and composition: The page contains 0 semantic sections and 2 headings; its stylesheet uses grid and flex layout patterns with width constraints 300px, 34px, 560px, 700px, 250px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, conic gradients, layered shadows, CSS filters, rounded surfaces, background imagery. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 700px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The complete runnable reconstruction is in `index.html` and its listed companion files. This guide documents the reconstruction's implemented styles; it does not claim to be the original creator's source.
