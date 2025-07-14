import type { GameState, MessengerId, Page } from "../../types.ts";
import { setGameState } from "../index.ts";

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

export function setSelectedMessengerId(selectedMessengerId: "" | MessengerId) {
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
