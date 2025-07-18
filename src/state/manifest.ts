import type { CheckpointId, Manifest } from "../types.ts";
import { CONFIG_CHECKPOINTS, type ManifestId } from "./config-checkpoint.ts";

export function makeManifest({
  checkpointId,
  manifestId,
  unlocked,
}: {
  checkpointId: CheckpointId;
  manifestId: ManifestId;
  unlocked: boolean;
}): Manifest {
  const config = CONFIG_CHECKPOINTS[checkpointId].manifests[manifestId];
  return {
    id: config.id,
    checkpointId,
    stats: {
      unlockedTime: unlocked ? Date.now() : undefined,
    },
    unlocked,
    ephemeral: config.ephemeral && {
      state: "inactive",
      startTime: Date.now(),
      duration: config.ephemeral.activeDuration,
    },
  };
}
