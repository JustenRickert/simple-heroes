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

import { Checkpoint, type Manifest, type GameState } from "../../types.ts";
import { setGameState } from "../index.ts";
import { makeManifest } from "../checkpoint.ts";
import { deviatingInterval } from "./utils.ts";

function removeCheckpointManifest(checkpoint: Checkpoint, manifest: Manifest) {
  return (state: GameState): GameState => {
    return {
      ...state,
      manifests: {
        ...state.manifests,
        [checkpoint]: state.manifests[checkpoint].filter((m) => m !== manifest),
      },
    };
  };
}

function addCheckpointManifest(checkpoint: Checkpoint) {
  return (state: GameState): GameState => {
    const manifest = makeManifest(checkpoint);
    return {
      ...state,
      manifests: {
        ...state.manifests,
        [checkpoint]: state.manifests[checkpoint].concat(manifest),
      },
    };
  };
}

export function makeCheckpointManifestEffect(state$: Observable<GameState>) {
  const manifests$ = state$.pipe(
    map((state) => state.manifests),
    distinctUntilChanged()
  );

  const removeOldCheckpointManifest$ = from(Object.values(Checkpoint)).pipe(
    mergeMap((checkpoint) =>
      manifests$.pipe(
        mergeMap((manifests) =>
          from(manifests[checkpoint]).pipe(groupBy((manifest) => manifest.id))
        ),
        mergeMap((checkpointManifest$) =>
          checkpointManifest$.pipe(
            switchMap((manifest) => {
              const since = Date.now() - manifest.startTime;
              return timer(manifest.duration - since).pipe(
                tap(() =>
                  setGameState(removeCheckpointManifest(checkpoint, manifest))
                )
              );
            })
          )
        )
      )
    )
  );

  const ADD_CHECKPOINT_TIMEOUT = 5e3;

  const addCheckpointManifest$ = from(Object.values(Checkpoint)).pipe(
    mergeMap((checkpoint) =>
      manifests$.pipe(
        map((manifests) => manifests[checkpoint].length < 1),
        distinctUntilChanged(),
        switchMap((going) => {
          if (!going) return EMPTY;
          return deviatingInterval(ADD_CHECKPOINT_TIMEOUT).pipe(
            tap(() => setGameState(addCheckpointManifest(checkpoint)))
          );
        })
      )
    )
  );

  return merge(removeOldCheckpointManifest$, addCheckpointManifest$);
}
