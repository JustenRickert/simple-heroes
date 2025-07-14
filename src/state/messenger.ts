import {
  type ActivityTraveling,
  type ActivityWorking,
  Checkpoint,
  type ManifestNeededForWorking,
  type Messenger,
} from "../types.ts";
import { uniqueId } from "../util/unique-id.ts";

export function isActivityTraveling(
  activity: Messenger["activity"]
): activity is ActivityTraveling {
  return activity?.__type === "Traveling";
}

export function isActivityWorking(
  activity: Messenger["activity"]
): activity is ActivityWorking {
  return activity?.__type === "Working";
}

export function makeMessengerTravellingActivity({
  from,
  to,
  manifest,
}: {
  from: Checkpoint;
  to: Checkpoint;
  manifest: ManifestNeededForWorking;
}): ActivityTraveling {
  return {
    __type: "Traveling",
    from,
    to,
    manifest,
    startTime: Date.now(),
  };
}

export function makeMessengerWorkingActivity(
  manifest: ManifestNeededForWorking
): ActivityWorking {
  return {
    __type: "Working",
    checkpoints: manifest.checkpoints,
    points: manifest.points,
    difficultyMultiplier: manifest.difficultyMultiplier,
    lastCheckpointIndex: 0,
    lastCheckpointTime: Date.now(),
  };
}

export function levelUpExperienceCost(messenger: Messenger) {
  const BASE = 10;
  const RATE = 1.5;
  return BASE * RATE ** (messenger.level - 1);
}

export function makeMessenger(): Messenger {
  return {
    id: `messenger-${uniqueId()}`,
    location: Checkpoint.Central,
    activity: null,
    experience: 0,
    level: 1,
    upgrades: {
      points: {
        level: 1,
      },
      sprinting: {
        level: 1,
      },
      punching: {
        level: 1,
      },
      descending: {
        level: 1,
      },
      climbing: {
        level: 1,
      },
    },
    stats: {
      totalManifestsCompleted: 0,
      totalPointsCollected: 0,
    },
  };
}
