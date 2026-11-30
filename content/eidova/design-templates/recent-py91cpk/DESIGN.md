# Rauno Freiberg Portfolio

A personal portfolio site for interaction designer Rauno Freiberg featuring oversized bold typography, a neon yellow blob cursor, and minimal white layouts linking to projects and field notes.

## Design direction

- Palette: #777970, #f6f6f3, #171818, #7b7d78, #d9d9d4, #eeff00, #646660, #000
- Typography: families: System/browser defaults; no local font files are required.; scale: 20 explicit font-size rules; samples: 12px, 9px, clamp(51px,8.1vw,112px), clamp(24px,4vw,48px).
- Spacing and composition: The page contains 4 semantic sections and 4 headings; its stylesheet uses grid and flex layout patterns with width constraints 300px, 1120px, 440px, 650px, 160px.
- Artwork and surfaces: The CSS contains layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 650px, 360px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The complete runnable reconstruction is in `index.html` and its listed companion files. This guide documents the reconstruction's implemented styles; it does not claim to be the original creator's source.
