# Eidova Index Office

Portfolio website for a brand and software design studio, scrolling through client projects spanning identity, web, and app work with a restrained white layout.

## Design direction

- Palette: #fff, #151515, #aaa, #f7f7f5, #ffffffda, #191919
- Typography: families: Montreal; scale: 12 explicit font-size rules; samples: 14px, clamp(23px,3.5vw,44px), clamp(24px,5vw,42px), 13px.
- Spacing and composition: The page contains 3 semantic sections and 1 heading; its stylesheet uses grid and flex layout patterns with width constraints 38px, 18px, 800px, 700px, 660px.
- Artwork and surfaces: The CSS contains linear gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. 0 keyframe animation rule(s) are present. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 700px. Narrow view behavior is defined in the preview CSS., Project and catalog navigation,Logo, digital, physical catalog filters and connected category paths,Project detail dialogs and original project links,About and contact panels with email-copy feedback,Hero artwork advances with scroll; keyboard activation and project/catalog view toggles

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
