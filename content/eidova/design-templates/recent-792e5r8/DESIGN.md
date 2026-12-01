# Eidova Evening Edition

Responsive editorial front page with blue-hour moon diagram, four-column story grid and an issue navigation menu.

## Design direction

- Palette: #d8d6ce, #191c20, #13171b, #25292d, #315a7a, #6d7174, #f4f1e9, #ccd4df
- Typography: families: System/browser defaults; no local font files are required.; scale: 21 explicit font-size rules; samples: 20px, 13px, clamp(43px,6.4vw,87px), 17px.
- Spacing and composition: The page contains 2 semantic sections and 5 headings; its stylesheet uses grid and flex layout patterns with width constraints 1440px, 1280px, 600px, 480px, 35px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces, background imagery. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 900px, 640px. Narrow view behavior is defined in the preview CSS., Issue navigation opens and closes with its expanded state exposed to assistive technology.,Story actions open local reading dialogs that close with Escape or the close control.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
