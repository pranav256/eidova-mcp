# Eidova Threadtime

A live clock with simulated string hands, appearance controls and pointer interaction.

## Design direction

- Palette: #fff, #888, #777, #999, #ececeb, #494949, #e3e3e2, #333
- Typography: families: System/browser defaults; no local font files are required.; scale: 8 explicit font-size rules; samples: 20px, 9px, 11px, 10px.
- Spacing and composition: The page contains 0 semantic sections and 0 headings; its stylesheet uses grid and flex layout patterns with width constraints 160px, 35px, 21px, 145px, 600px.
- Artwork and surfaces: The CSS contains layered shadows, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 600px. Narrow view behavior is defined in the preview CSS., The actual local time drives three strings simulated with Verlet integration and distance constraints.,Move the pointer to stir strings, switch to conventional hands, select clock backgrounds and enable synthesized tick sounds.,Volume and reduced motion are supported.

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The runnable theme is in `index.html` and its listed companion files. This guide describes the implemented composition and behavior. Source references, implementation scope and required notices remain in `preview.json` and the package license files.
