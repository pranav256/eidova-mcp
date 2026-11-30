# Krea Agent Onboarding

Krea Agent's onboarding modal walks through connecting tools like Notion and Slack, uploading brand assets, and prompting the AI to plan and execute creative work end to end.

## Design direction

- Palette: #777, #fff, #222, #eee, #f6f6f5, #20211f, #fbfbfa, #232323
- Typography: families: System/browser defaults; no local font files are required.; scale: 14 explicit font-size rules; samples: 34px, 12px, 20px, 15px.
- Spacing and composition: The page contains 3 semantic sections and 4 headings; its stylesheet uses grid and flex layout patterns with width constraints 33px, 40px, 660px, 34px, 290px.
- Artwork and surfaces: The CSS contains linear gradients, radial gradients, layered shadows, CSS filters, rounded surfaces. No screenshot or review image is needed to render this page.
- Interaction and responsive behavior: CSS transitions are present. No CSS animation declaration was detected. Check motion against the browser preference before adapting., Responsive media-query breakpoints: 760px. Narrow view behavior is defined in the preview CSS., Advance, return, skip and close the setup steps,Select illustrative tool toggles without contacting accounts,Choose local files and display their names without uploading them,Edit the sample brief and options,Create a local sample plan

## Reuse

Keep the page’s measured hierarchy, CSS palette and responsive rules. Replace example identity and copy with approved project content, and preserve the listed local interactions.

The complete runnable reconstruction is in `index.html` and its listed companion files. This guide documents the reconstruction's implemented styles; it does not claim to be the original creator's source.
