import assert from 'node:assert/strict';
import test from 'node:test';
import { buildFinderUrl } from '../assets/rilavere-art-finder.js';

test('buildFinderUrl encodes the three approved filter groups', () => {
  const url = buildFinderUrl(
    '/collections/all',
    { subject: 'filter.p.m.custom.subject', mood: 'filter.p.m.custom.mood', format: 'filter.p.m.custom.format' },
    { subject: 'Tree of Life', mood: 'Calm', format: 'Square' },
  );
  assert.equal(url, '/collections/all?filter.p.m.custom.subject=Tree+of+Life&filter.p.m.custom.mood=Calm&filter.p.m.custom.format=Square');
});

test('buildFinderUrl omits empty selections without inventing results', () => {
  const url = buildFinderUrl(
    '/collections/all',
    { subject: 'filter.p.m.custom.subject', mood: 'filter.p.m.custom.mood', format: 'filter.p.m.custom.format' },
    { subject: 'Coastal & Ocean', mood: '', format: '' },
  );
  assert.equal(url, '/collections/all?filter.p.m.custom.subject=Coastal+%26+Ocean');
});
