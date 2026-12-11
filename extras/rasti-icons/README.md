# rasti-icons

Generate [Rasti](https://rasti.js.org) components from GitHub-hosted SVG icon sets.

- Built-in presets for popular MIT-licensed icon sets
- Any GitHub directory of SVG files as a custom source
- One component per icon, sized and labelled through props
- Icons follow the text color

## Installation

rasti-icons is not published to npm. It is a Node CLI with no dependencies (Node >= 22): copy the folder and run `bin/rasti-icons.js`. The generated components only need `rasti`.

## Usage

### Built-in presets

```bash
node bin/rasti-icons.js --preset heroicons-outline
node bin/rasti-icons.js --preset akar-icons --output ./src/icons
node bin/rasti-icons.js --preset feathericon --output ./src/icons
node bin/rasti-icons.js --preset pixelarticons --output ./src/icons
```

| Preset | Source | License |
|---|---|---|
| `heroicons-outline` | [Heroicons](https://heroicons.com) by Tailwind Labs | MIT |
| `heroicons-solid` | [Heroicons](https://heroicons.com) by Tailwind Labs | MIT |
| `akar-icons` | [Akar Icons](https://akaricons.com) by Arturo Wibawa | MIT |
| `feathericon` | [Feathericon](https://feathericon.github.io/feathericon/) by Megumi Hano | MIT |
| `pixelarticons` | [Pixelarticons](https://pixelarticons.com) by Halfmage | MIT |

When `--output` is omitted, preset output defaults to `./icons/<preset>`.

### Custom SVG set

```bash
node bin/rasti-icons.js \
  --source https://api.github.com/repos/owner/repo/contents/path/to/svgs \
  --license https://raw.githubusercontent.com/owner/repo/main/LICENSE \
  --output ./icons
```

`--source` must be a GitHub contents API URL of the directory (`https://api.github.com/repos/<owner>/<repo>/contents/<path>`), with an optional `?ref=<branch|tag|sha>` (default `HEAD`). The directory is listed with the Git Trees API, so sets past the contents API's 1000-entry limit come complete, and the SVG files are downloaded from `raw.githubusercontent.com`. `--license` is optional. Custom source output defaults to `./icons`.

SVGs are downloaded at generation time, so this requires an internet connection.

## Generated components

Each SVG file becomes a Rasti component. Filenames are converted from `kebab-case.svg` to `PascalCase.js`. All props are optional:

| Prop | Description |
|---|---|
| `className` | Class of the `<svg>` element. Without it, no `class` attribute is written. |
| `size` | Width and height. Defaults to the original SVG dimensions. |
| `width`, `height` | Override `size` for one dimension. |
| `label` | Accessible name: renders `role="img"` and `aria-label`. Without it the icon is decorative and gets `aria-hidden="true"`. |

```javascript
import { Component } from 'rasti';
import Heart from './icons/Heart.js';

// In a template — decorative, at the original size.
const Liked = Component.create`<p><${Heart} className="icon" /> Liked</p>`;

// Standalone — custom size, with an accessible name.
Heart.mount({ size : 32, label : 'Favorite' }, container);
```

Icons follow the text color: hardcoded black fills and strokes are turned into `currentColor`. The generator also drops what an inline icon doesn't need — XML prolog, comments, `title`, `desc`, namespace declarations and unreferenced ids.

When a license URL is given (always, for presets), the output directory gets a `LICENSE.txt` with the upstream icon set license.

## License

[MIT](../../LICENSE)
