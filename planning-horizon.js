import {addDays} from './planner.js';

/** Last date included in the overview's thirty-day planning window. */
export function planningHorizon(date) {
  return addDays(date, 30);
}
