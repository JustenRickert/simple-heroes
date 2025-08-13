import {
  CheckpointId,
  GameState,
  GameStateReducer,
  ManifestId,
  MessengerId,
  Page,
} from "../../types-old.ts";
import { invariant } from "../../util/invariant.ts";
import {
  CONFIG_CHECKPOINTS,
  MANIFEST_IDS_BY_CHECKPOINT,
} from "../config-checkpoint.ts";

export function setPageRoute(page: Page) {
  return (state: GameState): GameState => {
    return {
      ...state,
      ui: {
        ...state.ui,
        page,
      },
    };
  };
}

export function setSelectedMessengerId(selectedMessengerId: MessengerId) {
  return (state: GameState): GameState => {
    return {
      ...state,
      ui: {
        ...state.ui,
        selectedMessengerId,
      },
    };
  };
}

export function setSelectedCheckpointId(
  selectedCheckpointId: CheckpointId
): GameStateReducer {
  return (state) => {
    const manifestIds = MANIFEST_IDS_BY_CHECKPOINT[selectedCheckpointId];
    invariant(manifestIds[0]);
    const selectedManifestId = manifestIds.includes(state.ui.selectedManifestId)
      ? state.ui.selectedManifestId
      : manifestIds[0];
    return {
      ...state,
      ui: {
        ...state.ui,
        selectedManifestId,
        selectedCheckpointId,
      },
    };
  };
}

export function setSelectedManifestId(
  selectedManifestId: ManifestId
): GameStateReducer {
  return (state) => {
    return {
      ...state,
      ui: {
        ...state.ui,
        selectedManifestId,
      },
    };
  };
}
