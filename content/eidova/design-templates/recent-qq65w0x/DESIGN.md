# Eidova Paperflight

A wealth-product footer with paper desk objects, quiet link columns and an interactive paper-airplane scene.

## Design direction

- Palette: #6f685d, #f0ede4, #332b25, #9d4b31, #fff, #e9e1d0, #9f513b, #c5c0b2
- Typography: families: System/browser defaults; no local font files are required.; scale: 8 explicit font-size rules; samples: 32px, 11px, 13px, .65em.
- Spacing and composition: The page contains 4 semantic sections and 4 headings; its stylesheet uses grid and flex layout patterns with width constraints 170px, 1000px, 130px, 150px, 175px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces, 1 keyframe animation. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 1 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Hover or activate the desk pill to reveal layered stationery and a gliding paper plane.,Escape or pointer leave closes the desk.,Navigation opens keyboard-dismissible local detail dialogs.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
