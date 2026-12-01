# Eidova Customer Chapters

Dark customer-story cards with animated vertical-bar waves, selection, draggable positioning and corner resize handles in a design surface.

## Design direction

- Palette: #151821, #f7f7f5, #17191d, #777, #666872, #747680, #222d99, #08090a
- Typography: families: System/browser defaults; no local font files are required.; scale: 14 explicit font-size rules; samples: clamp(42px,7vw,78px), 17px, 11px, 20px.
- Spacing and composition: The page contains 2 semantic sections and 1 heading; its stylesheet uses grid and flex layout patterns with width constraints 1280px, 680px, 600px, 15px, 760px.
- Artwork and surfaces: The CSS contains linear gradients, layered shadows, rounded surfaces, 1 keyframe animation. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 1 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 760px, 420px. Narrow view behavior is defined in the preview CSS., Pause/resume the animated spectral bar fields.,Select and drag any card; drag a corner handle to resize it, or reset the canvas.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
