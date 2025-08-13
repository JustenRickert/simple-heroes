import { GameState } from "../types.ts";

export function makeDefaultState(): GameState {
  return {
    money: 0,
    moneyActivity: {
      lastTimestamp: Date.now(),
    },
  };
}
