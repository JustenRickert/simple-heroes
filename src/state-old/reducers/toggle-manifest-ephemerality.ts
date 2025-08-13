import { Ephemeral, GameState } from "../../types-old.ts";
import { cond } from "../../util/cond.ts";
import { deviationFloat } from "../../util/deviation-float.ts";
import { invariant } from "../../util/invariant.ts";
import { setId } from "../../util/set-id.ts";
import { ManifestId } from "../../types-old.ts";
import { CONFIG_MANIFESTS } from "../config-checkpoint.ts";

export function toggleManifestEphemeralityInactive(manifestId: ManifestId) {
  return (state: GameState): GameState => {
    const manifest = state.manifests[manifestId];
    const config = CONFIG_MANIFESTS[manifestId];
    invariant(manifest && manifest.ephemeral && config.ephemeral);
    // const { duration, state: ephemeralState } =
    //   manifest.ephemeral.state === "active"
    //     ? {
    //         state: "inactive" as const,
    //         duration: deviationFloat(config.ephemeral.inactiveDuration, 0.25),
    //       }
    //     : {
    //         state: "active" as const,
    //         duration: config.ephemeral.activeDuration,
    //       };

    const startTime = Date.now();
    const ephemeral = cond<Pick<Ephemeral, "state" | "duration" | "startTime">>(
      [
        manifest.ephemeral.state === "active",
        {
          state: "inactive" as const,
          duration: deviationFloat(config.ephemeral.inactiveDuration, 0.25),
          startTime,
        },
      ],
      [
        manifest.ephemeral.state === "inactive",
        {
          state: "active" as const,
          duration: config.ephemeral.activeDuration,
          startTime,
        },
      ]
    );

    console.log({ startTime, ephemeral });

    invariant(ephemeral.state !== manifest.ephemeral.state);

    console.log("Old ephemeral", { ephemeral: manifest.ephemeral });
    console.log("Next ephemeral", { ephemeral });

    const since = Date.now() - ephemeral.startTime;
    console.log("next starting timer", ephemeral.duration - since);

    return {
      ...state,
      manifests: setId(
        manifest.id,
        {
          ephemeral,
        },
        state.manifests
      ),
    };
  };
}

export function toggleManifestEphemeralityActive(manifestId: ManifestId) {
  return (state: GameState): GameState => {
    const manifest = state.manifests[manifestId];
    const config = CONFIG_MANIFESTS[manifestId];
    invariant(manifest && manifest.ephemeral && config.ephemeral);

    const startTime = Date.now();
    const ephemeral = {
      state: "inactive" as const,
      duration: deviationFloat(config.ephemeral.inactiveDuration, 0.25),
      startTime,
    };

    console.log({ startTime, ephemeral });

    invariant(ephemeral.state !== manifest.ephemeral.state, {
      ephemeral,
      manifest,
    });

    console.log("Old ephemeral", { ephemeral: manifest.ephemeral });
    console.log("Next ephemeral", { ephemeral });

    const since = Date.now() - ephemeral.startTime;
    console.log("next starting timer", ephemeral.duration - since);

    return {
      ...state,
      manifests: setId(
        {
          ...manifest,
          ephemeral,
        },
        state.manifests
      ),
    };
  };
}
