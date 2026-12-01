# Eidova Inkdrop

A quiet notebook-product story that finishes with an interactive ink-drop footer.

## Design direction

- Palette: #888178, #f5f2ec, #25221f, #817a73, #9a9389, #f8f5edb0, #5c554c, #fff
- Typography: families: System/browser defaults; no local font files are required.; scale: 9 explicit font-size rules; samples: 14px, 13px, clamp(20px,2.6vw,33px), 12px.
- Spacing and composition: The page contains 6 semantic sections and 1 heading; its stylesheet uses grid and flex layout patterns with width constraints 390px, 650px, 23px, 600px.
- Artwork and surfaces: The CSS contains layered shadows, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Drag or touch the paper to make spreading pigment marks.,Choose yellow, pink or violet ink; start a fresh page to clear marks.,The layout and footer navigation reflow on small screens.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
