import test from 'node:test';
import assert from 'node:assert/strict';
import {plantingMethodLabel} from './planting-method-label.js';

test('planting method labels preserve known names and handle unknown methods',()=>{
  assert.equal(plantingMethodLabel('direct'),'Direct sow');
  assert.equal(plantingMethodLabel('indoor'),'Indoor seed start');
  assert.equal(plantingMethodLabel('missing'),'Unknown planting method');
});
