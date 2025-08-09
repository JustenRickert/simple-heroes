import { mergeRight, DeepPartial } from "../../util/merge-right.ts";
import { GameStateReducer, Ui } from "../../types.ts";

export function updateUi(ui: DeepPartial<Ui>): GameStateReducer {
  return (state) => {
    return {
      ...state,
      ui: mergeRight(state.ui, ui),
    };
  };
}
