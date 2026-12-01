# Eidova Bloomtext

The full botanical text-selection experiment.

## Design direction

- Palette: #161713, #fffefb, #dce6c46b, #14180f, #999, #777
- Typography: families: System/browser defaults; no local font files are required.; scale: 4 explicit font-size rules; samples: clamp(35px,4vw,48px), 17px, 38px, 16px.
- Spacing and composition: The page contains 0 semantic sections and 1 heading; its stylesheet uses block/positioned layout patterns with width constraints 570px, 480px, 600px.
- Artwork and surfaces: The CSS contains flat color surfaces, 2 keyframe animations. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: 2 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Select text with a pointer or keyboard to grow seeded vector flowers along the highlighted text.,Release the pointer to retract the plants.,An optional cursor-planting mode follows pointer movement.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
