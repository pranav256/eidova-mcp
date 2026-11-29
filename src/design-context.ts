import { baseUrl, sourceItem, systemWithComponents } from './catalog.js';
import { sha256Hex } from './hash.js';

export async function designContext(id: string): Promise<string | null> {
  const system = (await systemWithComponents(id, {includeComponents:false}))?.metadata;
  if (!system) return null;
  const globals = await sourceItem(id, 'globals');
  const css = globals.files?.find(file => file.path.endsWith('.css'))?.content ?? '';
  const registry = `${baseUrl()}/registry/${id}`;
  const tokenSections = Object.entries(globals.cssVars ?? {}).map(([scope, values]) => [
    `### Registry scope: \`cssVars.${scope}\``,
    '',
    '```css',
    ...Object.entries(values).map(([name, value]) => `${name.startsWith('--') ? name : `--${name}`}: ${value};`),
    '```',
  ].join('\n'));
  return [
    `# ${system.title} design system`,
    '',
    `Exact catalog ID: \`${system.id}\`. Family: ${system.family.title} (\`${system.family.id}\`).`,
    system.source === 'bundled'
      ? `This theme adapts bundled source tokens to the shared \`${system.componentSource}\` React scaffold. The original source preview preserves its distinctive layout and material examples; scaffold components are not brand-authored ports.`
      : system.variant
      ? `This is a family variant. The representative preview uses \`${system.family.representative}\`; install \`${system.id}\` for this variant's actual source and tokens.`
      : 'This is the family representative shown in the component preview.',
    '',
    '## Read order and use',
    '',
    '1. Read the existing project instructions, theme, and components first. Preserve the product\'s own design unless a replacement was explicitly requested.',
    '2. Save this as DESIGN.md only when that file is absent. Otherwise merge the selected-system details into it; never overwrite existing rules automatically.',
    `3. Read [the exact globals registry item](${registry}/globals.json), then request only needed components with \`get-design-system-kit\` using \`designSystemId: "${system.id}"\`, \`target: "react"\`, and \`library: "radix"\`.`,
    '4. Load UI guidance before styling and UX guidance before changing behavior. Keep the installed components, token values, font loading, and embedded icons.',
    '',
    '## Family fit',
    '',
    system.family.description,
    `Design traits: ${system.family.axes.join('; ')}.`,
    `Suggested uses: ${system.family.useCases.join('; ')}.`,
    `Tradeoff: ${system.family.tradeoff}`,
    'These are editorial recommendations for the family, not measured user preferences or a guarantee about every variant.',
    '',
    ...(system.source === 'bundled' ? [
      '## Original theme materials',
      '',
      `Original manifest: \`${system.sourceUri}\`. Exact palette source: \`${system.sourceTokenUri}\`.${system.sourcePreviewUrl?` [Original component preview](${system.sourcePreviewUrl}).`:''}`,
      `The source package declares \`${system.license}\`; shared React component source is MIT licensed. Read the source manifest and license files before redistribution. Font names are preserved as references; proprietary font files are not supplied.`,
      'Source CSS variables use the `--eidova-source-*` namespace. Semantic React tokens map to those live source aliases, keeping the original accent and muted-text meanings distinct from scaffold surface tokens.',
      '',
    ] : []),
    '## Source tokens',
    '',
    `Catalog font: \`${system.font}\`. Catalog radius: \`${system.borderRadius}\`.`,
    `Source CSS SHA-256: \`${sha256Hex(css)}\`.`,
    'The declarations below preserve the globals registry values and scope names. A scope named `light` is a registry field, not proof of a light appearance: some systems put their original dark palette there. Read globals.css for actual selectors, font imports, mappings, and overrides. These declarations alone are not a complete stylesheet, and the website\'s adapted palettes do not establish native dual-mode support.',
    '',
    ...tokenSections,
    '',
    '## Components and installation',
    '',
    'React kits require Tailwind 4, Radix, the @/* import alias, and components.json. Inspect the project before installing; preserve existing dependency versions and review conflicts. Initialize shadcn only if needed. HTML and DTCG exports are available through the same kit tool for their respective targets.',
    `Registry: [all items](${registry}/all.json). Prefer a scoped kit request over installing every item.`,
    '',
    'Available registry components and helpers:',
    '',
    system.components.map(name => `\`${name}\``).join(', '),
    '',
    '## Review before delivery',
    '',
    'Run get-review-rules, review-ui-code, and check-comprehension on the completed screen. Capture rendered DOM evidence for inspect-spacing at mobile and desktop widths; fix every critical and serious finding. Test keyboard focus, labels, contrast, and the actual task. Dashboards also require their dashboard review workflow.',
    'This document describes checked-in source. Downloading it does not install components, load fonts, render a screen, or certify accessibility. Follow the registry license and NOTICE when redistributing source.',
    '',
  ].join('\n');
}
