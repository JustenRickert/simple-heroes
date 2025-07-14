import {
  distinctUntilChanged,
  EMPTY,
  from,
  groupBy,
  interval,
  map,
  merge,
  mergeMap,
  type Observable,
  switchMap,
  tap,
} from "rxjs";

import { CheckpointId, type GameState, type Manifest } from "../../types.ts";
import { deviatingInterval } from "../../util/deviating-interval.ts";
import { setId } from "../../util/set-id.ts";
import { shallowEquals } from "../../util/shallow-equals.ts";
import { makeManifest } from "../checkpoint.ts";
import { setGameState } from "../index.ts";

function addCheckpointManifest(id: CheckpointId, manifest: Manifest) {
  return (state: GameState): GameState => {
    const manifests = state.checkpoints[id].manifests
      .concat(manifest)
      .sort((l, r) => r.level - l.level);
    return {
      ...state,
      checkpoints: {
        ...state.checkpoints,
        [id]: {
          ...state.checkpoints[id],
          manifests,
        },
      },
    };
  };
}

function updateCheckpointManifest(id: CheckpointId, manifestId: number) {
  return (state: GameState): GameState => {
    const checkpoint = state.checkpoints[id];
    const manifest = makeManifest(id);
    const manifests = setId(manifest, checkpoint.manifests).sort(
      (l, r) => r.level - l.level
    );
    const index = manifests.findIndex((m) => m.id === manifestId);
    delete manifests[index];
    return {
      ...state,
      checkpoints: {
        ...state.checkpoints,
        [id]: {
          ...checkpoint,
          manifests,
        },
      },
    };
  };
}

export function makeCheckpointManifestEffect(state$: Observable<GameState>) {
  const manifest$$ = state$.pipe(
    mergeMap((state) =>
      from(
        Object.values(state.checkpoints).flatMap((checkpoint) =>
          checkpoint.manifests.map((manifest) => ({
            checkpoint,
            manifest,
          }))
        )
      )
    ),
    distinctUntilChanged(shallowEquals),
    // TODO memory leak(?)
    groupBy(({ manifest }) => manifest.id)
  );

  const update$ = manifest$$.pipe(
    mergeMap((manifest$) =>
      manifest$.pipe(
        distinctUntilChanged(),
        switchMap(({ manifest, checkpoint }) => {
          const since = Date.now() - manifest.startTime;
          return deviatingInterval(manifest.duration - since, 0.25).pipe(
            tap(() =>
              setGameState(updateCheckpointManifest(checkpoint.id, manifest.id))
            )
          );
        })
      )
    )
  );

  const add$ = state$.pipe(
    map((state) => state.checkpoints),
    distinctUntilChanged(),
    mergeMap((checkpoints) => from(Object.values(checkpoints))),
    groupBy((c) => c.id),
    mergeMap((checkpoint$) =>
      checkpoint$.pipe(
        distinctUntilChanged(),
        tap((checkpoint) => {
          if (!checkpoint.manifests.some((m) => m.level === checkpoint.level)) {
            const manifest = makeManifest({
              checkpointId: checkpoint.id,
              level: checkpoint.level,
            });
            setGameState(addCheckpointManifest(checkpoint.id, manifest));
          }
        })
      )
    )
  );

  return merge(update$, add$);
}
