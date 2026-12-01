# Eidova Memory Map

A travel-memory waitlist page with a slowly moving illustrated city map, saved-place markers and a compact signup surface.

## Design direction

- Palette: #fff, #596a50f2, #dbe6e9, #fff9, #71808a, #a87c38, #ffffffd9, #4d6049
- Typography: families: NunitoLocal, NunitoLocal,"Nunito",system-ui,sans-serif, Georgia,serif; scale: 17 explicit font-size rules; samples: 15px, 25px, 11px, 20px.
- Spacing and composition: The page contains 1 semantic section and 2 headings; its stylesheet uses grid and flex layout patterns with width constraints 28px, 66px, 56px, 40px, 600px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px, 601px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
