import { GameStateReducer } from "../../types-old.ts";
import { invariant } from "../../util/invariant.ts";
import { mergeRight } from "../../util/merge-right.ts";
import { setId } from "../../util/set-id.ts";
import { updateId } from "../../util/update-id.ts";
import { CompleteMessengerManifestActivityAction } from "../actions/complete-messenger-manifest-action.ts";

export function succeedMessengerManifestActivity(
  action: CompleteMessengerManifestActivityAction
): GameStateReducer {
  return (state) => {
    const messenger = state.messengers.find((m) => m.id === action.messengerId);
    invariant(messenger && messenger.activity?.__type === "Manifesting");
    const { checkpointId } = messenger.activity;

    return {
      ...state,
      points: state.points + action.points,

      manifests: updateId(
        action.manifestId,
        (manifest) =>
          mergeRight(manifest, {
            stats: {
              timesSucceeded: manifest.stats.timesSucceeded + 1,
            },
          }),
        state.manifests
      ),

      stats: {
        ...state.stats,
        totalManifestsCompleted: state.stats.totalManifestsCompleted + 1,
        totalPointsCollected: state.stats.totalPointsCollected + action.points,
      },

      checkpoints: updateId(
        checkpointId,
        (checkpoint) => ({
          ...checkpoint,
          culture: checkpoint.culture + action.culture,
        }),
        state.checkpoints
      ),

      messengers: setId(
        messenger.id,
        {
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
