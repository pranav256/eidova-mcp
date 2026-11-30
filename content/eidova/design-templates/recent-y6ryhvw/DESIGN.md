# vgpu

vgpu is an open-source WebGPU shader library with a dark documentation site showcasing interactive demos including light refraction, radiance cascades, fractals, glass materials, and procedural.

## Design direction

- Palette: #fff, #000, #0000, #191919, #eee, #bbb, #777, #ccc
- Typography: families: Arial, Helvetica, sans-serif, var(--font-sans), var(--font-mono), var(--default-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"); scale: 17 explicit font-size rules; samples: 14px, 20px, 13px, 1em.
- Spacing and composition: The page contains 0 semantic sections and 0 headings; its stylesheet uses grid and flex layout patterns with width constraints 320px, 767px, 144px, 1448px, 200px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces, background imagery. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Reduced-motion overrides are present., Responsive media-query breakpoints: 767px, 1100px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The complete runnable reconstruction is in `index.html` and its listed companion files. This guide documents the reconstruction's implemented styles; it does not claim to be the original creator's source.
