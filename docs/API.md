# Public API — 0.2.0

These routes describe the 0.2.0 API. This source exposes one complete MCP interface at `/mcp`, with 45 public tools or 46 with workspace ownership. Deployment must be verified separately. See [release evidence](RELEASE-VERIFICATION.md) for dates and local changes awaiting deployment, and [deployment](DEPLOYMENT.md) for coordinated promotion.

| Route | Method | Result |
| --- | --- | --- |
| `/` | GET | Service metadata and website/repository links |
| `/health` | GET | Health and API version |
| `/mcp` | POST | Complete MCP, 45 public tools or 46 with an owner key |
| `/api/catalog` | GET | All 62 theme IDs with family/category, component-source and source-file metadata |
| `/api/design-systems/{id}/design.md` | GET | Portable DESIGN.md attachment with exact tokens, CSS hash and usage rules |
| `/registry/{system}/{component}.json` | GET | shadcn item with local dependency closure |
| `/registry/{system}/all.json` | GET | Aggregate registry install |
| `/icons/lucide/{name}.svg` | GET | Bundled SVG |
| `/api/workspace-key` | POST | New bearer capability; no email account |
| `/api/projects/anonymous` | POST, owner key | Persistent catalog-based custom theme |
| `/api/projects/{id}` | GET | Public custom-theme status |
| `/api/projects/{id}/registry/{component}.json` | GET | Public custom-theme registry |
| `/api/fragments/{id}/config` | GET | Public theme configuration |
| `/api/fragments/{id}/config` | PATCH, owner key | Update `{ "config": { ... } }` |
| `/api/v1/brand-extract/from-url?url=...` | GET | Bounded public CSS extraction |
| `/api/v1/project-rules/{id}?screen=...&parts=...` | GET, owner key | Private selected rules/context |
| `/api/v1/project-rules/{id}` | PUT, owner key | Save a slot; conflicting replacement requires `replaceExisting: true` |
| `/design-systems/{id}`, `/projects/{id}` | GET | JSON metadata endpoints |

MCP uses POST, not a browser GET or legacy SSE connection. GET on `/mcp` returns 405. Initialize each stateless connection; there is no persistent session ID. Discovery has 45 anonymous tools and 46 with an owner key. Exact schemas, resources and prompts are discoverable through the protocol. Local stdio includes all 46 tools and keeps workspace state local by default.

`get-website-blueprint` accepts a product `brief`, `audience`, `primaryAction` and a coding-agent-selected `direction` (`editorial`, `cinematic`, `typographic` or `product`). Optional `references` contain a URL, concrete observations and an evidence type (`rendered-browser`, `supplied-screenshot` or `source-only`); optional `effects` select `scroll`, `3d` or `shader` source guidance. It returns composition, typography, imagery, motion, mobile adaptations, original resource reads and a rendered review workflow. The coding host implements and runs the site. Supplied observations are not independently verified and source-only research remains incomplete.

`research-web-reference` accepts `urls` (one to three explicit public HTTP(S) URLs). It returns bounded HTML/CSS metadata, source hints and token evidence with per-reference failures. All references failing is a tool error; partial results preserve usable evidence. It does not render sites or verify appearance, motion or the active font. The existing public fetch restrictions, size limits and shared deadline apply.

`find-design-system` accepts `query`, optional `limit` (1–8) and optional `requiredComponents` (1–12 exact registry names). Results include actual matched terms, family use cases and tradeoffs. Required components are hard constraints; an unknown component produces no matches. Ranking is lexical, ignores common brief filler, and preserves exact ID selection. Suitability is editorial guidance, not user research.

Catalog kits include `designContext: { uri, url }` and `themeSource` metadata. Read `design://systems/{id}/design.md` through MCP or download the identical document from the HTTP route. All 62 documents appear in `resources/list`. Save DESIGN.md only if absent; otherwise merge with existing project decisions. Documents preserve registry scope names, which do not necessarily describe the palette's appearance. Their hash covers delivered CSS only. Bundled-source themes use the shared Minimal Light React scaffold; source manifests, exact token files and original previews remain linked. Unknown IDs return 404 without a download header or public cache. Custom projects and archived native kits do not receive catalog web instructions.

Public catalog, extraction and reviews need no key. Private edits/rules require `Authorization: Bearer <workspace-key>`. Other owners receive 404 for private project-rule access. Keys never belong in URLs. Public custom-theme names/configuration and registry source are intentionally visible; private rules are owner-scoped.

Source review accepts inline content only and executes no submitted code. Its structured result distinguishes supplied-source findings from unverified rendering/interaction checks. Spacing returns coverage, findings and unverified human checks; incomplete widths or declared states yield `partial` with no geometry score. Use `requiredStates` to require each named state at all recommended widths. HTML kits default to a concise handoff; `detail:"full"` retains full prose and machine-readable fields are preserved. Icon tools are included in the complete interface. See [Review quality and capture contracts](REVIEW-QUALITY.md). Export is a [DTCG 2025.10 typed subset](DTCG.md). URL extraction pins public DNS, validates redirect destinations, bounds bodies/time and supports cancellation; it does not render pages. Spacing/comprehension reviews assess supplied evidence. Video/native instructions and incomplete browser review never become execution or capture claims.

JSON bodies are limited to 4 MB. A shared 16-request process cap covers MCP and REST extraction before body parsing; overload returns 429 and `Retry-After: 2`. This is not a global hosting rate limit. MCP/private API responses use `no-store`; public catalog/registry responses use a 300-second cache and Express ETags.

Diagnostics contain request ID, whitelisted operation, elapsed milliseconds, parsed body bytes, HTTP status and boundary error class. They exclude source, rules, credentials and caller URLs. MCP tool errors delivered with HTTP 200 remain protocol tool errors, not HTTP failure counts.

See [client setup](CLIENTS.md), [security](../SECURITY.md) and [release evidence](RELEASE-VERIFICATION.md).

## Bundled OpenDesign resources

The complete interface includes `find-website-theme`, `get-website-theme`, `search-resources` and `read-resource`. Use the website-theme pair for complete HTML/CSS/JS compositions, and `find-design-system` with `get-design-system-kit` for component kits. Search returns a next tool call; reading a manifest lists file URIs, hashes, previews and license paths. Text reads paginate by Unicode code points; binary reads return typed download URLs. See [BUNDLED-RESOURCES.md](BUNDLED-RESOURCES.md) for all 948 package manifests, native MCP resources, paginated HTTP search, original media, safe attachment routes and sandboxed HTML previews used by the website reader. `get-capabilities` reports the full library count and its resource kinds.
