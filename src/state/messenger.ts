import { randomWalk } from "../graph.ts";
import { Checkpoint, type Messenger, type Task } from "../types.ts";
import { uniqueId } from "../util/unique-id.ts";

export function makeMessengerTask(): Task {
  return {
    checkpoints: randomWalk(Checkpoint.Central, 3),
    points: 0,
    difficultyMultiplier: 1,
    lastCheckpointIndex: -1,
    lastCheckpointTime: Date.now(),
  };
}

export function makeMessenger(): Messenger {
  return {
    id: `messenger-${uniqueId()}`,
    task: null,
  };
}
