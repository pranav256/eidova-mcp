const modificationNotice = 'Modified by Eidova: updated bundle display wording and host guidance.';

// These imported package names and wrapper IDs delimit the reviewed display edits.
const systemNames = new Map([
    [
      "agentic",
      "Agentic"
    ],
    [
      "airbnb",
      "Airbnb"
    ],
    [
      "airtable",
      "Airtable"
    ],
    [
      "ant",
      "Ant"
    ],
    [
      "apple",
      "Apple"
    ],
    [
      "application",
      "Application"
    ],
    [
      "arc",
      "Arc Browser"
    ],
    [
      "artistic",
      "Artistic"
    ],
    [
      "atelier-zero",
      "Atelier Zero"
    ],
    [
      "bento",
      "Bento"
    ],
    [
      "binance",
      "Binance.US"
    ],
    [
      "bmw",
      "BMW"
    ],
    [
      "bmw-m",
      "BMW M"
    ],
    [
      "bold",
      "Bold"
    ],
    [
      "brutalism",
      "Brutalism"
    ],
    [
      "bugatti",
      "Bugatti"
    ],
    [
      "cafe",
      "Cafe"
    ],
    [
      "cal",
      "Cal.com"
    ],
    [
      "canva",
      "Canva"
    ],
    [
      "cisco",
      "Cisco"
    ],
    [
      "claude",
      "Claude (Anthropic)"
    ],
    [
      "clay",
      "Clay"
    ],
    [
      "claymorphism",
      "Claymorphism"
    ],
    [
      "clean",
      "Clean"
    ],
    [
      "clickhouse",
      "ClickHouse"
    ],
    [
      "cohere",
      "Cohere"
    ],
    [
      "coinbase",
      "Coinbase"
    ],
    [
      "colorful",
      "Colorful"
    ],
    [
      "composio",
      "Composio"
    ],
    [
      "contemporary",
      "Contemporary"
    ],
    [
      "corporate",
      "Corporate"
    ],
    [
      "cosmic",
      "Cosmic"
    ],
    [
      "creative",
      "Creative"
    ],
    [
      "cursor",
      "Cursor"
    ],
    [
      "dashboard",
      "Dashboard"
    ],
    [
      "default",
      "Neutral Modern"
    ],
    [
      "discord",
      "Discord"
    ],
    [
      "dithered",
      "Dithered"
    ],
    [
      "doodle",
      "Doodle"
    ],
    [
      "dramatic",
      "Dramatic"
    ],
    [
      "duolingo",
      "Duolingo"
    ],
    [
      "editorial",
      "Editorial"
    ],
    [
      "elegant",
      "Elegant"
    ],
    [
      "elevenlabs",
      "ElevenLabs"
    ],
    [
      "energetic",
      "Energetic"
    ],
    [
      "enterprise",
      "Enterprise"
    ],
    [
      "expo",
      "Expo"
    ],
    [
      "expressive",
      "Expressive"
    ],
    [
      "fantasy",
      "Fantasy"
    ],
    [
      "ferrari",
      "Ferrari"
    ],
    [
      "figma",
      "Figma"
    ],
    [
      "flat",
      "Flat"
    ],
    [
      "framer",
      "Framer"
    ],
    [
      "friendly",
      "Friendly"
    ],
    [
      "futuristic",
      "Futuristic"
    ],
    [
      "github",
      "GitHub"
    ],
    [
      "glassmorphism",
      "Glassmorphism"
    ],
    [
      "gradient",
      "Gradient"
    ],
    [
      "hashicorp",
      "HashiCorp"
    ],
    [
      "hud",
      "HUD Design System"
    ],
    [
      "huggingface",
      "Hugging Face"
    ],
    [
      "ibm",
      "IBM"
    ],
    [
      "intercom",
      "Intercom"
    ],
    [
      "kami",
      "kami (紙 / 纸)"
    ],
    [
      "kraken",
      "Kraken"
    ],
    [
      "lamborghini",
      "Lamborghini"
    ],
    [
      "levels",
      "Levels"
    ],
    [
      "linear-app",
      "Linear"
    ],
    [
      "lingo",
      "Lingo"
    ],
    [
      "loom",
      "Loom Design System"
    ],
    [
      "lovable",
      "Lovable"
    ],
    [
      "luxury",
      "Luxury"
    ],
    [
      "mastercard",
      "Mastercard"
    ],
    [
      "material",
      "Material"
    ],
    [
      "meta",
      "Meta (Store)"
    ],
    [
      "minimal",
      "Minimal"
    ],
    [
      "minimax",
      "MiniMax"
    ],
    [
      "mintlify",
      "Mintlify"
    ],
    [
      "miro",
      "Miro"
    ],
    [
      "mission-control",
      "Mission Control Design System"
    ],
    [
      "mistral-ai",
      "Mistral AI"
    ],
    [
      "modern",
      "Modern"
    ],
    [
      "mongodb",
      "MongoDB"
    ],
    [
      "mono",
      "Mono"
    ],
    [
      "neobrutalism",
      "Neobrutalism"
    ],
    [
      "neon",
      "Neon"
    ],
    [
      "neumorphism",
      "Neumorphism"
    ],
    [
      "nike",
      "Nike"
    ],
    [
      "notion",
      "Notion"
    ],
    [
      "nvidia",
      "NVIDIA"
    ],
    [
      "ollama",
      "Ollama"
    ],
    [
      "openai",
      "OpenAI"
    ],
    [
      "opencode-ai",
      "OpenCode"
    ],
    [
      "pacman",
      "Pacman"
    ],
    [
      "paper",
      "Paper"
    ],
    [
      "perplexity",
      "Perplexity AI"
    ],
    [
      "perspective",
      "Perspective"
    ],
    [
      "pinterest",
      "Pinterest"
    ],
    [
      "playstation",
      "PlayStation"
    ],
    [
      "posthog",
      "PostHog"
    ],
    [
      "premium",
      "Premium"
    ],
    [
      "professional",
      "Professional"
    ],
    [
      "publication",
      "Publication"
    ],
    [
      "raycast",
      "Raycast"
    ],
    [
      "refined",
      "Refined"
    ],
    [
      "renault",
      "Renault"
    ],
    [
      "replicate",
      "Replicate"
    ],
    [
      "resend",
      "Resend"
    ],
    [
      "retro",
      "Retro"
    ],
    [
      "revolut",
      "Revolut"
    ],
    [
      "runwayml",
      "Runway"
    ],
    [
      "sanity",
      "Sanity"
    ],
    [
      "sentry",
      "Sentry"
    ],
    [
      "shadcn",
      "Shadcn"
    ],
    [
      "shopify",
      "Shopify"
    ],
    [
      "simple",
      "Simple"
    ],
    [
      "skeumorphism",
      "Skeumorphism"
    ],
    [
      "slack",
      "Slack"
    ],
    [
      "sleek",
      "Sleek"
    ],
    [
      "spacex",
      "SpaceX"
    ],
    [
      "spacious",
      "Spacious"
    ],
    [
      "spotify",
      "Spotify"
    ],
    [
      "starbucks",
      "Starbucks"
    ],
    [
      "storytelling",
      "Storytelling"
    ],
    [
      "stripe",
      "Stripe"
    ],
    [
      "supabase",
      "Supabase"
    ],
    [
      "superhuman",
      "Superhuman"
    ],
    [
      "tesla",
      "Tesla"
    ],
    [
      "tetris",
      "Tetris"
    ],
    [
      "theverge",
      "The Verge"
    ],
    [
      "together-ai",
      "Together AI"
    ],
    [
      "totality-festival",
      "Totality Festival"
    ],
    [
      "trading-terminal",
      "Trading Terminal Design System"
    ],
    [
      "uber",
      "Uber"
    ],
    [
      "urdu",
      "Urdu Modern (Indus Script System)"
    ],
    [
      "vercel",
      "Vercel"
    ],
    [
      "vibrant",
      "Vibrant"
    ],
    [
      "vintage",
      "Vintage"
    ],
    [
      "vodafone",
      "Vodafone"
    ],
    [
      "voltagent",
      "VoltAgent"
    ],
    [
      "warm-editorial",
      "Warm Editorial"
    ],
    [
      "warp",
      "Warp"
    ],
    [
      "webex",
      "Webex"
    ],
    [
      "webflow",
      "Webflow"
    ],
    [
      "wechat",
      "WeChat Design System"
    ],
    [
      "wired",
      "WIRED"
    ],
    [
      "wise",
      "Wise"
    ],
    [
      "x-ai",
      "xAI"
    ],
    [
      "xiaohongshu",
      "Xiaohongshu"
    ],
    [
      "zapier",
      "Zapier"
    ]
  ]);
const skillIds = new Set([
    "ad-creative",
    "ai-music-album",
    "algorithmic-art",
    "apple-hig",
    "artifacts-builder",
    "brainstorming",
    "brand-guidelines",
    "canvas-design",
    "color-expert",
    "competitive-ads-extractor",
    "copywriting",
    "creative-director",
    "d3-visualization",
    "design-consultation",
    "design-md",
    "design-review",
    "doc",
    "docx",
    "domain-name-brainstormer",
    "enhance-prompt",
    "fal-3d",
    "fal-generate",
    "fal-image-edit",
    "fal-kling-o3",
    "fal-lip-sync",
    "fal-realtime",
    "fal-restore",
    "fal-train",
    "fal-tryon",
    "fal-upscale",
    "fal-video-edit",
    "fal-vision",
    "figma-code-connect-components",
    "figma-create-design-system-rules",
    "figma-create-new-file",
    "figma-generate-design",
    "figma-generate-library",
    "figma-implement-design",
    "figma-use",
    "flutter-animating-apps",
    "frontend-dev",
    "frontend-skill",
    "frontend-slides",
    "full-page-screenshot",
    "gif-sticker-maker",
    "hand-drawn-diagrams",
    "image-enhancer",
    "imagegen",
    "imagen",
    "marketing-psychology",
    "minimax-docx",
    "minimax-pdf",
    "nanobanana-ppt",
    "paywall-upgrade-cro",
    "pdf",
    "pixelbin-media",
    "plan-design-review",
    "platform-design",
    "pptx",
    "pptx-generator",
    "remotion",
    "replicate",
    "screenshot",
    "screenshots-marketing",
    "shadcn-ui",
    "shader-dev",
    "slack-gif-creator",
    "slides",
    "sora",
    "speech",
    "stitch-loop",
    "swiftui-design",
    "theme-factory",
    "threejs",
    "ui-skills",
    "venice-audio-music",
    "venice-audio-speech",
    "venice-image-edit",
    "venice-image-generate",
    "venice-video",
    "video-downloader",
    "web-artifacts-builder",
    "wpds",
    "youtube-clipper"
  ]);
const artifacts = new Set(['deck', 'email', 'form', 'landing', 'newsletter', 'poster']);
const packageEnding = ', derived from curated DESIGN.md, tokens.css, and components.html fixtures.';

function displayRule(sourcePath) {
  const [kind, id, ...tail] = sourcePath.split('/');
  const file = tail.join('/');
  if (kind === 'skills' && skillIds.has(id) && file === 'SKILL.md') {
    return { kind: 'markdown', heading: '# ' + id,
      old: 'This catalogue entry advertises the skill in OpenDesign so the agent',
      next: 'This catalogue entry advertises the skill in Eidova so the agent' };
  }
  const name = kind === 'design-systems' && systemNames.get(id);
  if (!name) return null;
  const oldDescription = 'Bundled OpenDesign package for ' + name + packageEnding;
  const nextDescription = 'Bundled reference package for ' + name + packageEnding;
  if (file === 'manifest.json') {
    return { kind: 'json', oldDescription,
      old: '  "description": ' + JSON.stringify(oldDescription) + ',',
      next: '  "description": ' + JSON.stringify(nextDescription) + ',' };
  }
  if (file === 'USAGE.md') {
    return { kind: 'markdown', heading: '# ' + name + ' Usage',
      old: 'Design System 2.0 package guide for OpenDesign agents and reviewers.',
      next: 'Design System 2.0 package guide for Eidova agents and reviewers.' };
  }
  if (file === 'preview/typography.html') {
    return { kind: 'html',
      old: '        <p class="body">The preview intentionally uses only schema tokens so reviewers can confirm the package remains portable across OpenDesign artifacts.</p>',
      next: '        <p class="body">The preview intentionally uses only schema tokens so reviewers can confirm the package remains portable across Eidova artifacts.</p>' };
  }
  let element;
  if (file === 'system/kit.html' || file === 'system/kit.dark.html') element = '<p class="lead">';
  else if (tail.length === 3 && tail[0] === 'system' && tail[1] === 'artifacts' && artifacts.has(tail[2].replace(/\.html$/, '')) && tail[2].endsWith('.html')) {
    element = '<p class="lead" style="font-size:16px">';
  }
  return element ? { kind: 'html', old: '        ' + element + oldDescription + '</p>', next: '        ' + element + nextDescription + '</p>' } : null;
}

/** Apply reviewed package display wording to an upstream-relative path and Buffer.
 * All source attribution, schemas, IDs, paths and notices remain byte-for-byte intact.
 * Unrecognized paths/content and already transformed bytes return the input Buffer.
 */
export function transformResourceDisplayCopy(sourcePath, bytes) {
  if (typeof sourcePath !== 'string' || !Buffer.isBuffer(bytes)) throw new TypeError('Expected an upstream-relative path and a Buffer.');
  const rule = displayRule(sourcePath);
  if (!rule) return bytes;
  const text = bytes.toString('utf8');
  if (!Buffer.from(text, 'utf8').equals(bytes) || text.includes(modificationNotice)) return bytes;
  const parts = text.split(/(\r?\n)/);
  const matches = [];
  for (let index = 0; index < parts.length; index += 2) if (parts[index] === rule.old) matches.push(index);
  if (matches.length !== 1) return bytes;
  if (rule.kind === 'json') {
    let metadata;
    try { metadata = JSON.parse(text); } catch { return bytes; }
    if (metadata?.description !== rule.oldDescription || Object.hasOwn(metadata, 'modificationNotice')) return bytes;
  }
  parts[matches[0]] = rule.next;
  const edited = parts.join('');
  const newline = text.includes('\r\n') ? '\r\n' : '\n';
  let offset, notice;
  if (rule.kind === 'html') {
    const doctype = /^(?:\uFEFF)?<!doctype[^>]*>/i.exec(edited);
    if (!doctype) return bytes;
    offset = doctype[0].length;
    notice = newline + '<!-- ' + modificationNotice + ' -->';
  } else if (rule.kind === 'markdown') {
    const headings = [];
    for (let index = 0; index < parts.length; index += 2) if (parts[index] === rule.heading) headings.push(index);
    if (headings.length !== 1 || headings[0] >= matches[0]) return bytes;
    offset = parts.slice(0, headings[0] + 1).join('').length;
    notice = newline + newline + '> ' + modificationNotice;
  } else {
    const opening = /^(?:\uFEFF)?\{\r?\n/.exec(edited);
    if (!opening) return bytes;
    offset = opening[0].length;
    notice = '  "modificationNotice": ' + JSON.stringify(modificationNotice) + ',' + newline;
  }
  return Buffer.from(edited.slice(0, offset) + notice + edited.slice(offset), 'utf8');
}
