const { readFileSync } = require('node:fs');

const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const path = tool_input?.file_path;
if (typeof path === 'string' && /(^|[\\/])(dist|vendor)[\\/]/.test(path)) {
  console.error('BLOCKED: dist/ and vendor/ are generated/vendored. Do not edit by hand.');
  process.exitCode = 2;
}
