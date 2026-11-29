import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { isString } from "../guards";
import { DEV_TOOLS_INSTALL_COMMAND, DEV_TOOLS_SETUP } from "./dev-tools";

/** Keep the core decision guidance in hosts' truncated instruction and kit prefixes. */
export const DESIGN_TRADEOFF_REMINDER = "For material design choices, explain gains, losses, affected users/team, and fit to known project goals in conversation or handoff, not product UI. Label assumptions; preserve chosen directions.";

/** Explain material design choices using the caller's current project context. */
export const DESIGN_TRADEOFF_RULE = `## Explain design trade-offs

Before choosing or changing a design direction, tell the user what each real option gains and loses, which users or team bear the cost, and why you recommend it for this project's known audience, goals, and constraints. Use a short line per option: "Gain: ...; lose: ...; affects: ...; fits because: ...". Load get-ux-principle with topic "tradeoffs" when deeper guidance is needed.

Use the current conversation and project evidence. Label assumptions and predicted effects. Do not invent research, conversion gains, metrics, or project facts. If the user has already chosen, explain the accepted trade-off without reopening the choice. Keep minor edits brief; this adds no approval step and never excuses an accessibility or safety failure.

Put the explanation in the conversation or requested project handoff, not extra product UI copy. Before presenting the result, check that material gains and losses were communicated and report any changed trade-off.`;

/** Shared scope and evidence contract for agents building with a selected system. */
export const REDESIGN_SCOPE_CONTRACT = `## Match the requested change

Classify the request as repair, polish, or redesign: restore behavior, refine layout, or rebuild layout and components. Follow the user's scope, not analytics-only tool context. Do not downgrade redesign to polish, expand repair, or turn token export/source inspection into a redesign.

Keep the selected design system and assigned icon family/variant unless the user requests a change. Use exact returned icon names/source, never substitute packs, emoji, or invented SVGs. Inventory sections, components, states and responsive layouts; map requested patterns to real system components and record missing primitives.

Plan structural changes and component adoption before redesigning. Rebuild the requested hierarchy, layout and interactions; token swaps and unused imports do not count. Preserve unrelated behavior, accessibility and production/control boundaries.

Preserve all supplied paragraphs, reviews, offer details, links and disclosures, including collapsed answers and inactive tabs, unless the user requests cuts or rewrites. Require a source-to-render content comparison; investigate every omission, not just section counts. A shortened fixture is not a completed page. Label partial prototypes and never treat their checks as full-page evidence.

Compare before/after renders of the same content and states at the same desktop and mobile widths. Show which planned structural changes and component adoption are visible; verify the selected icons, spacing, hierarchy, and working interactions. Copy and accessibility fixes alone do not complete a redesign. Tool calls, generated files, or a source-only review are not visual evidence. If a baseline or rendered check is unavailable, name the missing evidence and report the redesign as unverified. Keep all existing build, accessibility, hover, comprehension, and review gates.`;

/**
 * The first lines of a React kit that can start a project. A small local model
 * plans its build from the top of a long reply and scaffolds Vite by hand when
 * the command sits further down, so the commands lead. [BD-1262]
 */
// The fields of a React kit's handoff that decide how its text opens.
const KIT_START = z.object({
  newProjectCommand: z.string().optional(),
  installCommand: z.string().optional(),
});

function startHere({ newProjectCommand, installCommand }: z.infer<typeof KIT_START>): string {
  if (!isString(newProjectCommand) || !isString(installCommand)) return "";
  return [
    "## Start here",
    "",
    "With no project yet, run these commands first. They create a Vite + React + TypeScript project with Tailwind v4 and the `@/*` alias, then install this design system into `my-app/components/ui/`. Do not run `npm create vite` or `tailwindcss init` instead. In an existing project, run only the last command, in its root.",
    "```bash",
    newProjectCommand,
    "cd my-app",
    installCommand,
    DEV_TOOLS_INSTALL_COMMAND,
    "```",
    DEV_TOOLS_SETUP,
    "",
    "",
  ].join("\n");
}

/** Add the same scope contract to every successful kit's text and structured handoff. */
export function withRedesignContract(result: CallToolResult): CallToolResult {
  if (result.structuredContent?.status !== "completed") return result;
  const kit = KIT_START.safeParse(result.structuredContent);
  const start = kit.success ? startHere(kit.data) : "";
  const instructions = result.structuredContent.buildInstructions;
  const buildInstructions = isString(instructions)
    ? `${instructions}\n\n${REDESIGN_SCOPE_CONTRACT}\n\n${DESIGN_TRADEOFF_RULE}`
    : `${REDESIGN_SCOPE_CONTRACT}\n\n${DESIGN_TRADEOFF_RULE}`;
  return {
    ...result,
    content: [
      ...result.content.map((entry) => entry.type === "text"
        ? { ...entry, text: `${start}${DESIGN_TRADEOFF_REMINDER}\n\n${REDESIGN_SCOPE_CONTRACT}\n\n${entry.text}` }
        : entry),
      { type: "text", text: DESIGN_TRADEOFF_RULE },
    ],
    structuredContent: { ...result.structuredContent, buildInstructions },
  };
}
