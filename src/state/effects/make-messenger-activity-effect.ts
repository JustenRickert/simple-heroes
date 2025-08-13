import {
  distinctUntilChanged,
  EMPTY,
  from,
  groupBy,
  mergeMap,
  Observable,
  switchMap,
  tap,
  timer,
} from "rxjs";

import { ActivityType, GameState } from "../../types-old.ts";
import { deviatingTimer } from "../../util/deviating-timer.ts";
import { setGameState } from "../index.ts";
import {
  activityDurationJob,
  activityDurationRace,
  activityDurationRest,
  activityDurationTravel,
} from "../messenger/activity-duration.ts";
import {
  completeMessengerActivityJob,
  completeMessengerActivityRace,
  completeMessengerActivityTravel,
  incrementMessengerActivityRest,
} from "../reducers/messenger-activity.ts";
import { pipe } from "../../util/pipe.ts";
import { incrementMoney } from "../reducers/increment-money.ts";

export function makeMessengerActivityEffect(state$: Observable<GameState>) {
  return state$.pipe(
    mergeMap((state) => from(Object.values(state.messengers))),
    groupBy((messenger) => messenger.id),
    mergeMap((messenger$) =>
      messenger$.pipe(
        distinctUntilChanged(),
        switchMap((messenger) => {
          switch (messenger.activity.type) {
            case ActivityType.Job: {
              const now = Date.now();
              const { startTime } = messenger.activity;
              const since = now - startTime;
              const duration = activityDurationJob(messenger);
              return timer(duration - since).pipe(
                tap(() => {
                  setGameState(completeMessengerActivityJob(messenger.id));
                })
              );
            }
            case ActivityType.Rest: {
              const duration = activityDurationRest(messenger);
              if (messenger.energy === messenger.energyMax) return EMPTY;
              return timer(duration).pipe(
                tap(() => {
                  setGameState(incrementMessengerActivityRest(messenger.id));
                })
              );
            }
            case ActivityType.Race: {
              const now = Date.now();
              const { startTime } = messenger.activity;
              const since = now - startTime;
              const duration = activityDurationRace(messenger);
              return deviatingTimer(duration - since, 0.25).pipe(
                tap(() => {
                  // TODO chance to win?
                  // chance(0.1);
                  setGameState(completeMessengerActivityRace(messenger.id));
                })
              );
            }
            case ActivityType.Travel: {
              const now = Date.now();
              const { startTime, travelMoney } = messenger.activity;
              const since = now - startTime;
              const duration = activityDurationTravel(messenger);
              return timer(duration - since).pipe(
                tap(() => {
                  setGameState(
                    pipe(
                      incrementMoney(travelMoney ?? 0),
                      completeMessengerActivityTravel(messenger.id)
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
