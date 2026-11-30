# WebGPU HTML Text Renderer

A scrollable demo site for DOMGL, a WebGPU skill that renders HTML text directly from font curves per pixel, with DOM and GPU split-screen comparison overlays.

## Design direction

- Palette: #111, #090a09, #f4f2ed, #e35a65, #aaa, #f3f1ec, #ed4854, #171616
- Typography: families: System/browser defaults; no local font files are required.; scale: 8 explicit font-size rules; samples: clamp(56px,10.5vw,150px), 13px, clamp(50px,9vw,118px), clamp(30px,5.5vw,70px).
- Spacing and composition: The page contains 2 semantic sections and 5 headings; its stylesheet uses grid and flex layout patterns with width constraints 10px, 310px, 1020px, 750px, 460px.
- Artwork and surfaces: The CSS contains linear gradients, background imagery. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 650px. Narrow view behavior is defined in the preview CSS., Move the semantic DOM/canvas comparison divider,Resize the headline within desktop and mobile bounds,Switch curve, solid and scan ink styles,Replay the entrance animation

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The complete runnable reconstruction is in `index.html` and its listed companion files. This guide documents the reconstruction's implemented styles; it does not claim to be the original creator's source.
