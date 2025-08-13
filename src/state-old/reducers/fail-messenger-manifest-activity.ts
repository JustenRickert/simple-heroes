import { GameStateReducer } from "../../types-old.ts";
import { mergeRight } from "../../util/merge-right.ts";
import { updateId } from "../../util/update-id.ts";
import { CompleteMessengerManifestActivityAction } from "../actions/complete-messenger-manifest-action.ts";

export function failMessengerManifestActivity(
  action: CompleteMessengerManifestActivityAction
): GameStateReducer {
  return (state) => {
    return {
      ...state,
      points: state.points + action.points,

      messengers: updateId(
        action.messengerId,
        (messenger) => ({
          ...messenger,
          experience: messenger.experience + action.experience,
          activity: null,
        }),
        state.messengers
      ),

      manifests: updateId(
        action.manifestId,
        (manifest) =>
          mergeRight(manifest, {
            stats: {
              timesFailed: manifest.stats.timesFailed + 1,
            },
          }),
        state.manifests
      ),
    };
  };
}
