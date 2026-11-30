import {addDays} from './planner.js';

/** Build a portable planting reminder without changing the saved garden. */
export function exportPlantingReminder(batch, followUpDays = 7) {
  return {
    id: batch.id,
    variety: batch.variety,
    sowDate: batch.sow,
    followUpDate: addDays(batch.sow, followUpDays),
  };
}
