import {
  distinctUntilChanged,
  from,
  groupBy,
  mergeMap,
  Observable,
  switchMap,
  tap,
  timer,
} from "rxjs";

import {
  makeMessengerActivityEventResult,
  reduceMessengerActivityEventResult,
} from "../../messenger/messenger-activity-event.ts";
import { stepActivityWork } from "../../messenger/reducers/index.ts";
import { GameState, MessengerActivityType } from "../../types.ts";
import { getGameState, setGameState } from "../index.ts";
import {
  GameNotificationType,
  sendGameNotificationMessenger,
} from "../game-notification.ts";

export function makeMessengerActivityEffect(state$: Observable<GameState>) {
  return state$.pipe(
    mergeMap((state) => from(Object.values(state.messengers))),
    groupBy((messenger) => messenger.id),
    mergeMap((messenger$) =>
      messenger$.pipe(
        distinctUntilChanged(),
        switchMap((messenger) => {
          switch (messenger.activity.type) {
            case MessengerActivityType.Work: {
              const since = Date.now() - messenger.activity.startTime;
              return timer(messenger.activity.duration - since).pipe(
                tap(() => {
                  setGameState(stepActivityWork(messenger.id));
                })
              );
            }
            case MessengerActivityType.Event: {
              const since = Date.now() - messenger.activity.startTime;
              const timeout = messenger.activity.duration - since;
              return timer(timeout).pipe(
                tap(() => {
                  const result = makeMessengerActivityEventResult(
                    messenger.id,
                    getGameState()
                  );

                  sendGameNotificationMessenger({
                    type: GameNotificationType.MessengerActivityEventResult,
                    configId: result.configId,
                    messengerId: messenger.id,
                    experience: result.experience,
                    won: result.won,
                  });

                  setGameState(
                    reduceMessengerActivityEventResult(messenger.id, result)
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
