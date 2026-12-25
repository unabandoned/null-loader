'use strict';

module.exports = function loader() {
  return '';
};

// The pitch returns first, so webpack never reads the file or runs the loaders after this one.
module.exports.pitch = function pitch() {
  const { query } = this;

  // `?` and `?{}` are inline queries that carry no options.
  const hasOptions =
    typeof query === 'string'
      ? !/^(\?(\{\s*\})?)?$/.test(query)
      : Object.keys(query ?? {}).length > 0;

  if (hasOptions) {
    throw new Error('null-loader has no options, but some were given.');
  }

  return '';
};
