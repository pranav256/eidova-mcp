# Eidova Letterplay

An interactive type specimen with changing page layouts, character controls and a compact subset customizer.

## Design direction

- Palette: #111, #fff, #ffffff, #08251a, #ffffff24, #ffffffb3, #888, #f6f6f6
- Typography: families: Allo,system-ui,sans-serif, Allo Oblique,Allo,sans-serif, Allo,sans-serif, Allo Glyph Preview,Allo,sans-serif; scale: 291 explicit font-size rules; samples: 12px, clamp(38px,6.2vw,96px), clamp(16px,1.35vw,20px), 15px.
- Spacing and composition: The page contains 15 semantic sections and 21 headings; its stylesheet uses grid and flex layout patterns with width constraints 1100px, 220px, 760px, 24px, 30px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, conic gradients, layered shadows, CSS filters, rounded surfaces, background imagery, 58 keyframe animations. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 58 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 760px, 360px, 880px, 900px, 600px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
