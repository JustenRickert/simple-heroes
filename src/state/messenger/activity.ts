import { GameState, MessengerId } from "../../types.ts";

const MONEY_LOW = 5;
const MONEY_HIGH = 7;

export function activityMoneyRange() {
  return [MONEY_LOW, MONEY_HIGH] as const;
}
