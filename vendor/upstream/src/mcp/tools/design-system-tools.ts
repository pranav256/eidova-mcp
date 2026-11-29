import { z } from "zod";
import { GUARDRAILS_SETUP_MD } from "../guardrails";
import {
  buildDsHtmlKit,
  DS_KIT_CSS,
  DS_KIT_EXAMPLE_HTML,
  HTML_KIT_CONDUCT_MD,
  HOST_ISOLATION_CSS_TEMPLATE,
  HOVER_POLICY,
  INLINE_COMPOSITION_POLICY,
  INLINE_HIERARCHY_POLICY,
  INLINE_TEXT_COLOR_POLICY,
  MINIMUM_TEXT_CONTRAST,
} from "../html-kit";
import { tokensCssToDtcgJson } from "../dtcg";
import { withRedesignContract } from "../redesign-contract";
import { catalogKitIcons, selectedIconSchema, withSelectedKitIcons, type SelectedKitIcons } from "../selected-icon-handoff";
import { buildStoreScreenshotFiles, storeScreenshotInstructions, storeScreenshotText } from "../store-screenshots";
import { formatComponentRulesForKit, matchComponentRuleTopics } from "../component-rules";
import { buildDsComponentCss, DS_PREVIEW_WIDGET_URI } from "../preview-html";
import type { McpAuthContext, RegisterToolDeps } from "./shared";
import {
  ANTI_MOCKUP_MD,
  APP_BASE_URL,
  buildKitOutputSchema,
  BUILD_TARGET_RULE,
  codingHostName,
  CONTEXT_ARG,
  PREVIEW_OUTPUT_SCHEMA,
  READ_ONLY_TOOL_ANNOTATIONS,
  REGISTRY_BASE_URL,
  REQUIREMENTS_MD,
} from "./shared";
import {
  fetchCatalog,
  fetchCatalogTokensCss,
  tokensCssFromRegistry,
  type RegistryFile,
} from "../catalog-tokens";
import { densityKitNote } from "../../inspection/density";

const SHADCN_INIT_IF_MISSING = "[ -f components.json ] || npx shadcn@latest init -d -y";
// -y -o: without them `add` asks "install a new style?" and "button.tsx already exists, overwrite?",
// and an agent with no terminal input stalls. -o replaces existing components/ui files.
const SHADCN_ADD = "npx shadcn@latest add -y -o";
const SAFE_COMPONENT_NAME_RE = /^[a-z0-9][a-z0-9-]*$/i;

/**
 * Creates a new Vite + React + TypeScript project with Tailwind v4, the `@/*`
 * alias and components.json in one non-interactive step. A local model that
 * hand-builds the project leaves the alias out, and `shadcn init` then stops.
 * [BD-1262]
 */
function newProjectCommand(library: "base" | "radix"): string {
  return `npx shadcn@latest init -t vite -b ${library} -p nova -n my-app -y --no-monorepo`;
}

function installCommandWithInit(installCommand: string, prepare: string): string {
  return `${prepare}\n\n${installCommand}`;
}

function authHeaders(authContext?: McpAuthContext): HeadersInit {
  if (!authContext) return {};
  const bearer = authContext.kind === "api-key" ? authContext.apiKey : authContext.accessToken;
  return { Authorization: `Bearer ${bearer}` };
}

/**
 * Token stylesheet for a *generated project* DS (vs a catalog DS). A freshly
 * created system has only a projectId, not a catalog id, so its tokens live in
 * the project's shadcn registry, not under /registry/<id>/. Lets
 * get-design-system-kit target html exports a custom DS for inline (canvas/artifact) builds
 * where the shadcn install can't run. [BD-146]
 */

async function fetchProjectTokensCss(
  projectId: string,
  apiFetch: typeof fetch,
  authContext?: McpAuthContext,
): Promise<{ tokensCss: string; name?: string; files: RegistryFile[]; iconLibrary?: SelectedKitIcons } | null> {
  try {
    const res = await apiFetch(`${APP_BASE_URL}/api/projects/${projectId}/registry/all.json`, {
      headers: authHeaders(authContext),
    });
    if (!res.ok) return null;
    // SAFETY: the JSON contract of this payload; the producing side owns the shape.
    const json = (await res.json()) as Parameters<typeof tokensCssFromRegistry>[0] & { name?: string; meta?: { iconLibrary?: unknown } };
    const parsedIcons = selectedIconSchema.safeParse(json.meta?.iconLibrary);
    return { tokensCss: tokensCssFromRegistry(json), name: json.name, files: json.files ?? [], iconLibrary: parsedIcons.success ? parsedIcons.data : undefined };
  } catch (err) {
    // Null reads as "project has no registry" to the caller; log so a dead
    // fetch is distinguishable (warn/error go to stderr, stdio-safe).
    console.warn(`fetchProjectTokensCss(${projectId}) failed`, err);
    return null;
  }
}

function completedHtmlKitStructuredContent(
  name: string,
  viewUrl: string,
  tokensCss: string,
  componentMaterialCss = "",
) {
  return {
    status: "completed",
    name,
    viewUrl,
    buildInstructions: HTML_KIT_CONDUCT_MD,
    requiredWrapperClass: "ds" as const,
    requiredComponentClassPrefix: "ds-" as const,
    customCssScope: "layout-only" as const,
    hoverPolicy: HOVER_POLICY,
    hostIsolationCssTemplate: HOST_ISOLATION_CSS_TEMPLATE,
    minimumTextContrast: MINIMUM_TEXT_CONTRAST,
    textColorPolicy: INLINE_TEXT_COLOR_POLICY,
    hierarchyPolicy: INLINE_HIERARCHY_POLICY,
    compositionPolicy: INLINE_COMPOSITION_POLICY,
    componentCss: DS_KIT_CSS,
    componentMaterialCss,
    componentExampleHtml: DS_KIT_EXAMPLE_HTML,
    tokensCss,
  };
}

const DS_INDEX_SCHEMA = z.object({
  baseComponents: z.array(z.object({ name: z.string() })).optional(),
});

/**
 * Names of the DS's Base UI variant registry items (`<name>-base`), read from
 * the DS index.json. Empty set = the DS has no Base UI port yet, so the docs
 * tool falls back to the Radix install command with a note. [BD-210]
 */
async function fetchBaseVariantNames(designSystemId: string): Promise<Set<string>> {
  try {
    const res = await fetch(`${REGISTRY_BASE_URL}/${designSystemId}/index.json`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return new Set();
    const parsed = DS_INDEX_SCHEMA.safeParse(await res.json());
    if (!parsed.success) return new Set();
    return new Set((parsed.data.baseComponents ?? []).map((c) => c.name));
  } catch {
    // Registry unreachable or index malformed: same as "no Base UI port", and
    // the docs tool falls back to the Radix command with a note (see doc above).
    return new Set();
  }
}

export function registerDesignSystemTools({
  server,
  provider,
  tracked,
  authContext,
  apiFetch = globalThis.fetch,
}: RegisterToolDeps): void {
  const getHtmlKit = async ({
    designSystemId,
    projectId,
    context,
  }: {
    designSystemId?: string;
    projectId?: string;
    context?: string;
  }) => tracked("get-design-system-kit", { target: "html", designSystemId, projectId, context }, async () => {
    if (projectId) {
      const viewUrl = `${APP_BASE_URL}/projects/${projectId}`;
      const host = codingHostName(server);
      if (host) {
        return {
          content: [{
            type: "text" as const,
            text: `You appear to be in ${host}, a coding environment with a filesystem. Do not use the inline HTML kit for this generated project. Call \`get-design-system-status\` with projectId \`${projectId}\` and run the React install command it returns.`,
          }],
          structuredContent: { status: "error", name: `Project ${projectId.slice(0, 8)}`, viewUrl, tokensCss: "" },
        };
      }
      const result = await fetchProjectTokensCss(projectId, apiFetch, authContext);
      if (!result?.tokensCss) {
        return {
          content: [{ type: "text" as const, text: `Could not load tokens for project "${projectId}". It may still be generating, or the id is wrong. Check ${viewUrl}.` }],
          structuredContent: { status: "error", name: `Project ${projectId.slice(0, 8)}`, viewUrl, tokensCss: "" },
        };
      }
      const componentKit = buildDsComponentCss(result.files);
      const name = result.name ?? `Project ${projectId.slice(0, 8)}`;
      const text = buildDsHtmlKit({
        name,
        tokensCss: result.tokensCss,
        viewUrl,
        source: { kind: "project", projectId },
        componentKit,
      });
      return withSelectedKitIcons({
        content: [{ type: "text" as const, text }],
        structuredContent: completedHtmlKitStructuredContent(
          name,
          viewUrl,
          result.tokensCss,
          componentKit.css,
        ),
      }, result.iconLibrary);
    }
    if (!designSystemId) {
      return {
        content: [{ type: "text" as const, text: "For target html, pass either a catalog designSystemId (from find-design-system) or a projectId (from create-design-system)." }],
        structuredContent: { status: "error", name: "Missing design system", tokensCss: "", buildInstructions: "For target html, pass either a catalog designSystemId (from find-design-system) or a projectId (from create-design-system)." },
      };
    }
    const ds = await provider.getDesignSystemById(designSystemId, {
      includeComponents: false,
      includeHtml: true,
    });
    if (!ds) {
      return {
        content: [{ type: "text" as const, text: `Design system "${designSystemId}" not found. Call find-design-system first to get a valid id, or pass a projectId for a generated system.` }],
        structuredContent: { status: "error", name: designSystemId, tokensCss: "" },
      };
    }
    const viewUrl = `${APP_BASE_URL}/design-systems/${designSystemId}`;
    const icons = await catalogKitIcons(ds.metadata, provider);
    const host = codingHostName(server);
    const steer = host
      ? `> ⚠️ **You appear to be in ${host}, a coding environment with a filesystem.** Call \`get-design-system-kit\` with \`target: "react"\` and run the shadcn install instead of shipping a standalone HTML file. The HTML target is only for inline chat canvases (ChatGPT / Claude artifacts) that cannot run a build.\n\n`
      : "";

    if (ds.metadata.html) {
      const intro = `Framework-free HTML/CSS version of **${ds.metadata.title}**. One self-contained document: every component rendered with the exact compiled CSS inline, no JS, no build. Render it directly in a ChatGPT canvas / Claude artifact, or lift the markup + \`<style>\` you need. Full live showcase: ${viewUrl}\n\n`;
      const longestRun = Math.max(0, ...[...ds.metadata.html.matchAll(/`+/g)].map((m) => m[0].length));
      const fence = "`".repeat(Math.max(3, longestRun + 1));
      const { tokensCss, files } = await fetchCatalog(designSystemId);
      const componentMaterialCss = buildDsComponentCss(files).css;
      return withSelectedKitIcons({
        // Put the mandatory conduct block before the potentially huge stored
        // document so hosted agents cannot truncate it away. [BD-240]
        content: [{ type: "text" as const, text: `${steer}${intro}${HTML_KIT_CONDUCT_MD}\n\n${fence}html\n${ds.metadata.html}\n${fence}` }],
        structuredContent: completedHtmlKitStructuredContent(
          ds.metadata.title,
          viewUrl,
          tokensCss,
          componentMaterialCss,
        ),
      }, icons);
    }

    const { tokensCss, files } = await fetchCatalog(designSystemId);
    if (!tokensCss) {
      return {
        content: [{ type: "text" as const, text: `Could not load tokens for "${designSystemId}". The full live showcase is at ${viewUrl}.` }],
        structuredContent: { status: "error", name: ds.metadata.title, viewUrl, tokensCss: "" },
      };
    }
    const componentKit = buildDsComponentCss(files);
    const text = buildDsHtmlKit({
      name: ds.metadata.title,
      tokensCss,
      viewUrl,
      source: { kind: "catalog", designSystemId },
      componentKit,
    });
    return withSelectedKitIcons({
      content: [{ type: "text" as const, text: steer + text }],
      structuredContent: completedHtmlKitStructuredContent(
        ds.metadata.title,
        viewUrl,
        tokensCss,
        componentKit.css,
      ),
    }, icons);
  });

  /**
   * DTCG target: the token sheet as a W3C Design Tokens document.
   *
   * Unlike the other targets this ships no components, because DTCG describes
   * tokens only. It is what lets a Better Design system leave for a design
   * tool: Style Dictionary, Tokens Studio, Terrazzo, and the Figma plugins
   * that create variables all read this one format. [BD-517]
   */
  /**
   * Loads the token sheet a token-only target reads: a generated project's, or
   * a catalog system's from the registry, the same source the react and html
   * targets read. Null when the caller named neither.
   */
  const loadTokenSource = async ({ designSystemId, projectId }: { designSystemId?: string; projectId?: string }) => {
    if (projectId) {
      const result = await fetchProjectTokensCss(projectId, apiFetch, authContext);
      return {
        tokensCss: result?.tokensCss,
        name: result?.name ?? `Project ${projectId.slice(0, 8)}`,
        viewUrl: `${APP_BASE_URL}/projects/${projectId}`,
        icons: result?.iconLibrary,
      };
    }
    if (!designSystemId) return null;
    const ds = await provider.getDesignSystemById(designSystemId, { includeComponents: false, includeHtml: false });
    return {
      tokensCss: await fetchCatalogTokensCss(designSystemId),
      name: ds?.metadata.title ?? designSystemId,
      viewUrl: `${APP_BASE_URL}/design-systems/${designSystemId}`,
      icons: ds ? await catalogKitIcons(ds.metadata, provider) : undefined,
    };
  };

  const getDtcgKit = async ({
    designSystemId,
    projectId,
    context,
  }: {
    designSystemId?: string;
    projectId?: string;
    context?: string;
  }) => tracked("get-design-system-kit", { target: "dtcg", designSystemId, projectId, context }, async () => {
    const source = await loadTokenSource({ designSystemId, projectId });
    if (!source) {
      return {
        content: [{ type: "text" as const, text: "For target dtcg, pass either a catalog designSystemId (from find-design-system) or a projectId (from create-design-system)." }],
        structuredContent: { status: "error", name: "Missing design system", tokensCss: "", buildInstructions: "For target dtcg, pass either a catalog designSystemId (from find-design-system) or a projectId (from create-design-system)." },
      };
    }
    const { tokensCss, name, viewUrl, icons } = source;

    if (!tokensCss) {
      return {
        content: [{ type: "text" as const, text: `Could not load tokens for "${projectId ?? designSystemId}". A generated project may still be building. Check ${viewUrl}.` }],
        structuredContent: { status: "error", name, viewUrl, tokensCss: "" },
      };
    }

    const tokensJson = tokensCssToDtcgJson(tokensCss, name);
    const text = [
      `# ${name} design tokens (DTCG)`,
      "",
      "Write the JSON below to `tokens.json`. It is the W3C Design Tokens format, so it imports directly into Style Dictionary, Tokens Studio, Terrazzo, and Figma plugins that create variables.",
      "",
      'Colors are oklch, with a `hex` fallback, and a size, a time or a shadow arrives as the format\'s own value object. A CSS value the format cannot state, a `calc()` or a `var()`, keeps its string and carries no `$type`. Dark-mode values, when the system has them, sit in the top-level group marked `$extensions["com.better-design.mode"] = "dark"`, which is named `dark` unless a token of the system already owns that name. A name that is both a value and a group keeps its own value under `DEFAULT`.',
      "",
      "```json",
      tokensJson,
      "```",
      "",
      `Source: ${viewUrl}`,
    ].join("\n");

    return withSelectedKitIcons({
      content: [{ type: "text" as const, text }],
      structuredContent: { status: "completed" as const, name, viewUrl, tokensCss, tokensJson },
    }, icons);
  });

  /**
   * Store screenshots target: slide files styled from the system's tokens and
   * a render script that writes App Store and Google Play PNG files on the
   * user's own machine. Open to every plan, because nothing renders here.
   * [BD-966]
   */
  const getStoreScreenshots = async ({
    designSystemId,
    projectId,
    context,
  }: {
    designSystemId?: string;
    projectId?: string;
    context?: string;
  }) => tracked("get-design-system-kit", { target: "store-screenshots", designSystemId, projectId, context }, async () => {
    const source = await loadTokenSource({ designSystemId, projectId });
    if (!source?.tokensCss) {
      const reason = source
        ? `Could not load tokens for "${projectId ?? designSystemId}". A generated project may still be building. Check ${source.viewUrl}.`
        : "For target store-screenshots, pass either a catalog designSystemId (from find-design-system) or a projectId (from create-design-system).";
      return {
        content: [{ type: "text" as const, text: reason }],
        structuredContent: { status: "error", name: source?.name ?? "Missing design system", tokensCss: "" },
      };
    }
    const files = buildStoreScreenshotFiles(source.tokensCss);
    const instructions = storeScreenshotInstructions(source.name);
    return {
      content: [{ type: "text" as const, text: storeScreenshotText(source.name, files) }],
      structuredContent: {
        status: "completed" as const,
        name: source.name,
        viewUrl: source.viewUrl,
        tokensCss: source.tokensCss,
        buildInstructions: instructions,
        screenshotFiles: files,
      },
    };
  });

  server.registerTool(
    "get-design-system-kit",
    {
      title: "Get a Design System Build Kit",
      description: `Return the correct build kit for a design system through one capability-based entry point.

Use \`target: "react"\` whenever the host can write files and run a terminal. It returns the shadcn install command and real React components. Use \`target: "html"\` only for pure inline canvases or artifacts where npm and a build step are unavailable; it returns the framework-free token and component CSS kit.

For \`target: "html"\`, the returned class contract is mandatory, including inside a host-provided visualization workflow: paste the kit CSS verbatim, keep \`class="ds"\` on the artifact root, and keep \`ds-*\` component classes on interactive controls. App-specific classes may sit alongside them for layout only; never rename or replace the \`ds-*\` classes. Before presenting, inspect the artifact source and revise it if either \`class="ds"\` or \`ds-\` is absent. Put hover-only CSS inside \`@media (hover: hover) and (pointer: fine)\` and never let hover move a control or override its selected/pressed styling.

Inline canvases also inject their own semantic-element colors. Replace \`APP_ROOT\` in \`hostIsolationCssTemplate\` with the artifact's real root selector and paste it after host/base CSS. Inspect rendered text against its computed background and fix anything below 4.5:1 contrast before presenting. Do not stretch cards to fill the canvas or turn every group into a card or pill.

Reuse the selected design system ID or generated \`projectId\`. If none is selected, obtain a design system ID from \`find-design-system\` first. A redesign does not authorize changing the selected system or its assigned icons.

For the React target, calling with a designSystemId returns ONE shadcn command that
installs every component (globals + all UI primitives) into components/ui/ in
one shot. Run that command before writing feature code so the agent has the
full component library available.

Pass 'component' only when the user explicitly asks to inspect or customise a
specific component's source code. In that mode the tool returns the requested
components, a scoped install command, and their source code.

Base UI (@base-ui/react) is the default flavor. BEFORE installing, inspect the
user's project: if package.json has any @radix-ui/* dependency (or
components/ui already imports @radix-ui), pass 'library: "radix"' to match their
existing setup; otherwise use the default Base UI. Both flavors install to the
same components/ui/ paths.

${BUILD_TARGET_RULE}`,
      inputSchema: z.object({
        target: z.enum(["react", "html", "dtcg", "store-screenshots"])
          .describe('Required build target: React components, framework-free HTML, DTCG tokens, or store screenshot files.'),
        designSystemId: z.string().min(1).optional().describe('Catalog design system ID from find-design-system. Required for target react; for every other target pass this or projectId.'),
        projectId: z.string().min(1).optional().describe('Generated project ID from create-design-system / get-design-system-status. Supported with every target but react.'),
        component: z.union([z.string(), z.array(z.string())]).optional()
          .describe('React target only. Pass only when the user asks to inspect specific component source code. Omit to scaffold the entire design system.'),
        library: z.enum(["radix", "base-ui"]).optional()
          .describe('React target only, default "base-ui". Pass "radix" when the project already uses Radix primitives.'),
        context: CONTEXT_ARG,
      }),
      outputSchema: buildKitOutputSchema(),
      annotations: READ_ONLY_TOOL_ANNOTATIONS,
      // This tool returns build instructions, not a visual preview. Attaching
      // the preview template makes ChatGPT render a large visual card;
      // when that preview is unavailable the user sees a large blank card even
      // though the kit succeeded. preview-design-system remains the dedicated
      // interactive preview path. [BD-240]
    },
    async ({ target, designSystemId, projectId, component, library, context }) => {
      if (target !== "react" && target !== "html" && target !== "dtcg" && target !== "store-screenshots") {
        return {
          content: [{ type: "text" as const, text: `Unknown target "${target}".` }],
          structuredContent: { status: "error", name: "Unknown target", tokensCss: "" },
        };
      }
      if (target === "html") {
        return withRedesignContract(await getHtmlKit({ designSystemId, projectId, context }));
      }
      if (target === "dtcg") {
        return withRedesignContract(await getDtcgKit({ designSystemId, projectId, context }));
      }
      if (target === "store-screenshots") {
        return getStoreScreenshots({ designSystemId, projectId, context });
      }
      if (!designSystemId) {
        return {
          content: [{ type: "text" as const, text: 'For target "react", pass a catalog designSystemId from find-design-system.' }],
          structuredContent: { status: "error", name: "Missing design system", tokensCss: "", buildInstructions: 'For target "react", pass a catalog designSystemId from find-design-system.' },
        };
      }
      return withRedesignContract(await tracked("get-design-system-kit", { target: "react", designSystemId, component, library, context }, async () => {
        const requestedComponentNames = component
          ? (Array.isArray(component) ? component : [component])
          : undefined;
        const system = await provider.getDesignSystemById(designSystemId, {
          includeComponents: true,
          includeComponentCode: Boolean(component),
          componentNames: requestedComponentNames,
        });
        if (!system) {
          return {
            content: [{ type: "text" as const, text: `Design system '${designSystemId}' not found.` }],
            structuredContent: { status: "error", name: designSystemId, tokensCss: "" },
          };
        }

        const { metadata, components: allComponents } = system;
        const icons = await catalogKitIcons(metadata, provider);
        const previewViewUrl = `${APP_BASE_URL}/design-systems/${metadata.id}`;
        const previewStructured = {
          status: "completed",
          name: metadata.title,
          viewUrl: previewViewUrl,
          tokensCss: await fetchCatalogTokensCss(metadata.id),
        };

        const header: string[] = [
          `# ${metadata.title}\n`,
          `**Description:** ${metadata.description}`,
          `**Personality:** ${metadata.personality.join(", ")}`,
          `**Industry:** ${metadata.industry.join(", ")}`,
        ];
        if (metadata.primaryColor) header.push(`**Primary Color:** ${metadata.primaryColor}`);
        if (metadata.borderRadius) header.push(`**Border Radius:** ${metadata.borderRadius}`);
        if (metadata.font) header.push(`**Font:** ${metadata.font}`);
        const densityNote = densityKitNote(previewStructured.tokensCss);
        if (densityNote) header.push(densityNote);
        header.push(`**Preview (see it live):** ${APP_BASE_URL}/design-systems/${metadata.id}`);

        // Base UI flavor: swap each component for its `<name>-base` registry
        // twin when the DS ships one. Same components/ui/ paths on install;
        // only the primitive library underneath changes. [BD-210]
        const wantsBase = library !== "radix";
        const baseNames = wantsBase
          ? await fetchBaseVariantNames(metadata.id)
          : new Set<string>();
        const baseUnavailableNote =
          wantsBase && baseNames.size === 0
            ? `\n> Note: ${metadata.title} has no Base UI port yet, so the commands below install the Radix components.\n`
            : "";
        const toInstallName = (name: string): string =>
          baseNames.has(`${name}-base`) ? `${name}-base` : name;
        const describeInstall = (installNames: string[]) => {
          const componentInstallNames = installNames.filter((name) => name !== "globals");
          const baseCount = componentInstallNames.filter((name) => name.endsWith("-base")).length;
          const plainCount = componentInstallNames.length - baseCount;

          if (!wantsBase) {
            return {
              installLibrary: "radix" as const,
              installNote: "This installs the Radix flavor (matched to the project's existing Radix primitives).",
            };
          }

          if (baseNames.size === 0) {
            return {
              installLibrary: "radix" as const,
              installNote: "This installs the Radix flavor because this design system has no Base UI port yet.",
            };
          }

          if (baseCount > 0 && plainCount > 0) {
            return {
              installLibrary: "mixed" as const,
              installNote: 'This installs the Base UI flavor where available, plus plain registry entries for components without a Base UI twin. If the project uses Radix, re-run this tool with `library: "radix"` instead.',
            };
          }

          if (baseCount > 0) {
            return {
              installLibrary: "base-ui" as const,
              installNote: 'This installs the Base UI flavor (the default). If the project uses Radix, re-run this tool with `library: "radix"` instead.',
            };
          }

          return {
            installLibrary: "radix" as const,
            installNote: "This installs plain registry entries because the requested components do not have Base UI twins yet.",
          };
        };

        if (!component) {
          const componentInstallNames = allComponents
            .map((c) => c.name)
            .filter((name) => name !== "globals")
            .map(toInstallName)
            .sort();
          const installNames = [
            "globals",
            ...componentInstallNames,
          ];
          const { installLibrary, installNote } = describeInstall(installNames);
          const aggregateName = wantsBase && baseNames.size > 0 ? "all-base" : "all";
          const installUrl = `${REGISTRY_BASE_URL}/${metadata.id}/${aggregateName}.json`;
          const installCommand = `${SHADCN_ADD} ${installUrl}`;
          const structuredInstallCommand = installCommandWithInit(installCommand, SHADCN_INIT_IF_MISSING);
          const createCommand = newProjectCommand(aggregateName === "all-base" ? "base" : "radix");
          const parts = [
            ...header,
            "\n## Scaffold the full design system\n",
            ...(baseUnavailableNote ? [baseUnavailableNote] : []),
            "_This is the React target, the right choice whenever you have a filesystem + terminal. Build real components from `components/ui/`. Use this same tool with `target: \"html\"` only for inline chat canvases (ChatGPT / Claude artifacts) that cannot run a build._\n",
            REQUIREMENTS_MD,
            `In an existing project, run these commands in its root. The first readies the project for shadcn and does nothing when \`components.json\` exists; the second installs **all ${installNames.length} pieces** (globals.css + ${componentInstallNames.length} components) into \`components/ui/\` from one aggregate registry item. \`-o\` replaces any file already in \`components/ui/\`, so commit local edits first:`,
            "```bash",
            `# 1. Ready the project for shadcn. Does nothing when components.json exists.`,
            SHADCN_INIT_IF_MISSING,
            "",
            `# 2. Install Better Design's full DS into components/ui/`,
            installCommand,
            "```",
            `\n_${installNote}_`,
            ANTI_MOCKUP_MD,
            "\nAfter the install completes, read files from `components/ui/` directly when writing feature code. Do not ask this tool for component source unless the user wants to inspect or customise a specific file.",
            "\n## Included components\n",
            installNames.map((n) => `- \`${n}\``).join("\n"),
            "\n" + GUARDRAILS_SETUP_MD,
          ];

          return withSelectedKitIcons({
            content: [{ type: "text" as const, text: parts.join("\n") }],
            structuredContent: {
              ...previewStructured,
              installCommand: structuredInstallCommand,
              newProjectCommand: createCommand,
              installLibrary,
              installNote,
            },
          }, icons);
        }

        const componentNames = Array.isArray(component) ? component : [component];
        const components = allComponents.filter((c) => componentNames.includes(c.name));
        const resolvedNames = components.map((c) => c.name);

        if (resolvedNames.length === 0) {
          const requestedNames = componentNames
            .filter((name) => SAFE_COMPONENT_NAME_RE.test(name))
            .map((name) => `- \`${name}\``);
          return {
            content: [{
              type: "text" as const,
              text: [
                `No matching components found in ${metadata.title}.`,
                ...(requestedNames.length > 0 ? ["", "Requested components:", ...requestedNames] : []),
                "",
                "Available components:",
                ...allComponents.map((c) => `- \`${c.name}\``),
              ].join("\n"),
            }],
            structuredContent: {
              status: "error",
              name: metadata.title,
              viewUrl: previewViewUrl,
              tokensCss: previewStructured.tokensCss,
            },
          };
        }

        const scopedInstallNames = resolvedNames.map((name) => toInstallName(name));
        const { installLibrary, installNote } = describeInstall(scopedInstallNames);
        const scopedUrls = scopedInstallNames
          .map((name) => `${REGISTRY_BASE_URL}/${metadata.id}/${name}.json`)
          .join(" \\\n  ");
        const installCommand = `${SHADCN_ADD} \\\n  ${scopedUrls}`;
        const structuredInstallCommand = installCommandWithInit(installCommand, SHADCN_INIT_IF_MISSING);

        const parts = [
          ...header,
          "\n## Install just these components\n",
          ...(baseUnavailableNote ? [baseUnavailableNote] : []),
          REQUIREMENTS_MD,
          "```bash",
          `# Ready the project for shadcn (does nothing when components.json exists)`,
          SHADCN_INIT_IF_MISSING,
          "",
          installCommand,
          "```",
          `\n_${installNote}_`,
          ANTI_MOCKUP_MD,
          "\n---\n",
        ];

        // A missing rule file, or a failed lookup, still returns the source. [BD-1124]
        // One list call, then a fetch only for components that have a rule file.
        const ruleFiles = await provider.listPrinciples("components").catch(() => []);
        const componentRules = await Promise.all(components.map((comp) => {
          const [topic] = matchComponentRuleTopics([comp.name], ruleFiles);
          return topic ? provider.getPrincipleByTopic(topic, "components").catch(() => null) : null;
        }));

        for (const [index, comp] of components.entries()) {
          const name = comp.name.charAt(0).toUpperCase() + comp.name.slice(1);
          parts.push(`## ${name}`);
          if (comp.description) parts.push(`**Description:** ${comp.description}`);
          parts.push("");
          parts.push("```tsx");
          parts.push(comp.code);
          parts.push("```");
          parts.push("");
          const rules = componentRules[index];
          if (rules) {
            parts.push(formatComponentRulesForKit(comp.name, rules.content));
            parts.push("");
          }
        }

        return withSelectedKitIcons({
          content: [{ type: "text" as const, text: parts.join("\n") }],
          structuredContent: {
            ...previewStructured,
            installCommand: structuredInstallCommand,
            installLibrary,
            installNote,
          },
        }, icons);
      }));
    },
  );

  server.registerTool(
    "preview-design-system",
    {
      title: "Preview a Design System",
      description: `Show the user a visual preview of a design system from the catalog (use the id from 'find-design-system'). Returns a token-true HTML preview: palette, typography, buttons, card, input, badge, plus a link to the full live showcase. Use this when the user wants to SEE a design system before installing it.`,
      inputSchema: z.object({
        designSystemId: z.string().min(1).describe("Design system id from find-design-system, e.g. 'linear', 'editorial-warm'."),
        context: CONTEXT_ARG,
      }),
      outputSchema: PREVIEW_OUTPUT_SCHEMA,
      annotations: READ_ONLY_TOOL_ANNOTATIONS,
      _meta: {
        ui: { resourceUri: DS_PREVIEW_WIDGET_URI },
        "ui/resourceUri": DS_PREVIEW_WIDGET_URI,
        "openai/outputTemplate": DS_PREVIEW_WIDGET_URI,
        "openai/toolInvocation/invoking": "Building the preview...",
        "openai/toolInvocation/invoked": "Preview ready",
      },
    },
    async ({ designSystemId, context }) => tracked("preview-design-system", { designSystemId, context }, async () => {
      const ds = await provider.getDesignSystemById(designSystemId, {
        includeComponents: false,
      });
      if (!ds) {
        return {
          content: [{ type: "text" as const, text: `Design system "${designSystemId}" not found. Call find-design-system first to get a valid id.` }],
          structuredContent: { status: "error", name: designSystemId, tokensCss: "" },
        };
      }
      const tokensCss = await fetchCatalogTokensCss(designSystemId);
      const viewUrl = `${APP_BASE_URL}/design-systems/${designSystemId}`;
      if (!tokensCss) {
        return {
          content: [{ type: "text" as const, text: `Could not load tokens for "${designSystemId}". The full live showcase is at ${viewUrl}.` }],
          structuredContent: { status: "error", name: ds.metadata.title, viewUrl, tokensCss: "" },
        };
      }
      // Canonical preview is the interactive widget (_meta outputTemplate); do not
      // ask the model to hand-render an HTML artifact — a token document never
      // matches the DS's real shadows/material and looks like a flat copy. [BD-121]
      const text = [
        `# ${ds.metadata.title}`,
        "",
        ds.metadata.description,
        "",
        `Full live showcase (every component): ${viewUrl}`,
        "",
        `Do NOT hand-build or render an HTML/React preview of this design system; it will not match the real components. The preview widget already shows it, and ${viewUrl} has the full showcase.`,
      ].join("\n");
      return {
        content: [{ type: "text" as const, text }],
        structuredContent: {
          status: "completed",
          name: ds.metadata.title,
          viewUrl,
          // Real screenshot of the showcase for the self-contained widget.
          shotUrl: `${APP_BASE_URL}/api/og/preview?id=${encodeURIComponent(designSystemId)}`,
          tokensCss,
        },
      };
    }),
  );

}
