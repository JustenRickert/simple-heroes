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

import { GameActionType, type GameState } from "../../types.ts";
import { cond } from "../../util/cond.ts";
import { deviatingTimer } from "../../util/deviating-timer.ts";
import { pipe } from "../../util/pipe.ts";
import { makeCompleteMessangerManifestAction } from "../actions/complete-messenger-manifest-action.ts";
import { setGameState } from "../index.ts";
import { isManifesting } from "../messenger.ts";
import { addNotification } from "../reducers/notification.ts";
import { failMessengerManifestActivity } from "../reducers/fail-messenger-manifest-activity.ts";
import { succeedMessengerManifestActivity } from "../reducers/succeed-messenger-manifest-activity.ts";
import { uniqueId } from "../../util/unique-id.ts";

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
                const action = makeCompleteMessangerManifestAction(
                  messenger.id
                );

                switch (action.type) {
                  case GameActionType.FAIL_MESSENGER_MANIFEST_ACTIVITY:
                    return setGameState(
                      pipe(
                        addNotification({
                          id: uniqueId(),
                          message: `${action.messengerId} failed. They still got ${action.experience} exp, ${action.culture} culture`,
                        }),
                        failMessengerManifestActivity(action)
                      )
                    );
                  case GameActionType.SUCCEED_MESSENGER_MANIFEST_ACTIVITY:
                    return setGameState(
                      pipe(
                        addNotification({
                          id: uniqueId(),
                          message: `${action.messengerId} succeeded. They got ${action.experience} exp, ${action.culture} culture, and ${action.points} points`,
                        }),
                        succeedMessengerManifestActivity(action)
                      )
                    );
                }
              })
            );
          }

          throw new Error("activity not handled");
        })
      )
    )
  );
}
