# Eidova Formkeeper

Blueprint-like cobalt wireframe loader with viewport measurements and guide grid, transforming into a quiet white editorial portfolio.

## Design direction

- Palette: #111, #fff, #2e63ef, #e3ebff, #e5edff, #555, #333, #777
- Typography: families: System/browser defaults; no local font files are required.; scale: 7 explicit font-size rules; samples: 12px, clamp(45px,8vw,100px), 14px, 19px.
- Spacing and composition: The page contains 3 semantic sections and 5 headings; its stylesheet uses grid and flex layout patterns with width constraints 1080px, 410px, 600px.
- Artwork and surfaces: The CSS contains linear gradients, rounded surfaces, background imagery. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Enter Portfolio or double-click the grid to play the wireframe-to-page transition; Escape skips the animation.,Select project and navigation links for preview-only feedback.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
