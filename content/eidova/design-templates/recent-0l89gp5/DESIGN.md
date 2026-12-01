# Eidova Exhibition

Responsive CSS first-person runway for a long-form changelog, with selectable release panels and a linear release-notes continuation.

## Design direction

- Palette: #d7ff72, #eaf1ee, hsl(var(--hue), #080b0f, #b4f435, #111, #a0a9a6, #5a625f
- Typography: families: System/browser defaults; no local font files are required.; scale: 21 explicit font-size rules; samples: 18px, 12px, 16px, 14px.
- Spacing and composition: The page contains 2 semantic sections and 3 headings; its stylesheet uses grid and flex layout patterns with width constraints 22px, 20px, 450px, 140px, 34px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 720px. Narrow view behavior is defined in the preview CSS., Scroll, touch, keyboard arrows, timeline panels and previous/next buttons move through the release sequence.,A progress indicator and accessible live label track the active section.,The help control opens a keyboard-dismissible navigation guide.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
