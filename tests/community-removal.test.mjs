import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

test('public pages and sitemap do not advertise the retired community', () => {
  for (const name of [...readdirSync('.').filter(file => file.endsWith('.html')), 'sitemap.xml']) {
    const text = readFileSync(name, 'utf8');
    assert.doesNotMatch(text, /community|discord/i, name);
  }
  const retiredPage = readFileSync('community.html', 'utf8');
  assert.match(retiredPage, /http-equiv="refresh" content="0; url=\.\//);
});
