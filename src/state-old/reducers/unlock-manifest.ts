import { GameState } from "../../types-old.ts";
import { invariant } from "../../util/invariant.ts";
import { setId } from "../../util/set-id.ts";
import { ManifestId } from "../../types-old.ts";

export function unlockManifest(manifestId: ManifestId) {
  return (state: GameState): GameState => {
    const manifest = state.manifests[manifestId];
    invariant(manifest && manifest.unlocked!, "Already unlocked", { manifest });

    return {
      ...state,
      manifests: setId(
        manifest.id,
        {
          unlocked: true,
          stats: { unlockedTime: Date.now() },
        },
        state.manifests
      ),
    };
  };
}
