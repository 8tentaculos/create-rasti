# create-rasti

Scaffold [Rasti](https://rasti.js.org) + [Vite](https://vite.dev) projects from the command line.

Pick a template (SPA, SSR, or pre-rendered Static), add styling, routing, and icon components — get a ready-to-run project in seconds.

## Quick start

```bash
npm create rasti        # interactive
npm create rasti my-app # SPA, non-interactive
```

Create a server-rendered project with routing and Tailwind:

```bash
npm create rasti my-app -- --ssr --router --tailwind
```

npm needs the `--` to pass the options on to create-rasti; without it they are dropped silently. `npx create-rasti`, `pnpm create rasti` and `yarn create rasti` take them directly.

## Templates

- **SPA** *(default)*: Rasti + Vite for client-rendered applications.
- **SSR** *(`--ssr`)*: Rasti + Vite + Express, rendered on the server and hydrated in the browser.
- **Static** *(`--static`)*: SSR in development, plus `npm run build:static` to pre-render the URLs declared in `static.config.js` into `dist/static`.

For Static projects, string entries derive the output path from the route (`/about/` becomes `about/index.html`). Object entries such as `{ route, output }` allow custom output files, including a top-level `404.html`.

## Styling

Styling options are mutually exclusive:

- **`--tailwind`**: add [Tailwind CSS](https://tailwindcss.com).
- **`--cssfun`**: add [CSSFUN](https://cssfun.js.org), including light and dark theme setup.

Without either flag, the generated project uses plain CSS.

## TypeScript

**`--ts`** (or `--typescript`) writes the app in TypeScript, with every template and styling option:

- The sources in `src/` are `.ts`, with components written as `Component` subclasses, the form Rasti types best.
- `tsconfig.json` is strict, and Vite strips the types. `npm run typecheck` runs `tsc`, and so does `npm run build` before building.
- The router, `cn` and icon components stay JavaScript typed with JSDoc, and so does the Express server in SSR projects. `tsc` checks them too (`checkJs`).

## Routing

**`--router`** adds [micro-router](extras/micro-router/README.md), a small universal router built on [path-to-regexp](https://github.com/pillarjs/path-to-regexp): route matching, URL creation, browser history, and delegated `a[data-router]` links. It works with SPA, SSR, and Static templates.

The router is copied into the generated project as `src/lib/router.js`, then wired through `src/router-setup.js`, example pages, and an App shell with navigation. The project routes before mounting `App`, so a route can load its page as a chunk of its own: the example `About` page is code-split, and the hydrating client waits for it before rendering. The server loads every code-split page before its first render, so each response renders the same way whatever pages earlier requests loaded (with CSSFUN, every page embeds the style sheets of all of them).

## Icons

**`--icons [preset[,preset...]]`** runs [rasti-icons](extras/rasti-icons/README.md) to generate one Rasti component per SVG icon under `src/icons/`:

```js
import { Component } from 'rasti';
import Heart from './icons/Heart.js';

const LikeButton = Component.create`
    <button>
        <${Heart} className="icon" size="20" label="Like" />
    </button>
`;
```

Icons are decorative (`aria-hidden`) unless they get a `label`. See [rasti-icons](extras/rasti-icons/README.md) for all props.

A single preset writes components directly to `src/icons/`. Multiple presets write each set under `src/icons/<preset>/`.

| Preset | Source | License |
|---|---|---|
| `heroicons-outline` *(default)* | [Heroicons](https://heroicons.com) by Tailwind Labs | MIT |
| `heroicons-solid` | [Heroicons](https://heroicons.com) by Tailwind Labs | MIT |
| `akar-icons` | [Akar Icons](https://akaricons.com) by Arturo Wibawa | MIT |
| `feathericon` | [Feathericon](https://feathericon.github.io/feathericon/) by Megumi Hano | MIT |
| `pixelarticons` | [Pixelarticons](https://pixelarticons.com) by Halfmage | MIT |

SVGs are downloaded from GitHub when the project is generated, so this option requires an internet connection.

## Agents

The CLI writes an `AGENTS.md` to the generated project root with project-specific context (stack, commands, architecture, conventions). It also installs the [Agent Skills](https://agentskills.io) that ship with the libraries the project uses — `rasti` always, `cssfun` with `--cssfun` — in `.agents/skills/`, linked from `.claude/skills/`. The skills come from the CLI's own copy of each package, on the same version range the project depends on, so no network is needed.

## Mini projects

Part of what create-rasti writes comes from small standalone packages in [`extras/`](extras). They are copied into the project as source, not installed from npm, so they are yours to read and change. Each one is a project of its own: micro-router and cn are framework-agnostic, and rasti-icons works with any Rasti project.

| Package | Description | In generated projects |
|---|---|---|
| [micro-router](extras/micro-router/README.md) | Universal router: matching, URL building, history, delegated links, async actions | `src/lib/router.js` with `--router` |
| [rasti-icons](extras/rasti-icons/README.md) | Generates Rasti components from GitHub-hosted SVG icon sets | `src/icons/` with `--icons` |
| [cn](extras/cn/README.md) | Joins conditional class names into a string | `src/lib/cn.js`, always |

## Flags

| Flag | Description |
|------|-------------|
| `--ssr` | Use the SSR template |
| `--static` | Use the Static template |
| `--tailwind` | Add Tailwind CSS |
| `--cssfun` | Add CSSFUN |
| `--router` | Add micro-router |
| `--icons [preset[,preset]]` | Add rasti-icons (default preset: `heroicons-outline`) |
| `--ts` | Write the app in TypeScript (alias: `--typescript`) |
| `--help` | Show help |

`--ssr`/`--static` and `--tailwind`/`--cssfun` are mutually exclusive.

## Development

```bash
git clone https://github.com/8tentaculos/create-rasti.git
cd create-rasti
npm install
npm run test
npx create-rasti
```

Before bumping any version pinned in generated projects, see [`docs/VERSIONS.md`](docs/VERSIONS.md).

## License

[MIT](LICENSE)
