import {
  distinctUntilChanged,
  EMPTY,
  from,
  groupBy,
  interval,
  map,
  merge,
  mergeMap,
  Observable,
  switchMap,
  tap,
  timer,
  withLatestFrom,
} from "rxjs";

import { Checkpoint, type Manifest, type GameState } from "../types.ts";
import { deviationFloat } from "../util/deviation-float.ts";
import {
  advanceMessengerWorkingActivity,
  completeMessengerTravelingActivity,
  completeMessengerWorkingActivity,
} from "./actions.ts";
import { makeManifest } from "./checkpoint.ts";
import { setGameState } from "./index.ts";
import { isTravellingActivity, isWorkingActivity } from "./messenger.ts";
import { shortestPath } from "../graph.ts";

export function makeLocalStorageEffect(state$: Observable<GameState>) {
  return interval(5e3).pipe(
    withLatestFrom(state$),
    tap(([, state]) => {
      localStorage.setItem("state", JSON.stringify(state));
    })
  );
}

function deviatingInterval(timeout: number, deviation = 0.1) {
  return new Observable((sub) => {
    let handle: number;
    const go = () => {
      const start = Date.now();
      handle = setTimeout(
        () => {
          sub.next(Date.now() - start);
          go();
        },
        deviationFloat(timeout, deviation)
      );
    };
    go();
    return () => {
      clearTimeout(handle);
    };
  });
}

export function makeMessengerTaskEffect(state$: Observable<GameState>) {
  const TIMEOUT = 3e3;

  return state$.pipe(
    mergeMap((state) => from(state.messengers)),
    groupBy((messenger) => messenger.id),
    mergeMap((messenger$) =>
      messenger$.pipe(
        distinctUntilChanged(),
        switchMap((messenger) => {
          if (!messenger.activity) return EMPTY;

          if (isWorkingActivity(messenger.activity)) {
            const since = Date.now() - messenger.activity.lastCheckpointTime;

            if (
              messenger.activity.lastCheckpointIndex ===
              messenger.activity.checkpoints.length
            ) {
              return deviatingInterval(TIMEOUT - since).pipe(
                tap(() => {
                  setGameState(completeMessengerWorkingActivity(messenger.id));
                })
              );
            }

            return deviatingInterval(TIMEOUT - since).pipe(
              tap(() => {
                setGameState(advanceMessengerWorkingActivity(messenger.id));
              })
            );
          }

          if (isTravellingActivity(messenger.activity)) {
            const [, length] = shortestPath(
              messenger.activity.from,
              messenger.activity.to
            );
            const since = Date.now() - messenger.activity.startTime;
            return deviatingInterval(TIMEOUT * length - since).pipe(
              tap(() => {
                setGameState(completeMessengerTravelingActivity(messenger.id));
              })
            );
          }

          throw new Error("activity not handled");
        })
      )
    )
  );
}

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
