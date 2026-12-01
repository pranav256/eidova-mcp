# Eidova Everyday Folio

Airy personal portfolio with editorial corner notes, a suspended visitor badge and a huge name marquee.

## Design direction

- Palette: background #fcfcfb; section #f1f1ef; muted #6d6d6b; foreground #111111; blue #1547e5
- Typography: badge: Georgia, serif; 38–51px; body: Arial, sans-serif; 9–14px; display: Georgia, Times New Roman, serif; marquee clamp(122px, 22.5vw, 300px)
- Spacing and composition: 5vw utility header; corner notes at 9vw; centered badge; edge-cropped marquee; 10vw project list gutter.
- Artwork and surfaces: CSS lanyard, metallic clip and translucent ID badge sit above the oversize serif name.
- Interaction and responsive behavior: Badge tracks pointer with spring return and moves with arrow keys; less motion mode removes transitions., Notes and badge reposition at 700px; marquee remains large and clipped; project list collapses to one text column.

## Reuse

Preserve the visible hierarchy and spacing; replace sample content and brand details with approved project material.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
