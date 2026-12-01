# Eidova Learnframe

A dark learning-product page with course outlines, membership passes and a global workshop map.

## Design direction

- Palette: #aaa4b2, #f3f1f6, #c7a8ff, #bc92ff, #15121b, #07070a, #111116, #292831
- Typography: families: System/browser defaults; no local font files are required.; scale: 31 explicit font-size rules; samples: 9px, 11px, clamp(56px,7.3vw,102px), 16px.
- Spacing and composition: The page contains 5 semantic sections and 12 headings; its stylesheet uses grid and flex layout patterns with width constraints 300px, 25px, 510px, 420px, 345px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces, background imagery, 2 keyframe animations. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 2 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 780px, 520px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
