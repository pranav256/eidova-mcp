# Eidova Admission

A retro admission ticket with a scratchable metallic coating and a clear reveal interaction.

## Design direction

- Palette: #343732, #131414, #dddfcd, #7b7d6e, #91aa75, #717861, #3d443c, #e1e3d4
- Typography: families: System/browser defaults; no local font files are required.; scale: 3 explicit font-size rules; samples: 10px, 7px, 9px.
- Spacing and composition: The page contains 0 semantic sections and 0 headings; its stylesheet uses grid and flex layout patterns with width constraints 290px, 600px, 270px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, rounded surfaces, background imagery, 1 keyframe animation. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: 1 keyframe animation rule(s) are present. Reduced-motion overrides are present., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., Scratch the coating with a pointer or touch to reveal the ticket.,Enter or Space reveals the coating for keyboard users; New ticket resets it.,Falling coating fragments follow the scratch, respecting reduced motion.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
