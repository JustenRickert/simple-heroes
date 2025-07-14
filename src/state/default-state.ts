import { Checkpoint, type Manifest, type GameState, Page } from "../types.ts";
import { LOCAL_STORAGE_KEY } from "./constant.ts";
import { makeMessenger } from "./messenger.ts";

export function makeDefaultState(): GameState {
  const manifests = Object.values(Checkpoint).reduce(
    (r, c) => {
      r[c] = [];
      return r;
    },
    {} as Record<Checkpoint, Manifest[]>
  );
  return {
    ui: {
      page: Page.Checkpoints,
      selectedMessengerId: "",
    },
    points: 0,
    stats: {
      totalManifestsCompleted: 0,
      totalPointsCollected: 0,
    },
    manifests,
    messengers: [makeMessenger(), makeMessenger(), makeMessenger()],
  };
}

export function getStoredState(): GameState | null {
  return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "null");
}
