# Eidova Pocket Pass

A clean, minimal landing page for a mobile wallet credentials platform showing an NFC card mockup and animated customer logo grid for social proof.

## Design direction

- Palette: #777, #fff, #315eea, #666, #151515, #ffffffed, #f3f4f8, #74747b
- Typography: families: System/browser defaults; no local font files are required.; scale: 31 explicit font-size rules; samples: 23px, 12px, clamp(52px,6.5vw,88px), 17px.
- Spacing and composition: The page contains 5 semantic sections and 8 headings; its stylesheet uses grid and flex layout patterns with width constraints 440px, 190px, 420px, 480px, 700px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 700px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
