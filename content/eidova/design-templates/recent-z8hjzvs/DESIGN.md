# Eidova Personal Ledger

A personal site built around a navigable isometric outline-art mancave with themed rooms including F1, arcade games, and gym, plus a portfolio of UI work.

## Design direction

- Palette: #888, #777, #fff, #999, #292929, #666, #ededed, #222
- Typography: families: Arial,Helvetica,sans-serif; scale: 32 explicit font-size rules; samples: 12px, 10px, 11px, 17px.
- Spacing and composition: The page contains 3 semantic sections and 2 headings; its stylesheet uses grid and flex layout patterns with width constraints 340px, 24px, 1100px, 150px, 700px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 0 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 700px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
