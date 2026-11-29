/**
 * Component rule files (`docs/components/<component>.md`): what each one may
 * hold, and how the kit shows it to an agent. [BD-1124]
 */

/**
 * The rules section the kit appends after a component's source. It keeps the
 * file's own wording, drops the title, and says once what the trust levels
 * mean so the agent reports an untested rule as untested.
 */
export function formatComponentRulesForKit(componentName: string, content: string): string {
  const body = content.replace(/^#\s+.+\n+/, "").replace(/^## /gm, "#### ");
  return [
    `### Rules for ${componentName}`,
    "",
    "Follow these when you choose or place this component. Each rule ends with its source and trust level. When you follow a rule marked `not yet tested`, tell the person it has not been tested with people yet.",
    "",
    body.trim(),
  ].join("\n");
}

/** A rule file as the principle list returns it. */
export interface ComponentRuleTopic {
  topic?: string | null;
  aliases?: string[];
}

function componentKey(name: string): string {
  // "Radio Group", "radio_group", "RadioGroup" and "radio-group" are one part.
  return name.trim().replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().replace(/[\s_]+/g, "-");
}

/**
 * The rule file topic each name maps to, matched on the topic or an alias,
 * so a team part called "Modal" meets the dialog rules. Names with no rule
 * file are left out, and two names for one file return it once.
 */
export function matchComponentRuleTopics(names: readonly string[], files: readonly ComponentRuleTopic[]): string[] {
  const byKey = new Map<string, string>();
  for (const file of files) {
    if (!file.topic) continue;
    for (const name of [file.topic, ...(file.aliases ?? [])]) byKey.set(componentKey(name), file.topic);
  }
  return [...new Set(names.flatMap((name) => byKey.get(componentKey(name)) ?? []))];
}
