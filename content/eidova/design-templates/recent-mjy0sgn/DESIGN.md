# Eidova Keycraft

Quiet paper-white product page with centered serif copy and a tactile mechanical illustration.

## Design direction

- Palette: background #faf9f6; nav #eeedeb; machine #17191b; muted #777571; foreground #232322
- Typography: machine: Courier New, monospace; 10–12px; body: Arial, Helvetica, sans-serif; 12–16px; display: Georgia, Times New Roman, serif; clamp(35px, 4vw, 57px)
- Spacing and composition: 6vw header; centered 1180px content; 42% paper over a 75% machine; story uses a 1:1 split and wide section gutters.
- Artwork and surfaces: Layered CSS rollers, platen, paper sheet and key rows recreate the dark typewriter without a remote image.
- Interaction and responsive behavior: One character prints every 80ms; pause/restart is explicit and text remains selectable. Reduced motion removes cursor blink., Typewriter scales inside a 315px minimum hero stage; controls wrap; story becomes a single reading column below 740px.

## Reuse

Preserve the visible hierarchy and spacing; replace sample content and brand details with approved project material.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
