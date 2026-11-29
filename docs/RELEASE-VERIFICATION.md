# Eidova verification

## Current source interface - 28 November 2026

The service now exposes one complete MCP interface at `/mcp`: 41 public HTTP tools,
42 tools with workspace ownership, and all 42 tools over local stdio. The CLI has
no `--profile` option. Deployment and publication require separate verification.
The dated results below retain the interfaces and measurements checked at that time.

## Pre-release local checks - 25 November 2026

The service checked on 25 November used EIDOVA_* settings, design://eidova resource
URIs, the component input for scoped kits and explicit first-visit steps. At that
time, /mcp and /mcp/full served the protocol. Superseded aliases and redundant
resource wrappers had been removed.

At that time the library contained 784 active packages. Remaining source files retain their
recorded hashes and licenses. Resource reads validate paths, sizes and hashes.
Generated guidance and file namespaces use Eidova branding. Source attribution
and copyright notices remain in NOTICE and the licensed source records.

Run the following from the MCP repository:

    npm run build:upstream
    npm run check
    npm test
    npm run build
    npm run smoke:stdio
    npm run smoke:package
    npm run benchmark -- --check

Completed locally on 25 November 2026: 121 service tests, type checks and production
builds for both repositories, deterministic runtime generation, built stdio and a
clean 9,494-file package installation. All 11 missing/corrupt-asset diagnostic cases
pass. Discovery and workflow benchmark budgets pass; see [benchmark](BENCHMARK.md).

Website verification passed 24 page/appearance combinations with no accessibility
violations or page errors, six client setup formats, core/full switching, reflow and
text zoom. Source review and two fresh hero copy/rendered-spacing states passed with no
critical or serious findings. Stdio checks cover catalog downloads, local custom
themes and an explicitly configured registry origin. Local HTTP checks cover
both tool profiles and durable, owner-isolated rules/configuration. All 31
theme audits pass. Both complete dependency audits report zero known advisories.

These checks cover local protocol behavior, isolation, validation, resource
integrity and website behavior. Docker and hosted/client-app acceptance were not
rerun for this revision. Deployment and publication were outside these local checks.

## Release boundary

The changes are local until explicitly deployed. A successful local build does
not update a running or hosted server. Follow [deployment](DEPLOYMENT.md) for
coordinated API and website promotion, persistence checks and rollback.
Publishing a package or changing production requires a separate release action.

The service returns source, commands and supplied-evidence reviews. It does not
claim hosted installation, app publication, trusted dashboard capture or
accessibility certification. See [runtime boundaries](RUNTIME-BOUNDARIES.md).
