import { GameStateReducer } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setId } from "../../util/set-id.ts";
import { updateId } from "../../util/update-id.ts";
import { CompleteMessengerManifestActivityAction } from "../actions/complete-messenger-manifest-action.ts";

export function succeedMessengerManifestActivity(
  action: CompleteMessengerManifestActivityAction
): GameStateReducer {
  return (state) => {
    const messenger = state.messengers.find((m) => m.id === action.messengerId);
    invariant(messenger && messenger.activity?.__type === "Manifesting");
    const { checkpointId } = messenger.activity.reference;

    return {
      ...state,
      stats: {
        ...state.stats,
        totalManifestsCompleted: state.stats.totalManifestsCompleted + 1,
        totalPointsCollected: state.stats.totalPointsCollected + action.points,
      },
      points: state.points + action.points,
      checkpoints: updateId(
        checkpointId,
        (checkpoint) => ({
          ...checkpoint,
          [checkpointId]: {
            ...checkpoint,
            culture: checkpoint.culture + 1,
          },
        }),
        state.checkpoints
      ),
      messengers: setId(
        {
          ...messenger,
          experience: messenger.experience + action.experience,
          stats: {
            totalManifestsCompleted:
              messenger.stats.totalManifestsCompleted + 1,
            totalPointsCollected:
              messenger.stats.totalPointsCollected + action.points,
          },
          activity: null,
        },
        state.messengers
      ),
    };
  };
}
