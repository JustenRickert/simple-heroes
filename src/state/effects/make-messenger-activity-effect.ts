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

import { CONFIG_PLACES } from "../../places/config.ts";
import { ActivityType, GameState } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setGameState } from "../index.ts";
import { messengerActivityDurationJob } from "../messenger/activity-duration.ts";
import { completeMessengerActivityJob } from "../reducers/set-messenger-activity.ts";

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
