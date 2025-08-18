import { GameState } from "../types.ts";

const DURATION_MIN = 5e3;
const DURATION_MAX = 10e3;

export function activityDurationRange(_state: GameState) {
  return [DURATION_MIN, DURATION_MAX] as const;
}

export function activityMoneyRange(_state: GameState) {
  return [5, 15] as const;
}
