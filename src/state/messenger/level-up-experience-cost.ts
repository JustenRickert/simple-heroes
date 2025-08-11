import { Messenger } from "../../types.ts";

const BASE = 10;
const RATE = 0.5;

export function levelUpExperienceCost(messenger: Messenger) {
  const { level } = messenger;
  return BASE * (1 + RATE) ** (level - 1);
}
