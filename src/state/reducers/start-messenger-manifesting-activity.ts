import { GameStateReducer, MessengerId, Manifest } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { updateId } from "../../util/update-id.ts";
import { makeMessengerManifestingActivity } from "../messenger.ts";

export function startMessengerManifestingActivity(
  id: MessengerId,
  manifest: Manifest
): GameStateReducer {
  return (state) => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger && !messenger.activity);
    return {
      ...state,
      messengers: updateId(
        id,
        (m) => ({ ...m, activity: makeMessengerManifestingActivity(manifest) }),
        state.messengers
      ),
    };
  };
}
