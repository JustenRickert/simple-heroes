import type { GameState } from "../types.ts";

export function makeDefaultState(): GameState {
  return {
    messengers: [],
    unrelated: 15,
  };
}
