# Eidova Browsing Room

A dark developer-workspace page presenting parallel agents, project changes, documents and terminals with restrained typography.

## Design direction

- Palette: #151918, #151a17, #222923, #d0e9d5, #090b0c, #111416, #292e30, #ecefed
- Typography: families: System/browser defaults; no local font files are required.; scale: 53 explicit font-size rules; samples: 13px, 10px, 9px, clamp(55px,7vw,92px).
- Spacing and composition: The page contains 4 semantic sections and 8 headings; its stylesheet uses grid and flex layout patterns with width constraints 300px, 15px, 630px, 430px, 420px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces, 3 keyframe animations. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: 3 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 900px, 620px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
