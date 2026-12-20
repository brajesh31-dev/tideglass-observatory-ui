# Tideglass Observatory

A fictional coastal recording station built as tactile web components. ## The seven controls

| Control | Interaction | Value |
| --- | --- | --- |
| [Tide wheel](tide-wheel/) | Turn the wheel to move the time, waterline, and trace together | 0–1425 minutes |
| [Sounding rule](sounding-rule/) | Move two brass stops along an engraved gauge | Ordered pair of depths |
| [Beacon shutter](beacon-shutter/) | Choose one of three apertures to move the actual plates | `closed`, `slit`, `open` |
| [Sample carousel](sample-carousel/) | Raise one jar into the moving inspection light | `silt`, `sand`, `shell` |
| [Wind vane](wind-vane/) | Tap a bearing and watch the vane take the shorter route | 0°–315°, 45° intervals |
| [Chart fold](chart-fold/) | Unfold a fictional survey chart on its two paper hinges | Boolean `open` |
| [Observation stamp](observation-stamp/) | Hold the plunger until ink transfers; release early to cancel | `pending` or `observed` |

## Preview

Serve this directory with `python3 -m http.server 8000`. Open the home gallery or any of the seven standalone previews above. The sample is synthetic and not suitable for navigation.

Live gallery: [Tideglass Observatory](https://brajesh31-dev.github.io/tideglass-observatory-ui/).

## Installation

The [GitHub Releases page](https://github.com/brajesh31-dev/tideglass-observatory-ui/releases) lists available release tarballs and checksum manifests. For an existing version, sign in to GitHub Packages, then install the umbrella or one component:

```sh
npm i @brajesh31-dev/tideglass-observatory-ui --registry=https://npm.pkg.github.com
npm i @brajesh31-dev/tideglass-tide-wheel --registry=https://npm.pkg.github.com
```

Component package names are `@brajesh31-dev/tideglass-<component-folder>`. After the public npm owner approves staging, the same names also work on public npm without the registry flag. If using a released source file directly, pin it by tag. For example, the [Tide wheel registry entry](https://cdn.jsdelivr.net/gh/brajesh31-dev/tideglass-observatory-ui@v1.0.0/r/tide-wheel.json) is suitable for `npx shadcn add <registry-url>` once v1.0.0 is released.

## Use the component

Load the single script and put the element in a form. The field submits minutes after midnight.

```html
<script defer src="./tide-wheel/tide-wheel.js"></script>
<form><tide-wheel name="observation" value="720"></tide-wheel></form>
```

The supported values are 0–1425 in 15-minute increments. The `value` attribute defines the reset value; the numeric property is the current value. Dragging emits `input` on tick changes; releasing commits one `change`. A cancelled drag restores its starting value. Both events include `detail.value`, `detail.time`, and `detail.level`. Disabling the element prevents input and excludes it from form submission.

The dial supports arrows, Page Up/Down, Home/End, touch, and reduced motion. Its artwork is inline SVG. No external assets, dependencies, credentials, or network requests are needed.

### Additional fields
- `<sounding-rule name="depth">` exposes `value` as a numeric `[shallow, deep]` pair. The submitted value is two comma-separated readings in meters. The keyboard-accessible stops cannot cross.
- `<beacon-shutter name="aperture">` exposes `value` as `closed`, `slit`, or `open`. The choices use the native radio keyboard model. The plates move from their current position to the new stop.

## Choreography

| Beat | What moves | Feedback |
| --- | --- | --- |
| Rest | Tiny glass ripple; the needle is still | Engraved tick and exact recorded time |
| Contact | Pointer captures; needle follows the drag | Trace cursor and level update at each tick |
| Commit | Needle stays on the selected tick | A single change event |
| Cancel | Needle returns to the initial value | No committed change |

The artwork is original. This edition has no bundled recordings; the scenes rely on visible movement and their native interaction states.
