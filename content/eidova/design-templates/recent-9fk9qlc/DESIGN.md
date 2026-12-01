# Eidova Pinboard Studio

Dark portfolio resume with a freeform moodboard of original photo-like cards, notes, books, filters and constrained drag interactions.

## Design direction

- Palette: #171817, #fff, #efeee8, #a9aaa3, #343632, #e8b9ff, #d0d1ca, #232522
- Typography: families: System/browser defaults; no local font files are required.; scale: 12 explicit font-size rules; samples: 12px, 17px, 13px, 11px.
- Spacing and composition: The page contains 3 semantic sections and 8 headings; its stylesheet uses grid and flex layout patterns with width constraints 1280px, 34px, 720px, 650px, 190px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 700px. Narrow view behavior is defined in the preview CSS., Drag cards inside the moodboard; cards stay within the board and announce their movement.,Filter the board by images, notes or books, or reset all card positions.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
