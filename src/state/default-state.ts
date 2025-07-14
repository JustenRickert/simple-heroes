import {
  type Checkpoint,
  CheckpointId,
  type GameState,
  type Manifest,
  Page,
} from "../types.ts";
import { LOCAL_STORAGE_KEY } from "./constant.ts";
import { makeMessenger } from "./messenger.ts";

export function makeDefaultState(): GameState {
  return {
    checkpoints: {
      ...Object.values(CheckpointId).reduce(
        (acc, id) => {
          acc[id] = {
            id,
            manifests: [],
            unlocked: [
              CheckpointId.Central,
              CheckpointId.DowntownEast,
              CheckpointId.DowntownWest,
            ].some((cid) => cid === id),
            culture: 0,
            level: 1,
          };
          return acc;
        },
        {} as Record<CheckpointId, Checkpoint>
      ),
    },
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
