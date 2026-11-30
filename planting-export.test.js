import test from 'node:test';
import assert from 'node:assert/strict';
import {exportPlantingReminder} from './planting-export.js';

test('planting export calculates the follow-up date without modifying the record', () => {
  const batch = {id: 'test-planting', variety: 'Lettuce', sow: '2027-03-01'};
  assert.deepEqual(exportPlantingReminder(batch), {
    id: 'test-planting', variety: 'Lettuce', sowDate: '2027-03-01', followUpDate: '2027-03-08',
  });
  assert.equal(batch.sow, '2027-03-01');
  assert.equal(exportPlantingReminder({...batch, sow: '2027-03-29'}).followUpDate, '2027-04-05');
  assert.equal(exportPlantingReminder(batch, 14).followUpDate, '2027-03-15');
});
