import test from 'node:test';
import assert from 'node:assert/strict';
import archive from '../data/archive.json' with { type: 'json' };
import worlds from '../data/worlds.json' with { type: 'json' };
import { recordsByWorld, recordType, displayDate } from '../src/archive.js';

test('every approved record is reachable at its configured destination', () => {
  assert.equal(archive.records.length, 29);
  assert.deepEqual(worlds.worlds.map(world => recordsByWorld.get(world.id)?.length), [1, 4, 2, 5, 6, 3, 3, 5]);
  assert.equal(recordsByWorld.get('ai')[0].type, 'capstone');
  assert.equal(recordsByWorld.get('oort').length, 5);
  assert.equal(worlds.worlds.find(world => world.id === 'education').subtitle,
    'Beyond my work as a data science and AI expert and independent researcher, I mentor learners and assess professional competencies.');
});

test('all eleven writing records have the Medium label', () => {
  const essays = archive.records.filter(record => record.type === 'essay');
  assert.equal(essays.length, 11);
  assert.ok(essays.every(record => recordType(record) === 'Medium article / essay'));
});

test('grouped achievements retain items, dates and approved source URLs', () => {
  const earth = recordsByWorld.get('earth-space');
  assert.equal(earth.reduce((total, record) => total + (record.items.length || 1), 0), 8);
  assert.ok(archive.records.some(record => record.items.some(item => item.sources.length)));
  for (const record of archive.records) {
    for (const source of [...record.sources, ...record.items.flatMap(item => item.sources)]) {
      assert.equal(new URL(source.url).protocol, 'https:');
    }
  }
  assert.equal(displayDate(null), '');
  assert.equal(displayDate({ value: '2026', precision: 'year' }), '2026');
  assert.equal(displayDate({ value: '2026-03', precision: 'month' }), 'March 2026');
  assert.equal(displayDate({ value: '2026-03-09', precision: 'day' }), '9 March 2026');
});
