import type { LintConfig } from "./types";

/** Source reviews use the component paths supplied by Eidova's React kits. */
export const DEFAULT_REVIEW_CONFIG: LintConfig = {
  rules: {
    elements: {
      "app-shell": { use: "Sidebar", from: "@/components/ui/sidebar" },
      button: { use: "Button", from: "@/components/ui/button" },
      input: { use: "Input", from: "@/components/ui/input" },
      "input[type=checkbox]": { use: "Checkbox", from: "@/components/ui/checkbox" },
      "input[type=radio]": { use: "RadioGroup", from: "@/components/ui/radio-group" },
      select: { use: "Select", from: "@/components/ui/select" },
      textarea: { use: "Textarea", from: "@/components/ui/textarea" },
      table: { use: "Table", from: "@/components/ui/table" },
    },
    tokens: {},
    wcag: { enabled: true, severity: "all" },
    slop: { enabled: true },
    copy: { enabled: true },
    semanticTokens: { enabled: true },
    behaviour: { enabled: true },
    icons: { enabled: true },
    classes: {},
  },
};
