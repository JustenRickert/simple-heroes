import type { CheckpointId, GameState } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { levelUpPointCost } from "../checkpoint.ts";

export function levelUpCheckpoint(id: CheckpointId) {
  return (state: GameState): GameState => {
    const checkpoint = state.checkpoints[id];
    const cost = levelUpPointCost(checkpoint);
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
