import { shortestPath } from "../graph.ts";
import {
  Checkpoint,
  type Manifest,
  type Messenger,
  type Traveling,
  type Working,
} from "../types.ts";
import { uniqueId } from "../util/unique-id.ts";

export function isTravellingActivity(
  activity: Messenger["activity"]
): activity is Traveling {
  return activity?.__type === "Traveling";
}

export function isWorkingActivity(
  activity: Messenger["activity"]
): activity is Working {
  return activity?.__type === "Working";
}

export function makeMessengerTravellingActivity({
  from,
  to,
  manifest,
}: {
  from: Checkpoint;
  to: Checkpoint;
  manifest: Manifest;
}): Traveling {
  return {
    __type: "Traveling",
    from,
    to,
    manifest,
    startTime: Date.now(),
  };
}

export function makeMessengerWorkingActivity(manifest: Manifest): Working {
  return {
    __type: "Working",
    checkpoints: manifest.checkpoints,
    points: manifest.points,
    difficultyMultiplier: manifest.difficultyMultplier,
    lastCheckpointIndex: 0,
    lastCheckpointTime: Date.now(),
  };
}

export function makeMessenger(): Messenger {
  return {
    id: `messenger-${uniqueId()}`,
    location: Checkpoint.Central,
    activity: null,
  };
}
