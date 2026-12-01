# Eidova Dissolve Type

A complete dark editorial page demonstrating scroll-triggered word disintegration.

## Design direction

- Palette: #030303, #eae7e1, #888, #b7b7b7, #777
- Typography: families: Georgia,serif; scale: 6 explicit font-size rules; samples: 14px, clamp(35px,5vw,60px), 26px, 12px.
- Spacing and composition: The page contains 2 semantic sections and 4 headings; its stylesheet uses flex layout patterns with width constraints 830px, 610px, 600px.
- Artwork and surfaces: The CSS contains flat color surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Scroll through three editorial sections to fragment, scatter and fade selected text lines.,Animations are disabled when reduced motion is requested.,The reading link navigates to the article body.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
