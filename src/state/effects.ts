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
import { advanceMessengerTask, completeMessengerTask } from "./actions.ts";
import { makeManifest } from "./checkpoint.ts";
import { setGameState } from "./index.ts";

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
          if (!messenger.task) return EMPTY;

          const since = Date.now() - messenger.task.lastCheckpointTime;

          if (
            messenger.task.lastCheckpointIndex ===
            messenger.task.checkpoints.length
          ) {
            return deviatingInterval(TIMEOUT - since).pipe(
              tap(() => {
                setGameState(completeMessengerTask(messenger.id));
              })
            );
          }

          return deviatingInterval(TIMEOUT - since).pipe(
            tap(() => {
              setGameState(advanceMessengerTask(messenger.id));
            })
          );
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

  const ADD_CHECKPOINT_TIMEOUT = 25e3;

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
