import { Messenger } from "../types.ts";

const BASE = 10;
const RATE = 0.25;

export function experienceToNextLevel(messenger: Messenger) {
  const { level } = messenger;
  return Math.floor(BASE * (1 + RATE) ** (level - 1));
}
