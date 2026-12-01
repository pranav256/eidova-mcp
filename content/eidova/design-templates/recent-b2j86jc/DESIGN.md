# Eidova Foilroom

An iridescent material demonstration with a foil card, appearance toggle and expandable code panel.

## Design direction

- Palette: #fff, #242624, #ecece9, #8c8f8a, #171918, #e4e9e4, #323632, #929c92
- Typography: families: System/browser defaults; no local font files are required.; scale: 5 explicit font-size rules; samples: 12px, 10px, 14px, 11px.
- Spacing and composition: The page contains 0 semantic sections and 1 heading; its stylesheet uses grid and flex layout patterns with width constraints 710px, 535px, 270px, 480px, 600px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Pointer position changes the foil highlight, spectral color and card tilt; scroll changes the color field.,Light/dark mode and the source-copy controls work, with a selection fallback when clipboard permission is unavailable.,Reduced motion disables the card tilt.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
