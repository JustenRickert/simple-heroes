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

import { ActivityType, GameState } from "../../types.ts";
import { setGameState } from "../index.ts";
import {
  messengerActivityDurationJob,
  messengerActivityDurationRace,
  messengerActivityDurationRest,
  messengerActivityDurationTravel,
} from "../messenger/activity-duration.ts";
import {
  completeMessengerActivityJob,
  completeMessengerActivityRace,
  completeMessengerActivityTravel,
  incrementMessengerActivityRest,
} from "../reducers/set-messenger-activity.ts";
import { deviatingTimer } from "../../util/deviating-timer.ts";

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
              const duration = messengerActivityDurationJob(messenger);
              return timer(duration - since).pipe(
                tap(() => {
                  setGameState(completeMessengerActivityJob(messenger.id));
                })
              );
            }
            case ActivityType.Rest: {
              const duration = messengerActivityDurationRest(messenger);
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
              const duration = messengerActivityDurationRace(messenger);
              return deviatingTimer(duration - since).pipe(
                tap(() => {
                  // TODO chance to win?
                  // chance(0.1);
                  setGameState(completeMessengerActivityRace(messenger.id));
                })
              );
            }
            case ActivityType.Travel: {
              const now = Date.now();
              const { startTime } = messenger.activity;
              const since = now - startTime;
              const duration = messengerActivityDurationTravel(messenger);
              return deviatingTimer(duration - since).pipe(
                tap(() => {
                  setGameState(completeMessengerActivityTravel(messenger.id));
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
