import {
  CheckpointId,
  GameState,
  GameStateReducer,
  MessengerId,
  Page,
} from "../../types.ts";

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
    return {
      ...state,
      ui: {
        ...state.ui,
        selectedCheckpointId,
      },
    };
  };
}
