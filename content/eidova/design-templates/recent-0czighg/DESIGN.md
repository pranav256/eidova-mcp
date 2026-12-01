# Eidova Ideashelf

Editorial bookstore with an oversized moving 3D book cover above a moody painterly landscape, headline ticker and in-page reading spread.

## Design direction

- Palette: #eee9dcdd, #e9e8dc, #191a16, #f7eed6, #151510, #131510dd, #eeeadd, #f8f4e9
- Typography: families: System/browser defaults; no local font files are required.; scale: 5 explicit font-size rules; samples: 16px, clamp(32px,5vw,67px), clamp(25px,4vw,42px), 4em.
- Spacing and composition: The page contains 2 semantic sections and 0 headings; its stylesheet uses grid and flex layout patterns with width constraints 720px, 600px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, conic gradients, layered shadows, CSS filters. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 0 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Use the previous/next catalog controls or arrow keys to rotate through book covers.,Open Book or select the cover to read a two-page local excerpt; Escape closes it.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
