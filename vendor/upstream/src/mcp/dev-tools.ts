/**
 * The two dev-only inspection tools every new React project ships with, the
 * same ones better-design.com runs in development: the Agentation toolbar,
 * which annotates an element and copies a note for the agent, and react-grab,
 * which picks an element and copies its source context. Both load only under
 * the dev server, so a production build carries neither. [BD-1292]
 */

/** The two packages, installed as dev dependencies, pinned to the majors better-design.com runs. */
export const DEV_TOOLS_PACKAGES = ["agentation@^3", "react-grab@^0.2"] as const;

/** The install line for a host that runs the commands itself. */
export const DEV_TOOLS_INSTALL_COMMAND = `npm install -D ${DEV_TOOLS_PACKAGES.join(" ")}`;

// The toolbar's import is static: agentation declares `sideEffects: false`, so
// a production build drops it with the dead `import.meta.env.DEV` branch, and
// a search of `dist/` for either package name finds nothing. [BD-1292]
/** The lines that go after the imports of `src/main.tsx`: the toolbar's import, and the picker loaded in dev only. */
const DEV_TOOLS_IMPORT_LINES = [
  'import { Agentation } from "agentation"',
  "",
  'if (import.meta.env.DEV) void import("react-grab")',
];

/** The toolbar, rendered beside the app in dev only. */
const DEV_TOOLS_MOUNT = "{import.meta.env.DEV && <Agentation />}";

/** The setup a host does itself, as one paragraph for the kit's text. */
export const DEV_TOOLS_SETUP = `In a Vite project, then add to \`src/main.tsx\`, after the imports, \`${DEV_TOOLS_IMPORT_LINES[0]}\` and \`${DEV_TOOLS_IMPORT_LINES[2]}\`, and render \`${DEV_TOOLS_MOUNT}\` beside \`<App />\`. In another framework, mount them the same way in its entry file, in development only. They are the inspection tools the user marks a wrong element with; a production build leaves them out.`;
