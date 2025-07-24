import {
  CheckpointId,
  Manifesting,
  Manifest,
  Messenger,
  Traveling,
  GameState,
  MessengerUpgradeType,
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

export function messengerManifestDuration(
  messenger: Messenger,
  manifest: Manifest
) {
  const config = CONFIG_MANIFESTS[manifest.id];
  const { [MessengerUpgradeType.Speed]: speed } = messenger.upgrades;
  const n = config.level - speed.level;
  const BASE = 5e3;
  const RATE = 0.25;
  return Math.ceil(BASE * (1 + RATE) ** n);
}

export function makeMessengerManifestingActivity(
  messenger: Messenger,
  manifest: Manifest
): Manifesting {
  const config = CONFIG_MANIFESTS[manifest.id];
  return {
    __type: "Manifesting",
    reference: {
      checkpointId: config.checkpointId,
      manifestId: manifest.id,
    },
    timer: {
      duration: messengerManifestDuration(messenger, manifest),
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
  const { [MessengerUpgradeType.Endurance]: endurance } = messenger.upgrades;
  const difficulty = cconfig.difficulty * mconfig.level;
  return logistic(difficulty, difficulty, endurance.level);
}

export function levelUpExperienceCost(messenger: Messenger) {
  const BASE = 10;
  const RATE = 1.5;
  return Math.floor(BASE * RATE ** (messenger.level - 1));
}

export function buyAnotherMessengerCost(state: GameState) {
  const BASE = 100;
  const RATE = 1.5;
  const count = state.messengers.length;
  return Math.floor(BASE * RATE ** (count - 1));
}

export function makeMessenger(): Messenger {
  return {
    id: `messenger-${uniqueId()}`,
    location: CheckpointId.Central,
    activity: null,
    experience: 0,
    level: 1,
    upgrades: {
      culture: { level: 1 },
      speed: { level: 1 },
      endurance: { level: 1 },
    },
    stats: {
      totalManifestsCompleted: 0,
      totalPointsCollected: 0,
    },
  };
}
