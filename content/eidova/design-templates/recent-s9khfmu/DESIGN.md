# Calendly Pinned Scroll

A pinned scroll section on Calendly’s website where a central feature panel stays fixed as Scheduling, Callie, Notetaker, and Payments states swap over shifting pastel gradients.

## Design direction

- Palette: #fff, #758095, #fff5, #f2efeb, #10233f, #faf9f7, #7cb8f2, #11233d
- Typography: families: System/browser defaults; no local font files are required.; scale: 52 explicit font-size rules; samples: 10px, 9px, 14px, 22px.
- Spacing and composition: The page contains 3 semantic sections and 9 headings; its stylesheet uses grid and flex layout patterns with width constraints 500px, 22px, 34px, 380px, 190px.
- Artwork and surfaces: The CSS contains radial gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 700px. Narrow view behavior is defined in the preview CSS., The main visible interaction is implemented in app.js; inspect its event handlers before adaptation.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The complete runnable reconstruction is in `index.html` and its listed companion files. This guide documents the reconstruction's implemented styles; it does not claim to be the original creator's source.
