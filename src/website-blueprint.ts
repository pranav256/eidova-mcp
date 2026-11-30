import { z } from 'zod';
import { findBundledEntry, entryUri, fileUri } from './bundled-resources.js';

const directions = {
  editorial: {
    composition: 'Build the opening like a magazine spread: a short masthead, a strong headline with deliberate line breaks, one dominant image and a small caption. Alternate image-led spreads with readable text; use rules and alignment instead of putting every section in a card.',
    typography: 'Give the display face a clear editorial role and use a quieter body face. Specify sizes, line height and measure for display, body and captions; preserve existing brand fonts when supplied.',
    imagery: 'Commission or select a coherent photographic or illustrated series. Define subject, lighting, crop and negative space for the headline. Keep captions factual and choose a separate mobile crop.',
    motion: 'Use short, restrained image and caption reveals. The content must remain visible when scripts fail or reduced motion is requested.',
    mobile: 'Recompose the spread into a reading sequence, placing the image beside the text it explains. Keep captions and credit visible; do not simply shrink the desktop grid.',
    resource: 'web-prototype-taste-editorial',
    tradeoff: 'The imagery and writing carry this direction; weak or unrelated assets will make it feel unfinished.',
  },
  cinematic: {
    composition: 'Open with one deliberate scene or full-bleed visual, a legible proposition and an immediate action. Follow with distinct chapters that change scale and framing. Keep navigation usable throughout the experience.',
    typography: 'Let the title frame the scene, with compact navigation and legible explanatory copy. Specify how the title wraps and clears the focal subject at every target width.',
    imagery: 'Define a specific scene, subject, camera, materials, lighting and focal point. Provide an optimized poster before video or 3D loads; reserve text-safe space and never fake product footage or customer work.',
    motion: 'Choose one signature scene transition tied to the story. Prototype it in isolation before repeating it; provide a static poster and ordinary document scrolling as the fallback.',
    mobile: 'Use a lighter scene or poster with the same focal subject. Remove scroll pinning when it crowds content; preserve chapter order, readable text and the primary action.',
    resource: 'aster-atelier',
    tradeoff: 'Scene assets, loading and device performance need deliberate budgets. Effects cannot carry missing content.',
  },
  typographic: {
    composition: 'Make the opening a deliberate type composition with an asymmetric grid, a visible proposition and a direct action. Use scale changes, an index and strong project imagery for rhythm; avoid repeating the same hero and three-column feature pattern.',
    typography: 'Treat type as the main graphic material. Choose one expressive display family and define tracking, weight, width, line breaks and fallback metrics. Keep long copy and controls comfortably readable.',
    imagery: 'Use fewer, larger images that support the proposition. Define a consistent crop and color treatment; do not fill missing work with arbitrary gradients, decorative icons or fabricated client marks.',
    motion: 'Use one purposeful type or image transition. Preserve selectable, semantic text and avoid splitting the accessible name into animated letters.',
    mobile: 'Author new line breaks and a simpler grid for narrow screens. Keep the complete headline readable at 320px and 200% text zoom; avoid essential text clipped at viewport edges.',
    resource: 'web-prototype-taste-brutalist',
    tradeoff: 'Type scale and line breaks require close review with the real words, fonts and viewport sizes.',
  },
  product: {
    composition: 'Lead with the actual product or result in use, a concrete promise and one primary action. Follow with demonstrations answering buyer questions. Vary close-ups, full-width evidence and compact comparisons; include pricing or proof only when supplied.',
    typography: 'Build a measured display/body/label hierarchy around the product. Use the current brand or selected theme typography; make numeric and technical details easy to compare.',
    imagery: 'Show the real interface, object or outcome at a useful scale. List the exact screenshots, product angles or diagrams needed. Never invent traction, testimonials or product behavior.',
    motion: 'Animate a real product state change or explanation. Keep the primary action available, reserve space while media loads and show a useful still image when playback is unavailable.',
    mobile: 'Recrop demonstrations around their meaningful content instead of shrinking desktop screenshots. Stack comparisons with labels and keep the primary action reachable.',
    resource: 'web-prototype-taste-soft',
    tradeoff: 'A styled component grid cannot substitute for product evidence; the opening needs a real demonstration.',
  },
} as const;

export const websiteBlueprintSchema = z.object({
  brief: z.string().trim().min(1).max(4000),
  audience: z.string().trim().min(1).max(240),
  primaryAction: z.string().trim().min(1).max(240),
  direction: z.enum(['editorial', 'cinematic', 'typographic', 'product']),
  constraints: z.string().trim().max(1000).optional(),
  references: z.array(z.object({
    url: z.string().url().max(2000),
    observations: z.string().trim().min(1).max(1200),
    evidence: z.enum(['rendered-browser', 'supplied-screenshot', 'source-only']),
  })).max(3).default([]),
  effects: z.array(z.enum(['scroll', '3d', 'shader'])).max(3).default([]),
});

export async function websiteBlueprint(input: z.infer<typeof websiteBlueprintSchema>) {
  const direction = directions[input.direction];
  const { resource: compositionResource, ...directionDetails } = direction;
  const resources: Array<{ kind: string; id: string; purpose: string }> = [
    { kind: 'design-templates', id: compositionResource, purpose: 'Study the original composition, source, preview and license. Adapt its principles to this brief and the installed stack.' },
  ];
  if (input.effects.includes('scroll')) resources.push(
    { kind: 'skills', id: 'gsap-scrolltrigger', purpose: 'Scroll-linked animation, pinning, cleanup and responsive behavior, when GSAP fits the project.' },
    { kind: 'skills', id: 'gsap-react', purpose: 'React lifecycle and cleanup when the host uses React and GSAP.' },
  );
  if (input.effects.includes('3d') || input.effects.includes('shader')) resources.push({ kind: 'design-templates', id: 'webgl-experience', purpose: 'Scene and shader source references. Use only for the requested effect and keep an accessible static fallback.' });
  const resolved = await Promise.all(resources.map(async resource => {
    const entry = await findBundledEntry(resource.kind, resource.id);
    if (!entry) throw new Error(`Website build resource is missing: ${resource.id}`);
    return { purpose: resource.purpose, name: entry.name, license: entry.license, uri: entryUri(entry), next: { tool: 'read-resource', arguments: { uri: fileUri(entry, entry.entrypoint) } } };
  }));
  const hasVisualEvidence = input.references.some(reference => reference.evidence !== 'source-only');
  return {
    status: hasVisualEvidence ? 'direction-brief' : 'needs-visual-research',
    brief: input.brief, audience: input.audience, primaryAction: input.primaryAction,
    constraints: input.constraints ?? 'Use the existing project stack, brand, theme typography and accessible controls.',
    direction: { name: input.direction, ...directionDetails },
    referenceEvidence: { source: 'caller-supplied; not independently verified', references: input.references },
    research: {
      visualEvidenceMissing: !hasVisualEvidence,
      coverage: 'Research completion is not verified. Confirm opening, scrolled section, interaction and narrow-layout evidence across 2–3 relevant websites. Screenshots alone do not demonstrate interactions.',
      task: 'Use the coding host browser to study 2–3 relevant actual websites, beyond the gallery listing. Capture the opening, one scrolled section, a meaningful interaction and a narrow layout. Record what works in composition, type, imagery and motion, and what to change for this product. If browsing is unavailable, use supplied screenshots and mark interaction evidence missing; continue with an original direction.',
      directories: ['https://recent.design/?category=web', 'https://www.siteofsites.co/?p=1', 'https://www.awwwards.com/websites/'],
      supportingTool: 'research-web-reference returns source hints only. It cannot establish the rendered appearance, active font, motion quality or responsive behavior.',
    },
    decisionsBeforeBuild: [
      'Write one original visual concept tied to the brief and primary action. Translate reference principles; do not reproduce a referenced brand, asset set or entire layout.',
      'Specify the opening composition, section sequence, grid, whitespace rhythm, typography scale and exact font assets. A palette or primitive kit alone is not an art direction.',
      'List each needed image, video or 3D asset with subject, crop, source or generation prompt, license and fallback. Acquire the focal asset before composing the page; disclose placeholders if an asset is unavailable.',
      'Describe each requested interaction with trigger, visible behavior, end state, keyboard alternative, reduced-motion behavior and mobile fallback. Choose effects because they support the content.',
    ],
    buildSequence: [
      'Read the linked composition source and relevant UI/UX guidance. Inspect the existing project and preserve its working routes, components, validation and recovery.',
      'Build the complete opening and one representative content section with real words and the focal asset. Render them at 390px and 1440px to validate the direction before repeating its patterns.',
      'Implement the rest of the content and real actions. Use theme kits for primitives while authoring the page composition, imagery and interactions for this brief.',
      'Implement the signature effect with lifecycle cleanup and loading/error fallbacks, then verify it on desktop, narrow screens and reduced motion.',
      'Complete the rendered review below, fix specific defects and recheck changed areas. Deliver the running result with the checks actually performed.',
    ],
    resources: resolved,
    review: {
      widths: [390, 1440, 1728],
      visualChecks: [
        'The opening identifies the product and action, has a deliberate focal point and uses product-specific imagery.',
        'Typography, image crop, negative space and section rhythm remain coherent through the full page; changing only the palette would not reproduce the direction.',
        'Compare the result and references at equivalent widths. Name concrete strengths and remaining differences without claiming an award or objective design score.',
        'Review narrow layout, long copy, 200% text zoom, image failure and reduced motion; essential content stays visible.',
        'Exercise navigation, forms and the primary action with keyboard and touch. No dead controls, autoplay sound or pointer-only interactions.',
        'Measure loading and interaction performance in the actual project; defer heavy scenes and stop offscreen work. Report asset and device limitations.',
      ],
      tools: ['review-ui-code', 'check-comprehension', 'inspect-spacing'],
      localCapture: 'eidova-mcp review-browser <loopback-url>',
      evidence: 'Source checks and supplied observations do not certify visual quality. The coding host must build, run, inspect screenshots and exercise interactions.',
    },
    execution: 'This tool returns a tailored build brief and existing source resources. It does not generate or host a website, acquire assets, render references or guarantee awards.',
  };
}
