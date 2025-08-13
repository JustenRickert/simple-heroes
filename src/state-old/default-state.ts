import {
  type Checkpoint,
  CheckpointId,
  type GameState,
  ManifestId,
  Page,
} from "../types-old.ts";
import { makeRecord } from "../util/make-record.ts";
import { CONFIG_MANIFEST_LIST } from "./config-checkpoint.ts";
import { LOCAL_STORAGE_KEY } from "./constant.ts";
import { makeManifest } from "./make-manifest.ts";
import { makeMessenger } from "./messenger.ts";

export function makeDefaultState(): GameState {
  const messengers = [makeMessenger()];

  return {
    notifications: [],
    manifests: makeRecord(
      Object.values(CONFIG_MANIFEST_LIST).map((config) =>
        makeManifest({
          manifestId: config.id,
          unlocked: config.level === 1,
        })
      )
    ),
    checkpoints: Object.values(CheckpointId).reduce(
      (checkpoints, id) => {
        checkpoints[id] = {
          id,
          unlocked: [CheckpointId.Central].some((cid) => cid === id),
          culture: 0,
          level: 1,
        };
        return checkpoints;
      },
      {} as Record<CheckpointId, Checkpoint>
    ),
    ui: {
      page: Page.Messengers,
      selectedMessengerId: messengers[0].id,
      selectedCheckpointId: CheckpointId.Central,
      selectedManifestId: ManifestId.CentralLetterDelivery,
    },
    points: 0,
    stats: {
      totalManifestsCompleted: 0,
      totalPointsCollected: 0,
    },
    messengers: messengers,
  };
}

export function getStoredState(): GameState | null {
  return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "null");
}
