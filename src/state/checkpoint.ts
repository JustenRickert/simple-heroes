import { randomWalk } from "../graph.ts";
import type { CheckpointId, Manifest } from "../types.ts";
import { uniqueId } from "../util/unique-id.ts";

export function makeManifest({
  checkpointId,
  level,
}: {
  level: number;
  checkpointId: CheckpointId;
}): Manifest {
  return {
    id: uniqueId(),
    checkpoints: randomWalk(checkpointId, 3),
    level,
    points: 1,
    startTime: Date.now(),
    duration: 60e3,
  };
}
