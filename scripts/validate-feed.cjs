/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const channels = ['beta', 'stable'];

for (const channel of channels) {
	const filePath = path.join(root, 'desktop', channel, 'darwin-arm64.json');
	const feed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
	assert.equal(typeof feed.url, 'string');
	assert.match(feed.url, /^https:\/\/github\.com\/ABLint\/folian-config\/releases\/download\//);
	assert.equal(typeof feed.name, 'string');
	assert.match(feed.name, /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/);
	assert.equal(typeof feed.notes, 'string');
	assert.ok(feed.notes.length > 0);
	assert.equal(Number.isNaN(Date.parse(feed.pub_date)), false);
}

const vercelConfig = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
assert.equal(vercelConfig.rewrites[0].source, '/desktop');
assert.equal(vercelConfig.rewrites[0].destination, '/desktop/beta/darwin-arm64.json');
assert.match(JSON.stringify(vercelConfig.headers), /immutable/);
assert.match(JSON.stringify(vercelConfig.headers), /application\/json/);

console.log('Folian update feed validation passed.');
