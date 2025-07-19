import {
  CheckpointId,
  type Manifesting,
  type Manifest,
  type Messenger,
  type Traveling,
} from "../types.ts";
import { chance } from "../util/chance.ts";
import { logistic } from "../util/logistic.ts";
import { uniqueId } from "../util/unique-id.ts";
import { CONFIG_CHECKPOINTS, CONFIG_MANIFESTS } from "./config-checkpoint.ts";

export function isManifesting(activity: Messenger["activity"]) {
  return activity?.__type === "Manifesting";
}

export function isTraveling(
  activity: Messenger["activity"]
): activity is Traveling {
  return activity?.__type === "Traveling";
}

// export function isActivityWorking(
//   activity: Messenger["activity"]
// ): activity is ActivityWorking {
//   return activity?.__type === "Working";
// }

// export function makeMessengerTravellingActivity({
//   from,
//   to,
//   manifest,
// }: {
//   from: CheckpointId;
//   to: CheckpointId;
//   manifest: ManifestNeededForWorking;
// }): ActivityTraveling {
//   return {
//     __type: "Traveling",
//     from,
//     to,
//     manifest,
//     startTime: Date.now(),
//   };
// }

export function makeMessengerManifestingActivity(
  manifest: Manifest
): Manifesting {
  return {
    __type: "Manifesting",
    reference: {
      checkpointId: CONFIG_MANIFESTS[manifest.id].checkpointId,
      manifestId: manifest.id,
    },
    timer: {
      duration: 3e3,
      startTime: Date.now(),
    },
  };
}

export function messengerManifestExperienceGain(manifest: Manifest) {
  const mconfig = CONFIG_MANIFESTS[manifest.id];
  const n = mconfig.level;
  const BASE = 3;
  const RATE = 0.25;
  return Math.ceil(BASE * (1 + RATE) ** n);
}

export function messengerManifestSuccessChance(
  messenger: Messenger,
  manifest: Manifest
) {
  const mconfig = CONFIG_MANIFESTS[manifest.id];
  const cconfig = CONFIG_CHECKPOINTS[mconfig.checkpointId];
  const difficulty = cconfig.difficulty * mconfig.level;
  return logistic(difficulty, difficulty, messenger.level);
}

export function levelUpExperienceCost(messenger: Messenger) {
  const BASE = 10;
  const RATE = 1.5;
  return Math.floor(BASE * RATE ** (messenger.level - 1));
}

export function makeMessenger(): Messenger {
  return {
    id: `messenger-${uniqueId()}`,
    location: CheckpointId.Central,
    activity: null,
    experience: 0,
    level: 1,
    upgrades: {
      experience: { level: 1 },
      culture: { level: 1 },
      points: { level: 1 },
      sprinting: { level: 1 },
      punching: { level: 1 },
      descending: { level: 1 },
      climbing: { level: 1 },
    },
    stats: {
      totalManifestsCompleted: 0,
      totalPointsCollected: 0,
    },
  };
}
