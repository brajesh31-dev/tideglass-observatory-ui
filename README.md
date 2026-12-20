# Tideglass Observatory

A fictional coastal recording station built as tactile web components. The first instrument is the Tide wheel, a 15-minute observation dial with a moving reading needle, glass waterline, and recorded trace.

## Preview

Serve this directory with `python3 -m http.server 8000`. Open the home gallery or the stand-alone `tide-wheel/` preview. The sample is synthetic and not suitable for navigation.

## Use the component

Load the single script and put the element in a form. The field submits minutes after midnight.

```html
<script defer src="./tide-wheel/tide-wheel.js"></script>
<form><tide-wheel name="observation" value="720"></tide-wheel></form>
```

The supported values are 0–1425 in 15-minute increments. The `value` attribute defines the reset value; the numeric property is the current value. Dragging emits `input` on tick changes; releasing commits one `change`. A cancelled drag restores its starting value. Both events include `detail.value`, `detail.time`, and `detail.level`. Disabling the element prevents input and excludes it from form submission.

The dial supports arrows, Page Up/Down, Home/End, touch, and reduced motion. Its artwork is inline SVG. No external assets, dependencies, credentials, or network requests are needed.

## Choreography

| Beat | What moves | Feedback |
| --- | --- | --- |
| Rest | Tiny glass ripple; the needle is still | Engraved tick and exact recorded time |
| Contact | Pointer captures; needle follows the drag | Trace cursor and level update at each tick |
| Commit | Needle stays on the selected tick | A single change event |
| Cancel | Needle returns to the initial value | No committed change |

The wider kit remains in development. No package or live site is promised by this prototype.
