# Eidova Release Paper

Six-poster changelog with scrubbing and paper-fragment transition

## Design direction

- Palette: #777, #fff, #171717, #25171e, #ff3278, #ffffffc9, #121212, #f4f4f4
- Typography: families: System/browser defaults; no local font files are required.; scale: 12 explicit font-size rules; samples: 12px, 13px, 10px, 11px.
- Spacing and composition: The page contains 1 semantic section and 4 headings; its stylesheet uses grid and flex layout patterns with width constraints 65px, 44px, 700px.
- Artwork and surfaces: The CSS contains linear gradients, layered shadows, CSS filters, rounded surfaces, 1 keyframe animation. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 1 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 700px. Narrow view behavior is defined in the preview CSS., Timeline changes update; click, Space or Enter advances.,Poster breaks into perspective fragments during the change.,Play cycles updates; Pause, Restart or hidden tab stops autoplay.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
