# Eidova Hours

Dark neon hero, plan comparison and local enrollment dialog

## Design direction

- Palette: #53e5ff, #202b2d, #010303, #f8ffff, #151b1d, #23383b, #81efff, #5bb6ff
- Typography: families: System/browser defaults; no local font files are required.; scale: 12 explicit font-size rules; samples: 13px, 12px, clamp(34px,4.5vw,62px), 11px.
- Spacing and composition: The page contains 2 semantic sections and 6 headings; its stylesheet uses grid and flex layout patterns with width constraints 32px, 24px, 1040px, 1000px, 170px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces, 1 keyframe animation. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 1 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Pointer tilts glass icon and floating symbols illuminate.,See plans scrolls to pricing.,Monthly/yearly billing updates prices.,Enrollment validates email and shows local completion.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
