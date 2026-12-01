# Eidova Frequencies

Dark textured music-release page with typographic artist title, floating vinyl, track list, and separate 16-step sequencer view.

## Design direction

- Palette: #eee, #080809, #bbb, #888, #ddd, #ffffff12, #1a1a1d, #f5f4ec
- Typography: families: System/browser defaults; no local font files are required.; scale: 3 explicit font-size rules; samples: 11px, 62px, 10px.
- Spacing and composition: The page contains 2 semantic sections and 2 headings; its stylesheet uses grid and flex layout patterns with width constraints 220px, 1120px, 90px, 22px, 750px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, conic gradients, layered shadows, rounded surfaces, background imagery, 1 keyframe animation. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 1 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 620px. Narrow view behavior is defined in the preview CSS., Select tracks, rotate the vinyl, or toggle the silent local playback demo.,Open Sequencer to toggle pattern steps, play the head indicator and clear the pattern.,About, Buy and other navigation actions remain local with explicit feedback.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
