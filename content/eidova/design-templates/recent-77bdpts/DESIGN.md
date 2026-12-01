# Eidova Event Horizon

An interactive text-field experiment that pulls characters into a central black hole.

## Design direction

- Palette: #f7f7ed, #555, #999, #f7f7eddd, #777
- Typography: families: System/browser defaults; no local font files are required.; scale: 2 explicit font-size rules; samples: 9px, 8px.
- Spacing and composition: The page contains 0 semantic sections and 0 headings; its stylesheet uses flex layout patterns with width constraints 600px, 160px.
- Artwork and surfaces: The CSS contains rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., A dense prose field bends around a moving void; pointer movement shifts its center.,Pause time freezes the field; reduced motion starts paused.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
