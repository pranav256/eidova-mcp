# Eidova Visual Archive

A personal website featuring an interactive gallery where saved screenshots and images reorganize into shapes like spheres, hearts, stars, and smiley faces in different view modes.

## Design direction

- Palette: #f1f1ef, #151619, #343539, #666, #777, #17181b, #727479, #d7d7d4
- Typography: families: System/browser defaults; no local font files are required.; scale: 14 explicit font-size rules; samples: 17px, 11px, clamp(54px,8vw,112px), 16px.
- Spacing and composition: The page contains 3 semantic sections and 3 headings; its stylesheet uses grid and flex layout patterns with width constraints 280px, 1170px, 760px, 430px, 410px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 650px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
