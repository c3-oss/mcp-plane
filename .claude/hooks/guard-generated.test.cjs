const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { resolve } = require('node:path');
const { test } = require('node:test');
const { hooks } = require('../settings.json');

for (const [tool, path, expected] of [
  ['Edit', '/project/dist/index.js', 2],
  ['Write', 'vendor/package/source.go', 2],
  ['Edit', 'sub dir/dist/output', 2],
  ['Write', 'C:\\project\\vendor\\file', 2],
  ['Edit', 'src/server.ts', 0],
  ['Write', 'src/vendor-tools/index.js', 0],
  ['Edit', 'src/dist.js', 0],
  ['Write', undefined, 0],
]) {
  test(`${tool} ${path}`, () => {
    const rule = hooks.PreToolUse.find(({ matcher }) => new RegExp(matcher).test(tool));
    const result = spawnSync('sh', ['-c', rule.hooks[0].command], {
      env: { PATH: process.env.PATH, CLAUDE_PROJECT_DIR: resolve(__dirname, '../..') },
      input: JSON.stringify({ tool_name: tool, tool_input: { file_path: path, content: 'dist/file' } }),
      encoding: 'utf8',
    });
    assert.equal(result.status, expected, result.stderr);
    assert.equal(result.stdout, '');
    if (expected === 2) assert.match(result.stderr, /^BLOCKED:/);
    else assert.equal(result.stderr, '');
  });
}
