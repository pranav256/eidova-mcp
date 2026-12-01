# Eidova Material Store

A black storefront hero with a racing-jacket silhouette that dissolves into a pulsing dot field.

## Design direction

- Palette: #fff, #ddd, #000, #0c0c0c, #a7a7a9, #111, #a4adb2, #8e8e91
- Typography: families: System/browser defaults; no local font files are required.; scale: 11 explicit font-size rules; samples: 11px, clamp(42px,6vw,74px), 15px, clamp(20px,4vw,44px).
- Spacing and composition: The page contains 1 semantic section and 1 heading; its stylesheet uses grid and flex layout patterns with width constraints 430px, 390px, 650px, 255px.
- Artwork and surfaces: The CSS contains linear gradients, layered shadows, CSS filters, rounded surfaces, 1 keyframe animation. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: 1 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 650px. Narrow view behavior is defined in the preview CSS., Pulse dot field changes the jacket's animated point cloud intensity.,Shop, navigation and account actions show explicit local-preview feedback.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
