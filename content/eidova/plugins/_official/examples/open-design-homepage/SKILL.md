---
name: open-design-homepage
title: OpenDesign Homepage
description: Modified interactive homepage reference from OpenDesign with former identity artwork removed; retains the original canvas, sticker collage, fonts, cursor parallax and scroll motion.
license: MIT
---

# OpenDesign Homepage

This is an Eidova adaptation of the [OpenDesign homepage source](https://github.com/nexu-io/open-design/tree/b4ec310921f49ae512de1f0a1f3a4e7ce3d05f2f/plugins/_official/examples/open-design-homepage). Original authorship remains OpenDesign / nexu-io under the bundled MIT notice. The source name and coordinates identify its provenance; this modified page is not an unchanged upstream mirror.

## Retained behavior

- The original Next.js / React Three Fiber canvas, cursor parallax, sticker collage, work grid and scroll-driven motion remain.
- The original custom fonts, theme toggle, optional ambient soundtrack, clock and cursor-coordinate controls remain.
- Assets load relative to the entry file for nested, sandboxed previews.

## Artwork adaptation

The former hero and footer models, cursor mesh, animated signature paths, about image and four branded work screenshots were removed. A locally authored neutral SVG replaces the affected work images and their hover images. The readiness list no longer waits for deleted models. The original brand screenshot poster must not be reused; any poster supplied with this adaptation is captured from the adapted page.

## Preview compatibility

The exported Turbopack loader normalizes each registered script URL against
`document.baseURI` before identifying its chunk. Preserve that compatibility
change when refreshing the export: sandbox preview hosts can rewrite script
attributes to absolute URLs with workspace query parameters. Comparing those
attributes directly with the relative `./assets/_next/` prefix leaves bootstrap
dependencies unresolved and the page stuck on its loading bar. Keep query
parameters on requests; only normalize chunk identity. Normalize pending-load
keys too, because Flight hydration asks for relative, unscoped chunk URLs.

The exported router keeps the serialized homepage path when its location is
`about:srcdoc`, and uses `document.baseURI` to resolve router/prefetch URLs.
Otherwise the opaque iframe URL either throws or selects a nonexistent route.
The plugin asset route permits opaque-origin reads only for declared assets
of bundled plugins, allowing WebGL textures, model fetches and fonts to load
without adding `allow-same-origin` to the preview sandbox.

## Using it

Open `example.html` in the preview to study the retained layout and interactions. The source metadata, upstream URL and original notices identify the original author. Preserve those notices when adapting the remaining code. The removed identity artwork is not part of this bundle.
