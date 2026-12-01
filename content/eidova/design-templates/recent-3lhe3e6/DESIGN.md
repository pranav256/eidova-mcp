# Eidova Halo Studio

Design studio portfolio site with two browsing modes: a rotating halo of orbiting project cards and a flat gallery carousel, each revealing past client work.

## Design direction

- Palette: #f3f3f3, #232320, #969692, #111, #8a8a84, #c3c3bf, #efefefdc, #777
- Typography: families: Grey; scale: 10 explicit font-size rules; samples: 32px, 13px, 12px, 20px.
- Spacing and composition: The page contains 2 semantic sections and 2 headings; its stylesheet uses flex layout patterns with width constraints 210px, 1200px, 115px, 480px, 600px.
- Artwork and surfaces: The CSS contains layered shadows, CSS filters, 1 keyframe animation. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: 1 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Halo and gallery modes,Drag, wheel and arrow-key controls rotate selected work,Pause/play motion,Artwork detail dialog with previous/next controls,Contact panel and client marquee pause-on-hover

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
