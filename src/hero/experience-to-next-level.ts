import { Hero } from "../types.ts";

const BASE = 25;
const RATE = 0.3;

export function experienceToNextLevel(messenger: Hero) {
  const { level } = messenger;
  return Math.floor(BASE * (1 + RATE) ** (level - 1));
}
