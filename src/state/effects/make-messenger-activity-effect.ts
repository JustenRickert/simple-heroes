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
import {
  completeMessengerActivityPlace,
  stepGenerationActivity,
} from "../../messenger/reducers/index.ts";
import { invariant } from "../../util/invariant.ts";
import {
  MESSENGER_ACTIVITY_DURATION_MAX,
  MESSENGER_ACTIVITY_DURATION_MIN,
} from "../../messenger/make.ts";
import { pipe } from "../../util/pipe.ts";

export function makeMessengerActivityEffect(state$: Observable<GameState>) {
  return state$.pipe(
    mergeMap((state) => from(Object.values(state.messengers))),
    groupBy((messenger) => messenger.id),
    mergeMap((messenger$) =>
      messenger$.pipe(
        distinctUntilChanged(),
        switchMap((messenger) => {
          const generationDurationAvg =
            (MESSENGER_ACTIVITY_DURATION_MAX +
              MESSENGER_ACTIVITY_DURATION_MIN) /
            2;
          switch (messenger.activity.type) {
            case MessengerActivityType.Generation: {
              const since = Date.now() - messenger.activity.startTime;
              return timer(messenger.activity.duration - since).pipe(
                timeInterval(),
                tap(({ interval }) => {
                  const steps = Math.max(
                    1,
                    Math.floor(interval / generationDurationAvg)
                  );
                  if (steps !== 1)
                    console.warn("%s Non-zero value seen", new Date(), {
                      steps,
                      interval,
                      messenger,
                    });
                  invariant(steps > 0, { steps, messenger });
                  setGameState(stepGenerationActivity(messenger.id, steps));
                })
              );
            }
            case MessengerActivityType.Place: {
              const since = Date.now() - messenger.activity.startTime;
              const timeout = messenger.activity.duration - since;
              return timer(timeout).pipe(
                timeInterval(),
                tap(({ interval }) => {
                  const steps = Math.floor(
                    (interval - timeout) / generationDurationAvg
                  );
                  if (steps > 0)
                    console.warn(
                      "fitting in some extra generations after a MessengerActivityPlace event",
                      { steps, messenger, interval, timeout }
                    );
                  setGameState(
                    pipe(
                      completeMessengerActivityPlace(messenger.id),
                      stepGenerationActivity(messenger.id, steps)
                    )
                  );
                })
              );
            }
          }
          throw new Error("not impl");
        })
      )
    )
  );
}
