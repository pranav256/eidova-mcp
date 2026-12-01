# Eidova MCP

Build distinctive websites with coding agents. `get-website-blueprint` connects a product brief to composition, typography, imagery, motion, original source examples and a rendered review workflow. Study actual websites in the coding host browser; `research-web-reference` adds bounded HTML/CSS evidence for up to three public URLs. The coding agent builds, runs and refines the result in your project. Eidova offers **62 component systems** plus **165 complete website themes** with runnable page source. The interface exposes 45 public HTTP tools, or 46 with workspace ownership; local stdio includes all 46.

The curated [Eidova resource library](docs/BUNDLED-RESOURCES.md) includes 948 packages: 152 design systems, 280 design templates, 343 plugins, 168 skills, three framework/live-artifact templates and two catalogs. All 165 Recent website directions are directly available as full-page themes through `find-website-theme` and `get-website-theme`: 160 reconstructions and five independently authored alternatives. Package licenses do not establish redistribution rights for third-party fonts, images or trademarks; verify or replace those assets before publishing. These are separate from the 62 component kits in `find-design-system` and `get-design-system-kit`. Identical assets share storage; redundant wrappers are removed. Use `search-resources` and `read-resource` for the broader library. Component themes retain the existing Minimal Light React scaffold and their original source packages.

**0.2.0 provides public HTTP and local stdio transports.** The [website](https://eidova.vercel.app) and [HTTP endpoint](https://eidova-mcp.vercel.app/mcp) are the canonical public entry points. Source exposes MCP only at `/mcp`; see [rollout requirements](docs/DEPLOYMENT.md#hosting-and-endpoints). [Release verification](docs/RELEASE-VERIFICATION.md) records package checks, exact hosted evidence and remaining client acceptance.

## Run locally

Use Node 22 or newer:

```sh
npm ci
npm run build
npm start
codex mcp add eidova --url http://localhost:3000/mcp
```

The `/mcp` endpoint exposes all 45 public tools. Public research, catalog, extraction, guidance and reviews need no account or key. A workspace key enables owner rule editing as the 46th tool. [Client setup](docs/CLIENTS.md) covers Codex, Claude Code/Desktop, Cursor and VS Code, with verification scope stated explicitly.

For stdio, run the npm package or use an absolute path to a local build:

```sh
# Run directly with npx
npx -y eidova-mcp
npx -y eidova-mcp doctor

# Or from a local clone
node /absolute/path/eidova-mcp/dist/stdio.js
node /absolute/path/eidova-mcp/dist/stdio.js doctor
```

Stdio includes all tools and starts a registry on a random loopback port for the lifetime of the MCP session, so installation links work without a separate HTTP process. Local workspace state is available without a hosted key. Set `EIDOVA_BASE_URL` only to use an existing HTTP service sharing the same assets and state. `--help` and `--version` print CLI information; `doctor` checks bundled assets without credentials or network requests. In consumer environments, the installed executable is `eidova-mcp`.

## First useful tasks

For project instructions and downloadable client configs, see [Agent setup](docs/AGENT-SETUP.md). Merge the public [AGENTS.md starter](https://eidova.vercel.app/AGENTS.md) into existing project guidance. The [llms.txt index](https://eidova.vercel.app/llms.txt) links the machine-readable entry points. Neither file connects a client by itself.

The local CLI also provides `review-browser`, `preview-install` and `diff-tokens` for rendered preview checks, install conflict reports and CSS/DTCG token comparisons. See [Agent setup](docs/AGENT-SETUP.md) for input contracts and examples.

- “Find a distinctive family for this settings screen. Preserve our existing design if present and retrieve only the components we need.”
- “Extract this supplied brand CSS and extend the existing interface consistently.”
- “Review this form's source and copy. Use rendered DOM evidence for spacing and give specific repairs.”

Search returns compact family summaries. Retrieve a selected kit with `target: "react"` and a component name/list; its shadcn command resolves real source and dependencies. In an initialized React/Tailwind 4 project:

```sh
npx shadcn@latest add http://localhost:3000/registry/linear-quality/button.json
```

The [family recipes](docs/DESIGN-FAMILIES.md) explain the curated families. The website's theme picker applies all 62 approved themes; font selection stays independent. **Preview theme** opens the original source preview where one exists, an original family specimen, or the explicitly labelled shared React scaffold. Catalog metadata identifies component source and palette provenance; token adapters do not claim brand-authored native component ports.

## Context cost

The 25 November local benchmark measured the then-full public discovery at **51,530 UTF-8 bytes**, compared with the **125,752-byte** baseline; the former core discovery was **21,632 bytes**. All six fixed full-profile workflows met the 50% reduction gate. These dated measurements predate the unified interface. They measure compact JSON protocol bytes; model token counts and actual client context traces were not measured. See [benchmark scope](docs/BENCHMARK.md).

Detailed guidance is at `design://workflow/v1`, with principle/review resources and three optional prompts. All connections include specialist guidance; ordinary tools work without these resources/prompts. Hosted private mutation requires a workspace key.

## Persistence and boundaries

Saving themes or team/project rules over HTTP requires a private capability key from `POST /api/workspace-key`, sent as `Authorization: Bearer <key>`. Anyone with that key can edit its workspace. Keys have no email recovery, rotation or revocation. Public custom-theme registry URLs intentionally reveal theme configuration; private rules stay owner-scoped and uncached.

Local state defaults to `.eidova/state` under the working directory. Set `EIDOVA_STATE_DIR` for durable state and `EIDOVA_BASE_URL` for the HTTP origin. Hosted persistence uses private Vercel Blob conditional writes, never ephemeral function disk.

The deterministic core needs no external language model. URL extraction fetches bounded public CSS without rendering pages. Source review requires inline content; spacing measures supplied rendered geometry. [DTCG export](docs/DTCG.md) is a documented 2025.10 typed subset. Reviews apply to their evidence and are not accessibility certification.

Carry the selected theme between agent sessions with its portable **DESIGN.md**. Catalog kits link to `design://systems/<id>/design.md` and a matching HTTP download, containing exact tokens, source CSS hash, component inventory and usage rules. Search explains family fit and tradeoffs and accepts required component names. The site's component viewer offers a selected-theme prompt and document download. [Reference study and scope](docs/DESIGN-STUDY.md).

Hosted AI generation, proprietary inspiration, vendor accounts, Shopify install kits, credential administration and trusted dashboard browser receipts remain outside this release. The opt-in [private archive](docs/PRIVATE-ARCHIVE.md) serves an owner's existing saved responses offline; archived files are excluded from distribution.

## Verify and maintain

```sh
npm run build:upstream
npm run check
npm test
npm run build
npm run smoke:stdio
npm run smoke:package
npm run benchmark -- --check
npm run audit:themes
```

`npm run verify:consumers` uses the local registry and actual shadcn CLI in six disposable Vite/Next consumers. Website checks are in [deployment](docs/DEPLOYMENT.md). Edit `content/library.json` or use the [content importer](docs/CONTENT-LIBRARY.md); restart to load changes.

Read the [API](docs/API.md), [release verification](docs/RELEASE-VERIFICATION.md) and [security policy](SECURITY.md). Configuration uses `EIDOVA_*` environment variables. Local state defaults to `.eidova/state` or `EIDOVA_STATE_DIR`. Production URLs require a coordinated deployment of this revision.

This independent open-source project is licensed under the MIT License. Copyright, Tabler's embedded SVG license and Lucide's ISC notice are retained in [NOTICE](NOTICE) and bundled licenses. Supplemental icons use local Lucide; some specialist registry components retain their original Iconify dependencies.

## Author

Built by **Pranav PK** (`@pranav256`) — [Portfolio](https://pranav256.vercel.app) · [GitHub](https://github.com/pranav256)
