import type { CheckpointId, GameState } from "../../types-old.ts";
import { invariant } from "../../util/invariant.ts";
import { levelCheckpointCost } from "../checkpoint.ts";

export function levelUpCheckpoint(id: CheckpointId) {
  return (state: GameState): GameState => {
    const checkpoint = state.checkpoints[id];
    const cost = levelCheckpointCost(checkpoint);
    invariant(state.points >= cost);

    return {
      ...state,
      points: state.points - cost,
      checkpoints: {
        ...state.checkpoints,
        [id]: {
          ...checkpoint,
          level: checkpoint.level + 1,
        },
      },
    };
  };
}
