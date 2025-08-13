import type { Checkpoint, GameState } from "../types-old.ts";

export function buyCheckpointCost(state: GameState) {
  const BASE = 100;
  const RATE = 1.5;
  const n = Object.values(state.checkpoints).filter((c) => c.unlocked).length;
  return Math.floor(BASE * RATE ** (n - 1));
}

/**
 * @deprecated I don't like this idea I think. I would prefer to unlock
 * additional `manifest`s by adding `culture` to a `checkpoint`. Getting
 * additional `checkpoint`s would happen by purchase with `point`s
 */
export function levelCheckpointCost(checkpoint: Checkpoint) {
  const BASE = 10;
  const RATE = 1.5;
  return Math.floor(BASE * RATE ** (checkpoint.level - 1));
}
