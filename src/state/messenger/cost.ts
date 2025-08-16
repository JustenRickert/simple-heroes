import { GameState } from "../../types.ts";

const BASE = 25;
const RATE = 2.5;

export function nextMessengerCost(state: GameState) {
  const count = Object.keys(state.messengers).length;
  return Math.floor(BASE * (1 + RATE) ** count);
}
