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

import type { GameState } from "../../types.ts";
import { deviatingTimer } from "../../util/deviating-timer.ts";
import { setGameState } from "../index.ts";
import { isManifesting } from "../messenger.ts";
import { completeMessengerManifestingActivity } from "../reducers/messenger-activity.ts";

export function makeMessengerActivityEffect(state$: Observable<GameState>) {
  return state$.pipe(
    mergeMap((state) => from(state.messengers)),
    groupBy((messenger) => messenger.id),
    mergeMap((messenger$) =>
      messenger$.pipe(
        distinctUntilChanged(),
        switchMap((messenger) => {
          if (!messenger.activity) return EMPTY;

          if (isManifesting(messenger.activity)) {
            const { startTime, duration } = messenger.activity.timer;
            const since = Date.now() - startTime;
            return deviatingTimer(duration - since).pipe(
              tap(() => {
                setGameState(
                  completeMessengerManifestingActivity(messenger.id)
                );
              })
            );
          }

          throw new Error("activity not handled");
        })
      )
    )
  );
}
