# Eidova Taste Atlas

A quiet floating-object welcome screen that leads into a paired visual choice quiz and personal preference profile.

## Design direction

- Palette: #fff, #f4f3ef, #181817, #777, #91918e, #64645f, #151515, #e7e6e2
- Typography: families: System/browser defaults; no local font files are required.; scale: 19 explicit font-size rules; samples: 10px, 24px, clamp(36px,6.8vw,75px), 12px.
- Spacing and composition: The page contains 1 semantic section and 3 headings; its stylesheet uses grid and flex layout patterns with width constraints 760px, 540px, 660px, 105px, 550px.
- Artwork and surfaces: The CSS contains linear gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 0 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 560px. Narrow view behavior is defined in the preview CSS., Start a six-question sample quiz and choose either illustrated object on each step.,Go back to change a choice, review a generated preference profile, or start over.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
