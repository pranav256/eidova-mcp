# Theme catalog and design families

Eidova exposes **62 approved themes** through the MCP and website. `content/theme-selection.json` is the authoritative selection. Original registry sources and bundled packages remain available for shared components and source downloads. Bundled themes reuse the Minimal Light React scaffold with source-token mappings and retain their manifests, tokens and licenses.

The website starts with its reference design and can apply any retained palette. All approved themes have working HTML samples. Native workspace-settings specimens remain for **Editorial**, **Industrial** and **Glass**. **Copy agent prompt** carries the selected ID; **Project instructions** supplies its DESIGN.md download.

## Recipes established from source and rendering

Measurements below are the settled default controls at 1440px with a 16px root font size. Catalog lengths use their own scales; rendered pixel sizes are observations, not hardcoded implementation requirements.

| Family / representative | Three non-color axes | Two component treatments | Best fit and trade-off |
| --- | --- | --- | --- |
| **Editorial** / `editorial-dark` | Georgia serif headings with Inter body; large 28px card corners; borderless inset-lit card surfaces | CardTitle uses serif type and tight reading hierarchy. Button is quiet, flat and rounded at 16px. | Content-led interfaces; serif hierarchy is less suited to dense numeric controls. |
| **Industrial** / `monochrome-industrial` | Square geometry; Doto display/Space Mono controls/Space Grotesk body; visible divider rules without soft elevation | Input and Button are square, 40px and monospace. CardFooter separates actions with a full rule; labels retain a technical type role. | Technical/instrument interfaces; decorative Doto is reserved for the title/display role, not form text. |
| **Glass** / `glassmorphic-dark` | Pill-shaped 40px controls; translucent layers with 24–40px backdrop blur; inner illumination and deeper card shadows | Input has a luminous inset edge. Card/Dialog use translucent rounded layers; table surface uses semantic card/border tokens. | Layered interfaces; blur/transparency depend on the surrounding background and cost more to render. |

Shared accessible behavior is retained. Required-field/email validation, keyboard action activation, Dialog Escape/focus return and sample resets are part of the specimen checks. Dialog close targets are at least 44px across all retained kits. Family-specific text roles were repaired where native contrast measurements exposed dim labels/actions, while original palette tokens remain available.

## Variants and appearances

The hand-maintained family source for the original kits is `content/design-families.json`. Added themes derive from integrity-checked public bundle sources through `src/theme-sources.ts`: admission requires explicit root background, foreground, accent, surface, border, font and radius tokens. Duplicate semantic palettes are omitted; partial examples, isolated components, scripts and external-workflow pointers remain resources. [THEME-AUDIT.json](THEME-AUDIT.json) records source hashes, geometry/spacing/shadows and token scopes. Matching hashes can identify shared implementation; different hashes do not establish visual quality.

Only approved IDs appear in selection lists and public theme installs; the shared Minimal Light scaffold also serves custom projects. Unknown or unapproved page-theme IDs fall back to the website default. Original source access remains separate from public selection.

Native source appearance and website adaptation are separate. All 62 site palettes support both modes, including adaptations where the source does not supply both. Readable site surface corrections are kept separate from source tokens. The historical checks below cover the former eight representatives; they do not certify every added theme or variant's component states in both modes.

## Evidence and limits

The November 10 measurements below describe the earlier eight-specimen catalog. Rerun the maintained checks for the current three specimens.

On 2026-11-10, source review of the eight copied JSX/CSS kits plus font-loader evidence had zero critical/serious findings. All eight settled 1440px screenshots were visually inspected; the forms, material treatments and typography remain visibly distinguishable with matching content. This is internal review, not user preference research or an automatic aesthetic score.

Edge/Playwright captured **96 states** at 390, 1440 and 1728px: base, primary hover/focus and invite dialog. Source hashes matched the registry copies; required-field/email checks, save, member addition and focus return passed. Measured solid-background text contrast was at least **4.542:1**, spacing had no critical/serious findings, and there were no page errors or runtime Google/Iconify requests.

The specimen check regenerates local evidence in `.work/verification/specimens/`; the website retains its source and capture manifests. Six actual CLI-installed Vite/Next consumers separately passed with Linear, Tactile and Industrial. [RELEASE-VERIFICATION.md](RELEASE-VERIFICATION.md) records exact versions and scope.

Contrast sampling composites solid ancestor backgrounds. It does not inspect pixels over images/gradients or certify accessibility. Moderate source findings include legacy token declarations/comments and Tailwind font alias evidence; moderate spacing findings include off-scale values in retained components. Reviews of supplied evidence are not trusted dashboard receipts.

Regenerate with `npm run sync:previews`, then run `node scripts/verify-specimens.mjs` against the built website and current MCP. Do not replace source fidelity with token/source-distance metrics or recolor the same specimen and count it as another family.
