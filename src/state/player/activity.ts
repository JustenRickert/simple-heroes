import { GameState } from "../../types.ts";

const DURATION_DEVIATION = 0.5;
const DURATION_ACTIVITY = 3e3;

export function activityDurationRange(_state: GameState) {
  const min = DURATION_DEVIATION * DURATION_ACTIVITY;
  const max = (1 + DURATION_DEVIATION) * DURATION_ACTIVITY;
  return [min, max] as const;
}

const MONEY_DEVIATION = 0.5;
const MONEY_BASE = 10;

export function activityMoneyRange(_state: GameState) {
  const min = MONEY_DEVIATION * MONEY_BASE;
  const max = (1 + MONEY_DEVIATION) * MONEY_BASE;
  return [min, max] as const;
}
