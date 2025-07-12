import type { GameState } from "../types.ts";
import { makeMessenger } from "./messenger.ts";

export function makeDefaultState(): GameState {
  return {
    points: 0,
    messengers: [makeMessenger(), makeMessenger(), makeMessenger()],
  };
}
