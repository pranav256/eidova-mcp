// Pure helpers for turning a generated `globals.css` into shadcn's cssVars
// structure for the per-project registry (`/:id/registry/all.json`). Kept
// dependency-free so they are unit-testable in isolation. [BD-118]

// Pull `:root { ... }` and `.dark { ... }` blocks out of the generated globals.css and turn
// them into shadcn's cssVars structure. shadcn merges these into whichever file
// `tailwind.css` in the caller's components.json points to (e.g. src/app/globals.css).
/** A parsed block of CSS custom properties. */
export interface CssVarBlock {
  [name: string]: string;
}

/** The three variable scopes a globals.css declares. */
export interface ParsedCssVars {
  theme: CssVarBlock;
  light: CssVarBlock;
  dark: CssVarBlock;
}

/**
 * Removes every `/* ... *\/` comment, as `/\/\*[\s\S]*?\*\//g` would, in
 * one pass. The regex rescanned the rest of the sheet from every unclosed
 * `/*`, so a fetched sheet of them took time with the square of its length;
 * once no `*\/` follows, no later comment can close either. [BD-994]
 */
export function stripCssComments(css: string): string {
  let out = "";
  let from = 0;
  for (;;) {
    const open = css.indexOf("/*", from);
    if (open === -1) break;
    const close = css.indexOf("*/", open + 2);
    if (close === -1) break;
    out += css.slice(from, open);
    from = close + 2;
  }
  return out + css.slice(from);
}

/** Reads the :root/.dark custom-property blocks out of a globals.css. */
export function parseCssVars(css: string): ParsedCssVars {
  // SAFETY: the empty default is never read; the provider always supplies a value.
  const out = { theme: {}, light: {} as Record<string, string>, dark: {} as Record<string, string> };
  // Each block runs from `selector {` to the first `}`, as `[^}]*\}` did.
  // Finding that brace with indexOf, and stopping once none is left, keeps a
  // sheet of unclosed blocks linear. [BD-994]
  const matchBlock = (selector: string) => {
    const re = new RegExp(`${selector}\\s*\\{`, "g");
    const blocks: string[] = [];
    while (re.exec(css)) {
      const close = css.indexOf("}", re.lastIndex);
      if (close === -1) break;
      blocks.push(css.slice(re.lastIndex, close));
      re.lastIndex = close + 1;
    }
    return blocks.join("\n");
  };
  const extract = (body: string) => {
    const result: Record<string, string> = {};
    // Strip `/* … */` comments first, then scan for `--name: value;` declarations
    // directly. Matching each declaration (rather than splitting on `;` or `\n`)
    // is robust on two axes our seed DSes actually exercise:
    //   • the value is `[^;]+`, so multi-line shadow stacks / wrapped font lists are
    //     captured whole (a `\n`-split truncated them, leaving a dangling comma);
    //   • leading prose is ignored, so a malformed comment that leaks stray text
    //     between declarations can't swallow the token that follows it.
    // Internal whitespace is collapsed so a multi-line value lands as one clean line.
    // A value needs a `;` after it, so the scan stops at the last one: a value
    // with none after it rescanned the rest of the block from every
    // declaration start, quadratic on a sheet of them. [BD-994]
    const stripped = stripCssComments(body);
    const clean = stripped.slice(0, stripped.lastIndexOf(";") + 1);
    // The lookbehind lets only the first dash of a run start a name, so a long
    // run of dashes in a fetched sheet cannot make this quadratic. [BD-498]
    const declRe = /(?<![\w-])--([a-zA-Z0-9_-]+)\s*:\s*([^;]+);/g;
    let m: RegExpExecArray | null;
    while ((m = declRe.exec(clean))) {
      result[m[1]] = m[2].replace(/\s+/g, " ").trim();
    }
    return result;
  };
  out.light = extract(matchBlock(":root"));
  out.dark = extract(matchBlock("\\.dark"));
  return out;
}

// Our design systems are single-theme: the generated globals.css declares one
// palette under `:root` and ships no `.dark` block (see CLAUDE.md "one global
// look", verified across seed DSes). The consumer's create-next-app globals.css,
// however, ships BOTH a `:root` and a default-neutral `.dark` block, and shadcn's
// cssVars merge can only overwrite keys it is given — it cannot delete the
// consumer's `.dark`. So when the app runs in dark mode (the agent adds
// `class="dark"` for a dark DS), it renders stale neutral defaults
// (`--primary-foreground: oklch(0.205 0 0)` → dark label) while the DS's
// `--hl-*`/gradient tokens leak in via cascade from `:root` — a colored primary
// button with dark text. Mirror the authored side into the empty one so the DS
// tokens win in BOTH modes = one consistent look regardless of the `.dark` class.
// Guard: only fill an EMPTY side, so a genuinely dual-theme DS (should one ever
// ship) is left untouched. [BD-118]
export function mirrorSingleTheme<T extends { light: Record<string, string>; dark: Record<string, string> }>(vars: T): T {
  const hasLight = Object.keys(vars.light).length > 0;
  const hasDark = Object.keys(vars.dark).length > 0;
  if (hasLight && !hasDark) return { ...vars, dark: { ...vars.light } };
  if (hasDark && !hasLight) return { ...vars, light: { ...vars.dark } };
  return vars;
}
