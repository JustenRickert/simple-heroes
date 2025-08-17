import { Messenger } from "../../types-old.ts";

const BASE = 10;
const RATE = 0.5;

export function levelUpExperienceCost(messenger: Messenger) {
  const { level } = messenger;
  return Math.floor(BASE * (1 + RATE) ** (level - 1));
}
