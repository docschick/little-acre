import test from 'node:test';
import assert from 'node:assert/strict';
import {planningHorizon} from './planning-horizon.js';

test('planning horizon handles month, year, and leap-day boundaries',()=>{
  assert.equal(planningHorizon('2027-03-15'),'2027-04-14');
  assert.equal(planningHorizon('2027-12-15'),'2028-01-14');
  assert.equal(planningHorizon('2028-02-01'),'2028-03-02');
});
