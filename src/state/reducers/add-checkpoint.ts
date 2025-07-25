import { GameStateReducer } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { updateId } from "../../util/update-id.ts";
import { CONFIG_CHECKPOINT_LIST } from "../config-checkpoint.ts";

export function addNextCheckpoint(): GameStateReducer {
  return (state) => {
    const config = CONFIG_CHECKPOINT_LIST.find(
      (config) => !state.checkpoints[config.id].unlocked
    );
    invariant(config, "Should not run out of configs");
    return {
      ...state,
      checkpoints: updateId(
        config.id,
        (checkpoint) => ({
          ...checkpoint,
          unlocked: true,
        }),
        state.checkpoints
      ),
    };
  };
}
