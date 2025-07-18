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

import { CheckpointId, GameState } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setId } from "../../util/set-id.ts";
import { shallowEquals } from "../../util/shallow-equals.ts";
import { CONFIG_CHECKPOINTS, ManifestId } from "../config-checkpoint.ts";
import { setGameState } from "../index.ts";

function toggleManifestEphemerality(
  checkpointId: CheckpointId,
  manifestId: ManifestId
) {
  return (state: GameState): GameState => {
    const checkpoint = state.checkpoints[checkpointId];
    const manifest = checkpoint.manifests.find((m) => m.id === manifestId);
    const config = CONFIG_CHECKPOINTS[checkpointId].manifests[manifestId];
    invariant(manifest && manifest.ephemeral && config.ephemeral);
    const { duration, state: ephemeralState } =
      manifest.ephemeral.state === "active"
        ? {
            state: "inactive" as const,
            duration: config.ephemeral.inactiveDuration,
          }
        : {
            state: "active" as const,
            duration: config.ephemeral.activeDuration,
          };
    return {
      ...state,
      checkpoints: {
        ...state.checkpoints,
        [checkpointId]: {
          ...checkpoint,
          manifests: setId(
            {
              ...manifest,
              ephemeral: {
                state: ephemeralState,
                duration,
                startTime: Date.now(),
              },
            },
            state.checkpoints[checkpointId].manifests
          ),
        },
      },
    };
  };
}

export function makeCheckpointManifestsEffect(state$: Observable<GameState>) {
  const checkpoints$ = state$.pipe(
    map((state) => state.checkpoints),
    distinctUntilChanged()
  );

  const manifest$$ = checkpoints$.pipe(
    mergeMap((checkpoints) =>
      from(
        Object.values(checkpoints).flatMap((checkpoint) =>
          checkpoint.manifests.map((manifest) => ({
            checkpoint,
            manifest,
          }))
        )
      )
    ),
    groupBy(({ checkpoint, manifest }) => checkpoint.id + manifest.id),
    map((manifest$) => manifest$.pipe(distinctUntilChanged(shallowEquals)))
  );

  const toggleManifestEphemerality$ = manifest$$.pipe(
    mergeMap((manifest$) =>
      manifest$.pipe(
        switchMap(({ manifest }) => {
          if (!manifest.ephemeral) return EMPTY;
          const since = Date.now() - manifest.ephemeral.startTime;
          return timer(manifest.ephemeral.duration - since).pipe(
            tap(() => {
              console.log("toggling", manifest.checkpointId, manifest.id);
              setGameState(
                toggleManifestEphemerality(manifest.checkpointId, manifest.id)
              );
            })
          );
        })
      )
    )
  );

  const unlockManifest$ = manifest$$.pipe(
    mergeMap((manifest$) => manifest$.pipe(switchMap(({ manifest }) => {})))
  );

  return merge(toggleManifestEphemerality$);
}
