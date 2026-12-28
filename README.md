# Terminator Hand Cursor

[![The hand points at a button as the pointer approaches](assets/demo.gif)](https://davidwealthreader.github.io/terminator-hand-cursor/)

**[▶ Live demo](https://davidwealthreader.github.io/terminator-hand-cursor/)** · `npm i terminator-hand-cursor`

A metal hand that rises behind your page and points at buttons and links as the pointer approaches them. No dependencies, one script and one image.

## How it works

- Within 180 px of a clickable element the hand fades in with an open palm.
- From 140 px to contact it plays through a 75-frame sprite sheet until the index finger touches the element.
- The fingertip always sits exactly under the pointer and the wrist tilts slightly towards the centre of the screen.
- Pressing the mouse button on an element pushes the finger against the glass.
- It is hidden on touch screens, with `prefers-reduced-motion: reduce`, in forced-colors mode, and while scrolling or typing. It never intercepts clicks (`pointer-events: none`) and is `aria-hidden`.

## Usage

From a CDN, once published to npm:

```html
<script src="https://cdn.jsdelivr.net/npm/terminator-hand-cursor/src/terminator-hand-cursor.js"
        data-src="https://cdn.jsdelivr.net/npm/terminator-hand-cursor/assets/terminator-hand.webp" defer></script>
```

Or self-hosted:

Copy `src/terminator-hand-cursor.js` and `assets/terminator-hand.webp` to your site and add:

```html
<script src="/terminator-hand-cursor.js" data-src="/terminator-hand.webp" defer></script>
```

The `data-src` attribute starts the cursor automatically. To configure it, omit `data-src` and call `init`:

```html
<script src="/terminator-hand-cursor.js"></script>
<script>
  const cursor = TerminatorHandCursor.init({
    src: '/terminator-hand.webp',
    reach: 220,
  });
  // cursor.destroy() removes it.
</script>
```

The script also works as a CommonJS module: `require('terminator-hand-cursor').init({...})`.

## Options

| Option | Default | Description |
|---|---|---|
| `src` | `'terminator-hand.webp'` | URL of the sprite sheet. Loaded lazily on first approach. |
| `selector` | links, buttons, `[role="button"]`, `summary`, `label[for]`, form fields | Elements the hand points at. |
| `reach` | `180` | Distance in px at which the hand appears. |
| `closing` | `140` | Distance in px at which the finger starts closing. |
| `opacity` | `0.66` | Maximum opacity. |
| `width` | `'min(21rem, 60vw, 44vh)'` | CSS width of the hand. |
| `zIndex` | `-1` | Stacking order. `-1` keeps the hand behind your content; use a positive value to draw it on top. |
| `tilt` | `22` | Maximum wrist rotation in degrees. |

With `zIndex: -1` the hand is only visible where the page background is the `body` or `html` background. Elements with their own opaque background will cover it.

## Sprite sheet

`assets/terminator-hand.webp` is 3696 × 3808 px: 75 frames of 336 × 544 px in 11 columns. The fingertip stays at (232, 112) in every frame, so the frames can be swapped without moving the contact point.

## Browser support

Current Chrome, Edge, Firefox and Safari. It uses Pointer Events, canvas and the CSS `translate`, `rotate` and `scale` properties.

## Origin

Extracted from Hello Computer, a private agent supervisor, and used on [davidlozanolucas.com](https://www.davidlozanolucas.com/). The interaction is inspired by Simone Andreotti's Glass Hand.

## License

[MIT](LICENSE) © 2026 David Lozano Lucas
