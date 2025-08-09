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
import { completeMessengerActivityJob } from "../reducers/set-messenger-activity.ts";

export function makeMessengerActivityEffect(state$: Observable<GameState>) {
  const DURATION = 3e3;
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
              console.log("starting timer", DURATION - since);
              return timer(DURATION - since).pipe(
                tap(() => {
                  setGameState(completeMessengerActivityJob(messenger.id));
                })
              );
            }
            case ActivityType.Rest:
              return EMPTY;
            case ActivityType.Race:
            case ActivityType.Travel:
            default:
              throw new Error(
                `activity effect (${messenger.activity.type}) not implemented`
              );
          }
        })
      )
    )
  );
}
