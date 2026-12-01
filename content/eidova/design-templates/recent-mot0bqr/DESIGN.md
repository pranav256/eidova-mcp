# Eidova Chromatic Drift

An interactive WebGL experiment where a fluid gradient field cycles through named colour states, responding to cursor movement and clicks with real-time disruption and sound.

## Design direction

- Palette: #07151f, #e8f1ee, #a7ffff, #d9e2e8, #e9f3f3, #abc2d5, #e1ebecaa, #b1eeec
- Typography: families: GeistMono, GeistMono,ui-monospace,"SFMono-Regular",Menlo,monospace; scale: 13 explicit font-size rules; samples: 10px, 14px, 9px, 8px.
- Spacing and composition: The page contains 2 semantic sections and 1 heading; its stylesheet uses flex layout patterns with width constraints 14px, 10px, 20px, 760px, 430px.
- Artwork and surfaces: The CSS contains radial gradients, layered shadows, rounded surfaces, background imagery, 1 keyframe animation. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 1 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 760px, 430px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
