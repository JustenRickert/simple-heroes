import {
  distinctUntilChanged,
  EMPTY,
  from,
  groupBy,
  mergeMap,
  type Observable,
  switchMap,
  tap,
} from "rxjs";

import { shortestPath } from "../../graph.ts";
import type { GameState } from "../../types.ts";
import { setGameState } from "../index.ts";
import { isActivityTraveling, isActivityWorking } from "../messenger.ts";
import {
  advanceMessengerWorkingActivity,
  completeMessengerTravelingActivity,
  completeMessengerWorkingActivity,
} from "../reducers/messenger-activity.ts";
import { deviatingInterval } from "../../util/deviating-interval.ts";

export function makeMessengerActivityEffect(state$: Observable<GameState>) {
  const TIMEOUT = 3e3;

  return state$.pipe(
    mergeMap((state) => from(state.messengers)),
    groupBy((messenger) => messenger.id),
    mergeMap((messenger$) =>
      messenger$.pipe(
        distinctUntilChanged(),
        switchMap((messenger) => {
          if (!messenger.activity) return EMPTY;

          if (isActivityWorking(messenger.activity)) {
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

          if (isActivityTraveling(messenger.activity)) {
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
