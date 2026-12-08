import {methods} from './planner.js';

export function plantingMethodLabel(method){
  return methods[method] || 'Unknown planting method';
}
