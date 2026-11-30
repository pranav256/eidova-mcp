# Tiny Computer Co.

Clean, minimal website for Tiny Computer Co. showcasing their indie app Boardwalk, a visual library for MacOS, iPad and iPhone, with a typewriter reveal effect and a changelog-style log of studio you

## Design direction

- Palette: #0000, #fff, #0000000a, #00000014, #1c1c1c, #0006, #ffffff12, rgb(from red r g b)
- Typography: families: family,family Fallback, sohneMono,sohneMono Fallback, symbols, var(--font-display), ui-serif, Georgia, serif; scale: 8 explicit font-size rules; samples: 1em, 11px, 13px, 19px.
- Spacing and composition: The page contains 2 semantic sections and 1 heading; its stylesheet uses grid and flex layout patterns with width constraints 810px, 14px, 17px, 1108px, 24px.
- Artwork and surfaces: The CSS contains linear gradients, layered shadows, CSS filters, rounded surfaces, background imagery, 12 keyframe animations. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 12 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 810px, 1108px, 560px, 600px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The complete runnable reconstruction is in `index.html` and its listed companion files. This guide documents the reconstruction's implemented styles; it does not claim to be the original creator's source.
