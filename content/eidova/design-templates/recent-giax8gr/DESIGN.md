# Switchyard — Make the work visible

An original full-page website theme for a developer workspace. The visual system shifts between a near-black canvas and warm ivory, with oversized tracked typography, a single “signal” reveal and a compact terminal/workspace preview.

## Visual system

- Night `#10100f`, warm ivory `#f3efe7`, ochre `#d3aa66`, low-contrast rules and muted neutral copy.
- Display: system UI sans-serif with tight tracking. Terminal: system monospace. No remote fonts or binaries are included.
- One wide type-led opening, a terminal demonstration, then three horizontal capability notes and a final action.
- Breakpoint at 700px; controls remain visible and the terminal card reflows without horizontal scrolling.

## Interactions

The mode button toggles between the original dark and light palettes and updates its accessible label. “Replay the signal” repeats a short scramble-to-readable effect on an `aria-hidden` visual copy; the real heading stays selectable and unchanged. Motion is disabled for `prefers-reduced-motion`.

## Adaptation

Replace the product name, prompt, command output, feature labels and action destinations. Keep the theme control, accessible semantic headline and reduced-motion behavior. Connect terminal actions to real product routes only when they exist.

## Rights

The HTML, CSS and JavaScript are original and MIT-licensed. No original site code, logo, image, proprietary font or third-party asset is included. The public reference is recorded only as design context in `preview.json`.
