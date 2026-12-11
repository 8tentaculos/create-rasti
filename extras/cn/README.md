# cn

A tiny helper that joins conditional class names into a single string. It accepts strings, numbers, nested arrays, and objects whose keys are kept when their value is truthy.

## Installation

cn is not published to npm: it is a single file with no dependencies, meant to be copied into an application and owned there.

```bash
cp cn/src/index.js ./src/lib/cn.js
```

## Usage

```javascript
import cn from './lib/cn.js';

cn('a', 'b');                     // => 'a b'
cn('a', { b : true, c : false }); // => 'a b'
cn('a', ['b', ['c']]);            // => 'a b c'
cn('base', isActive && 'active'); // conditional, falsy values are skipped
```

In a template:

```javascript
const button = ({ className, disabled }) => `
    <button class="${cn('button', className, { 'is-disabled' : disabled })}">
        Save
    </button>
`;
```

## API

`cn(...args)` returns a space-separated `string`.

Each argument may be:

| Type | Behavior |
|---|---|
| `string` / `number` | Added as-is when truthy. |
| `Array` | Flattened recursively (nesting supported). |
| `Object` | Each key is added when its value is truthy. |
| falsy (`null`, `undefined`, `false`, `0`, `''`) | Skipped. |

## License

[MIT](../../LICENSE)
