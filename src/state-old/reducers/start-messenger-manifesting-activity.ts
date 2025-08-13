import { GameStateReducer, MessengerId } from "../../types-old.ts";
import { invariant } from "../../util/invariant.ts";
import { updateId } from "../../util/update-id.ts";
import { ManifestId } from "../config-checkpoint.ts";
import { makeMessengerManifestingActivity } from "../messenger.ts";

export function startMessengerManifestingActivity(
  id: MessengerId,
  manifestId: ManifestId
): GameStateReducer {
  return (state) => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger && !messenger.activity);
    const manifest = state.manifests[manifestId];
    invariant(!manifest.ephemeral || manifest.ephemeral.state === "active", {
      manifest,
    });
    return {
      ...state,
      messengers: updateId(
        id,
        (m) => ({
          ...m,
          activity: makeMessengerManifestingActivity(messenger, manifest),
        }),
        state.messengers
      ),
    };
  };
}
