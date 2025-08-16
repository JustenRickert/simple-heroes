import {
  distinctUntilChanged,
  from,
  groupBy,
  mergeMap,
  Observable,
  switchMap,
  tap,
  timeInterval,
  timer,
} from "rxjs";

import { GameState, MessengerActivityType } from "../../types.ts";
import { setGameState } from "../index.ts";
import { stepGenerationActivity } from "../reducers/messengers.ts";
import { invariant } from "../../util/invariant.ts";

export function makeMessengerActivityEffect(state$: Observable<GameState>) {
  return state$.pipe(
    mergeMap((state) => from(Object.values(state.messengers))),
    groupBy((messenger) => messenger.id),
    mergeMap((messenger$) =>
      messenger$.pipe(
        distinctUntilChanged(),
        switchMap((messenger) => {
          switch (messenger.activity.type) {
            case MessengerActivityType.Generation: {
              const since = Date.now() - messenger.activity.startTime;
              return timer(messenger.activity.duration - since).pipe(
                timeInterval(),
                tap(({ interval }) => {
                  const steps = Math.max(
                    1,
                    Math.floor(interval / messenger.activity.durationAvg)
                  );
                  if (steps !== 1)
                    console.warn("non zero value seen", {
                      steps,
                      interval,
                      messenger,
                    });
                  invariant(steps > 0, { steps, messenger });
                  setGameState(stepGenerationActivity(messenger.id, steps));
                })
              );
            }
            case MessengerActivityType.Race:
          }
          throw new Error("not impl");
        })
      )
    )
  );
}
