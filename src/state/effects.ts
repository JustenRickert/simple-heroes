import {
  EMPTY,
  from,
  groupBy,
  mergeMap,
  switchMap,
  tap,
  timer,
  type Observable,
} from "rxjs";

import type { GameState, MessengerId, Task } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { setId } from "../util/set-id.ts";
import { setGameState } from "./index.ts";

function advanceMessengerTask(messengerId: MessengerId) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === messengerId);
    invariant(messenger && messenger.task);
    const task: Task = {
      ...messenger.task,
      lastCheckpointIndex: messenger.task.lastCheckpointIndex + 1,
      lastCheckpointTime: Date.now(),
    };
    return {
      ...state,
      messengers: setId(
        {
          ...messenger,
          task,
        },
        state.messengers
      ),
    };
  };
}

function completeMessengerTask(messengerId: MessengerId) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === messengerId);
    invariant(messenger && messenger.task);
    return {
      ...state,
      points: state.points + 1,
      messengers: setId(
        {
          ...messenger,
          task: null,
        },
        state.messengers
      ),
    };
  };
}

export function makeMessengerTaskEffect(state$: Observable<GameState>) {
  const TIMEOUT = 3e3;

  return state$.pipe(
    mergeMap((state) => from(state.messengers)),
    groupBy((messenger) => messenger.id),
    mergeMap((messenger$) =>
      messenger$.pipe(
        switchMap((messenger) => {
          if (!messenger.task) return EMPTY;

          const since = Date.now() - messenger.task.lastCheckpointTime;

          if (
            messenger.task.lastCheckpointIndex ===
            messenger.task.checkpoints.length
          ) {
            return timer(TIMEOUT - since).pipe(
              tap(() => {
                setGameState(completeMessengerTask(messenger.id));
              })
            );
          }

          return timer(TIMEOUT - since).pipe(
            tap(() => {
              setGameState(advanceMessengerTask(messenger.id));
            })
          );
        })
      )
    )
  );
}
