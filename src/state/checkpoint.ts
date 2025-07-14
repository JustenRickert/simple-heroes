import { randomWalk } from "../graph.ts";
import type { Checkpoint, Manifest } from "../types.ts";
import { uniqueId } from "../util/unique-id.ts";

export function makeManifest(checkpoint: Checkpoint): Manifest {
  return {
    id: uniqueId(),
    checkpoints: randomWalk(checkpoint, 3),
    difficultyMultiplier: 1,
    points: 1,
    startTime: Date.now(),
    duration: 60e3,
  };
}
