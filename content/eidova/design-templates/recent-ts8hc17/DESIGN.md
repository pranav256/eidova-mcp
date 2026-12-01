# Eidova Shared Pieces

The complete six-piece pastel testimonials puzzle section.

## Design direction

- Palette: #999, #fff, #222, #8b8b8b, #3f4541, #f7f7f5, #555
- Typography: families: System/browser defaults; no local font files are required.; scale: 11 explicit font-size rules; samples: 9px, 21px, clamp(9px,1.3vw,15px), clamp(8px,.9vw,10px).
- Spacing and composition: The page contains 0 semantic sections and 1 heading; its stylesheet uses grid and flex layout patterns with width constraints 600px.
- Artwork and surfaces: The CSS contains CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Click any piece or Put it together to assemble the puzzle and reveal all six quotes.,Scatter separates the pieces again.,The vector puzzle scales on mobile and honors reduced motion.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
