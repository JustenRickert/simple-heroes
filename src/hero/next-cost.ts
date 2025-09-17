import { atom } from "jotai";

import { GameState } from "../types.ts";
import { $Heroes } from "../state/index.ts";
import { keys } from "../util/keys.ts";

const BASE = 25;
const RATE = 13;

export function heroNextCost({ heroes }: Pick<GameState, "heroes">) {
  const count = keys(heroes).length;
  return Math.floor(BASE * (1 + RATE) ** count);
}

export const $NextHeroCost = atom((get) => {
  const messengers = get($Heroes);
  return heroNextCost({ heroes: messengers });
});
