import { Hero } from "../types.ts";

const BASE = 25;
const RATE = 0.3;

export function experienceForLevelUp(hero: Hero) {
  const { level } = hero;
  return Math.floor(BASE * (1 + RATE) ** (level - 1));
}
