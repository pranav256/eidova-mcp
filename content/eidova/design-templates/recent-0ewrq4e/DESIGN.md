# Eidova Makefield

Cinematic dark creative tool with a star field, clear central headline and glowing prompt surface.

## Design direction

- Palette: foreground #f4f4f5; line #ffffff24; muted #92949b; background #030405; surface #111318; accent #d5d9ff
- Typography: body: Arial, sans-serif; 12–14px; labels: Courier New, monospace; 9px; display: Arial, Helvetica, sans-serif; clamp(62px, 10vw, 118px)
- Spacing and composition: 5vw header; centered hero; composer capped at 860px; three-card prompt grid; two-column about block.
- Artwork and surfaces: CSS star field and layered elliptical conic gradients create a gravity-vortex rim around the prompt composer.
- Interaction and responsive behavior: Stars remain static; vortex is CSS-only; prompt examples and local preview have explicit start/end states; reduced motion disables transitions., Composer controls reflow into two compact rows below 500px; examples stack; about becomes one column.

## Reuse

Preserve the visible hierarchy and spacing; replace sample content and brand details with approved project material.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
