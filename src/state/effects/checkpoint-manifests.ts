import {
  distinctUntilChanged,
  EMPTY,
  from,
  groupBy,
  map,
  merge,
  mergeMap,
  type Observable,
  switchMap,
  tap,
  timer,
} from "rxjs";

import { GameState } from "../../types.ts";
import { deviationFloat } from "../../util/deviation-float.ts";
import { invariant } from "../../util/invariant.ts";
import { setId } from "../../util/set-id.ts";
import { shallowEquals } from "../../util/shallow-equals.ts";
import { CONFIG_MANIFESTS, ManifestId } from "../config-checkpoint.ts";
import { setGameState } from "../index.ts";

function toggleManifestEphemerality(manifestId: ManifestId) {
  return (state: GameState): GameState => {
    const manifest = state.manifests[manifestId];
    const config = CONFIG_MANIFESTS[manifestId];
    invariant(manifest && manifest.ephemeral && config.ephemeral);
    const { duration, state: ephemeralState } =
      manifest.ephemeral.state === "active"
        ? {
            state: "inactive" as const,
            duration: deviationFloat(config.ephemeral.inactiveDuration, 0.25),
          }
        : {
            state: "active" as const,
            duration: config.ephemeral.activeDuration,
          };
    return {
      ...state,
      manifests: setId(
        {
          ...manifest,
          ephemeral: {
            state: ephemeralState,
            duration,
            startTime: Date.now(),
          },
        },
        state.manifests
      ),
    };
  };
}

function unlockManifest(manifestId: ManifestId) {
  return (state: GameState): GameState => {
    const manifest = state.manifests[manifestId];
    invariant(manifest);

    return {
      ...state,
      manifests: setId(
        {
          ...manifest,
          unlocked: true,
          stats: { unlockedTime: Date.now() },
        },
        state.manifests
      ),
    };
  };
}

export function makeCheckpointManifestsEffect(state$: Observable<GameState>) {
  const manifest$$ = state$.pipe(
    map((state) => ({
      checkpoints: state.checkpoints,
      manifests: state.manifests,
    })),
    distinctUntilChanged(shallowEquals),
    mergeMap(({ checkpoints, manifests }) =>
      from(
        Object.values(manifests).map((manifest) => ({
          checkpoint: checkpoints[CONFIG_MANIFESTS[manifest.id].checkpointId],
          manifest,
        }))
      )
    ),
    groupBy(({ manifest }) => manifest.id),
    map((manifest$) => manifest$.pipe(distinctUntilChanged()))
  );

  const toggleManifestEphemerality$ = manifest$$.pipe(
    mergeMap((manifest$) =>
      manifest$.pipe(
        switchMap(({ checkpoint, manifest }) => {
          if (!manifest.ephemeral) return EMPTY;
          const since = Date.now() - manifest.ephemeral.startTime;
          return timer(manifest.ephemeral.duration - since).pipe(
            tap(() => {
              console.log("toggling", checkpoint.id, manifest.id);
              setGameState(toggleManifestEphemerality(manifest.id));
            })
          );
        })
      )
    )
  );

  const unlockManifest$ = manifest$$.pipe(
    mergeMap((manifest$) =>
      manifest$.pipe(
        tap(({ checkpoint, manifest }) => {
          if (manifest.unlocked) return;
          const config = CONFIG_MANIFESTS[manifest.id];
          if (checkpoint.level >= config.level)
            console.log("unlocking", checkpoint.id, manifest.id);
          setGameState(unlockManifest(manifest.id));
        })
      )
    )
  );

  return merge(toggleManifestEphemerality$, unlockManifest$);
}
