# Eidova Rolling Internet

A playful rolling-object browser game with a nostalgic web collage, collectible links and progressive scale.

## Design direction

- Palette: #fff, #171923, #eceaf5, #00f, #13142644, #ffffffcc, #ffffffe0, #21212be8
- Typography: families: Arial,sans-serif; scale: 11 explicit font-size rules; samples: clamp(22px,3vw,34px), 12px, 25px, 20px.
- Spacing and composition: The page contains 0 semantic sections and 1 heading; its stylesheet uses grid and flex layout patterns with width constraints 58px, 22px, 600px, 46px, 18px.
- Artwork and surfaces: The CSS contains radial gradients, layered shadows, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Move with arrow keys or the on-screen directional pad,Collect nearby mock pages and grow the ball,Reset the game,Pause with the menu,Toggle the optional synthesized note,Open the sponsor notice

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
