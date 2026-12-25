'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');

const loader = require('..');
const compile = require('./compile');

const build = (source, options) =>
  compile(source, {
    rules: [
      {
        test: /foo\.js$|\.css$/,
        use: [{ loader: 'loader-under-test', options }],
      },
    ],
  });

const isEmpty = ({ exported, errors }) => {
  assert.deepEqual(errors, []);
  assert.deepEqual(Object.keys(exported), []);
};

test('exports the loader itself', () => {
  assert.equal(typeof loader, 'function');
  assert.equal(loader(), '');
});

test('empties a JavaScript module without running it', async () => {
  isEmpty(await build("module.exports = require('./foo.js');"));
});

test('empties a file webpack could not parse', async () => {
  isEmpty(await build("module.exports = require('./fixture.css');"));
});

test('works as an inline loader', async () => {
  isEmpty(await compile("module.exports = require('loader-under-test!./foo.js');"));
});

test('accepts empty options', async () => {
  isEmpty(await build("module.exports = require('./foo.js');", {}));
  isEmpty(await compile("module.exports = require('loader-under-test?!./foo.js');"));
});

test('rejects options, as an object or a query', async () => {
  const object = await build("require('./foo.js');", { unknown: true });
  const query = await compile("require('loader-under-test?unknown!./foo.js');");

  for (const { errors } of [object, query]) {
    assert.equal(errors.length, 1);
    assert.match(errors[0], /null-loader has no options/);
  }
});
