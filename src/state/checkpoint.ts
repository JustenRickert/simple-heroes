import type { Checkpoint } from "../types.ts";

export function levelUpPointCost(checkpoint: Checkpoint) {
  const BASE = 10;
  const RATE = 1.5;
  return Math.floor(BASE * RATE ** (checkpoint.level - 1));
}
