# null-loader

> **This is the `unabandoned` fork.** Upstream `null-loader` has not released since 4.0.1 (October 2020).
> This fork is published as
> [`@unabandoned/null-loader`](https://www.npmjs.com/package/@unabandoned/null-loader). To switch without
> touching your webpack config, alias it:
>
> ```bash
> npm install null-loader@npm:@unabandoned/null-loader
> ```
>
> What changed since 4.0.1:
>
> - It has no dependencies.
> - It needs webpack 5 and Node 22.12 or later.
> - The loader itself is the CommonJS export, with no `default` property.
>
> Report problems with the fork [here](https://github.com/unabandoned/null-loader/issues), not upstream.

For new webpack 5 projects, prefer setting
[`resolve.alias`](https://webpack.js.org/configuration/resolve/#resolvealias) to `false` for the module.

A webpack loader that returns an empty module.

One use for this loader is to silence modules imported by a dependency. Say, for
example, your project relies on an ES6 library that imports a polyfill you don't
need, so removing it will cause no loss in functionality.

## Getting Started

To begin, you'll need to install `null-loader`:

```console
$ npm install null-loader@npm:@unabandoned/null-loader --save-dev
```

Then add the loader to your `webpack` config. For example:

```js
// webpack.config.js
const path = require('path');

module.exports = {
  module: {
    rules: [
      {
        // Test for a polyfill (or any file) and it won't be included in your
        // bundle
        test: path.resolve(__dirname, 'node_modules/library/polyfill.js'),
        use: 'null-loader',
      },
    ],
  },
};
```

And run `webpack` via your preferred method.

## License

[MIT](./LICENSE)
