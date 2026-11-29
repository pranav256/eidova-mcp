import {
  PROJECT_RULE_NAME_MAX_CHARS,
  projectRuleKindValues,
} from "./schema";

export { PROJECT_RULE_NAME_MAX_CHARS };

/** One kind of project rule: the guidelines, a part rule, a brand-wide ban or a spec. [BD-1052] */
export type ProjectRuleKind = (typeof projectRuleKindValues)[number];

/** Where one rule lives in a project. An empty screen or part means it is not tied to one. */
export interface ProjectRuleSlot {
  kind: ProjectRuleKind;
  screen: string;
  part: string;
}

/** One saved rule or spec, with its text. */
export interface ProjectRuleEntry extends ProjectRuleSlot {
  markdown: string;
}

/**
 * What one screen needs from a project [BD-1052]: the guidelines, the rules
 * for the parts it uses, the brand-wide bans and the specs on it.
 */
export interface ProjectScreenContext {
  guidelines: string;
  /** `use`, `never` and `pairing` rules, the brand-wide bans first. */
  rules: ProjectRuleEntry[];
  /** Specs on the screen, the whole-screen ones first. */
  specs: ProjectRuleEntry[];
  /** Parts with saved rules this answer leaves out, by name only, so the agent can ask for them. */
  otherParts: string[];
  /**
   * Other screens that hold specs, by name only, so a project whose specs sit
   * elsewhere never reads as empty. A server older than BD-1056 leaves it out.
   */
  specScreens?: string[];
}

/**
 * A screen or part name as the store keeps it: trimmed, lower case, with runs
 * of white space made one space. "Sign up" and "sign  up" name one screen.
 */
export function normalizeRuleName(name: string | undefined): string {
  return (name ?? "").trim().toLowerCase().replace(/\s+/g, " ");
}

/** The slot a save asks for, or the reason it cannot be saved. */
export type SlotResult = { slot: ProjectRuleSlot } | { error: string };

/**
 * Works out which slot a save fills. Without a kind, a screen means a spec and
 * nothing at all means the guidelines; a part alone needs its kind named,
 * because use, never and pairing are three different rules.
 */
export function resolveProjectRuleSlot(input: {
  kind?: ProjectRuleKind;
  screen?: string;
  part?: string;
}): SlotResult {
  const screen = normalizeRuleName(input.screen);
  const part = normalizeRuleName(input.part);
  if (screen.length > PROJECT_RULE_NAME_MAX_CHARS || part.length > PROJECT_RULE_NAME_MAX_CHARS) {
    return { error: `A screen or part name can be ${PROJECT_RULE_NAME_MAX_CHARS} characters at most.` };
  }
  const kind = input.kind ?? (screen ? "spec" : part ? undefined : "guidelines");
  if (!kind) {
    return { error: 'Name the kind of rule for this part: "use", "never" or "pairing".' };
  }
  if (kind === "spec" && !screen) return { error: "A spec needs the screen it belongs to." };
  if (kind !== "spec" && screen) {
    return { error: 'Only a spec belongs to one screen. Drop the screen, or save it as kind "spec".' };
  }
  if (kind === "guidelines" && part) return { error: "Guidelines cover the whole project, so they take no part." };
  if ((kind === "use" || kind === "pairing") && !part) {
    return { error: `A "${kind}" rule needs the part or value it is about.` };
  }
  return { slot: { kind, screen, part } };
}
