import { Manifest } from "../types-old.ts";
import { CONFIG_MANIFESTS, type ManifestId } from "./config-checkpoint.ts";

export function makeManifest({
  manifestId,
  unlocked,
}: {
  manifestId: ManifestId;
  unlocked: boolean;
}): Manifest {
  const config = CONFIG_MANIFESTS[manifestId];
  return {
    id: config.id,
    stats: {
      unlockedTime: unlocked ? Date.now() : undefined,
      timesSucceeded: 0,
      timesFailed: 0,
    },
    unlocked,
    ephemeral: config.ephemeral && {
      state: "inactive",
      startTime: Date.now(),
      duration: config.ephemeral.activeDuration,
    },
  };
}
