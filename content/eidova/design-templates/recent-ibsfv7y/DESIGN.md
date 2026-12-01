# Eidova Project Reel

An interactive dry-cleaning rack of nine pastel project order cards.

## Design direction

- Palette: #182c65, #fbfaf0, #d32348, #3b4662, #fbfaf0db, #181b151b
- Typography: families: System/browser defaults; no local font files are required.; scale: 10 explicit font-size rules; samples: 11px, 16px, 7px, 8px.
- Spacing and composition: The page contains 0 semantic sections and 0 headings; its stylesheet uses grid and flex layout patterns with width constraints 610px, 160px, 140px, 210px, 550px.
- Artwork and surfaces: The CSS contains linear gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Drag the rack, step between project cards, pause/play its rotation and inspect card statuses.,Each order has a reconstructed receipt, wire hanger, status stamp and barcode.,The CSS 3D scene scales for mobile and respects reduced motion.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
