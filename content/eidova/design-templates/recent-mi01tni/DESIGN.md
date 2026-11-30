# Paper Mono Font Site

The Paper Mono microsite showcases a free open-source monospace font family with an interactive glyph inspector, bezier curve hero, pangram samples, and printed specimen photography.

## Design direction

- Palette: #0000, #222, #1818180a, #f6f6f3, #ffffff08, #81acec, #ffffff1a, #00000014
- Typography: families: Matter, system-ui, var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"), ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace, -apple-system, BlinkMacSystemFont, var(--font-inter), system-ui, sans-serif; scale: 58 explicit font-size rules; samples: 1em, 12px, 6px, 8px.
- Spacing and composition: The page contains 6 semantic sections and 28 headings; its stylesheet uses grid and flex layout patterns with width constraints 375px, 640px, 900px, 1471px, 1600px.
- Artwork and surfaces: The CSS contains linear gradients, layered shadows, CSS filters, rounded surfaces, background imagery, 7 keyframe animations. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 7 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 640px, 900px, 1471px, 1600px, 1800px, 699px, 899px, 1080px, 1140px, 480px, 600px, 800px, 1079px, 1024px, 799px, 768px, 504px, 624px, 684px, 700px, 720px, 880px, 1280px, 500px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The complete runnable reconstruction is in `index.html` and its listed companion files. This guide documents the reconstruction's implemented styles; it does not claim to be the original creator's source.
