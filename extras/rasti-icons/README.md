# rasti-icons

Generate [Rasti](https://rasti.js.org) components from GitHub-hosted SVG icon sets.

This tool is used by `create-rasti --icons`, and it can also run directly when a project needs to regenerate icons or use a custom SVG source.

## With create-rasti

```bash
npm create rasti my-app -- --icons
npm create rasti my-app -- --icons pixelarticons
npm create rasti my-app -- --icons heroicons-outline,heroicons-solid
```

The default preset is `heroicons-outline`. A single preset writes components to `src/icons/`; multiple presets write each set to `src/icons/<preset>/`.

## Standalone usage

### Built-in presets

```bash
node bin/rasti-icons.js --preset heroicons-outline
node bin/rasti-icons.js --preset akar-icons --output ./src/icons
node bin/rasti-icons.js --preset feathericon --output ./src/icons
node bin/rasti-icons.js --preset pixelarticons --output ./src/icons
```

Available presets: `heroicons-outline`, `heroicons-solid`, `akar-icons`, `feathericon`, `pixelarticons`.

When `--output` is omitted, preset output defaults to `./icons/<preset>`.

### Custom SVG set

```bash
node bin/rasti-icons.js \
  --source https://api.github.com/repos/owner/repo/contents/path/to/svgs \
  --license https://raw.githubusercontent.com/owner/repo/main/LICENSE \
  --output ./icons
```

`--source` must be a GitHub contents API URL of the directory (`https://api.github.com/repos/<owner>/<repo>/contents/<path>`), with an optional `?ref=<branch|tag|sha>` (default `HEAD`). The directory is listed with the Git Trees API, so sets past the contents API's 1000-entry limit come complete, and the SVG files are downloaded from `raw.githubusercontent.com`. `--license` is optional. Custom source output defaults to `./icons`.

## Generated components

Each SVG file becomes a Rasti component. All props are optional:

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

Icon filenames are converted from `kebab-case.svg` to `PascalCase.js`.

## Licenses

Each generated output directory contains a `LICENSE.txt` with the upstream icon set license when a license URL is provided.

## License

[MIT](../../LICENSE)
