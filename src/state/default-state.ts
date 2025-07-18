import {
  type Checkpoint,
  CheckpointId,
  type GameState,
  Page,
} from "../types.ts";
import { makeManifest } from "./manifest.ts";
import { CONFIG_CHECKPOINTS } from "./config-checkpoint.ts";
import { LOCAL_STORAGE_KEY } from "./constant.ts";
import { makeMessenger } from "./messenger.ts";

export function makeDefaultState(): GameState {
  return {
    checkpoints: Object.values(CheckpointId).reduce(
      (checkpoints, id) => {
        const config = CONFIG_CHECKPOINTS[id];
        checkpoints[id] = {
          id,
          manifests: Object.values(config.manifests).map((config) =>
            makeManifest({
              checkpointId: id,
              manifestId: config.id,
              unlocked: config.level === 1,
            })
          ),
          unlocked: [CheckpointId.Central].some((cid) => cid === id),
          culture: 0,
          level: 1,
        };
        return checkpoints;
      },
      {} as Record<CheckpointId, Checkpoint>
    ),
    ui: {
      page: Page.Checkpoints,
      selectedMessengerId: "",
    },
    points: 0,
    stats: {
      totalManifestsCompleted: 0,
      totalPointsCollected: 0,
    },
    messengers: [makeMessenger(), makeMessenger(), makeMessenger()],
  };
}

export function getStoredState(): GameState | null {
  return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "null");
}
