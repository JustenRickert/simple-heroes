import { atom } from "jotai";

import { GameState } from "../types.ts";
import { $Heroes } from "../state/index.ts";

const BASE = 25;
const RATE = 34;

export function messengerNextCost({
  heroes: messengers,
}: Pick<GameState, "messengers">) {
  const count = Object.keys(messengers).length;
  return Math.floor(BASE * (1 + RATE) ** count);
}

export const $NextMessengerCost = atom((get) => {
  const messengers = get($Heroes);
  return messengerNextCost({ heroes: messengers });
});
