# Eidova Deep Time

An interactive deep-time globe with nine historical eras.

## Design direction

- Palette: #333, #aaa, #1b1b1b, #0000000b, #888, #444, #bbb, #999
- Typography: families: System/browser defaults; no local font files are required.; scale: 5 explicit font-size rules; samples: 15px, 12px, 9px, 8px.
- Spacing and composition: The page contains 0 semantic sections and 1 heading; its stylesheet uses flex layout patterns with width constraints 600px.
- Artwork and surfaces: The CSS contains linear gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Scrub the timeline or choose an era to change the globe surface and captions.,Drag the globe to rotate it, or pause automatic rotation.,Molten crust, oceans, land, ice and lighting are rendered locally per pixel.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
