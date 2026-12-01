# Eidova Meterbook

A dark metering-and-billing field guide with an animated geometric mark, chapter navigation and a ten-feature grid.

## Design direction

- Palette: #141414, #d8d8d8, #aaa, #1b1b1b, #ddd, #1f1f1f, #b8b8b8, #fff
- Typography: families: var(--font-sans), var(--font-mono), var(--default-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"), var(--default-mono-font-family, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace); scale: 15 explicit font-size rules; samples: 9px, 1em, 11px, 13px.
- Spacing and composition: The page contains 0 semantic sections and 0 headings; its stylesheet uses grid and flex layout patterns with width constraints 600px, 520px, 560px, 340px.
- Artwork and surfaces: The CSS contains layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
