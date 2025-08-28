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

import { addMessengerNotification } from "../../messenger/reducers/add-messenger-notification.ts";
import { makeMessengerActivityEventResult } from "../../messenger/messenger-activity-event.ts";
import { stepActivityWork } from "../../messenger/reducers/index.ts";
import {
  GameState,
  MessengerActivityType,
  MessengerNotificationType,
} from "../../types.ts";
import { pipe } from "../../util/pipe.ts";
import { getGameState, setGameState } from "../index.ts";
import { addMessengerExperience } from "../../messenger/reducers/add-messenger-experience.ts";
import { stepMessengerActivity } from "../../messenger/reducers/step-messenger-activity.ts";
import { addEventCount as addMessengerEventCount } from "../../messenger/reducers/add-event-count.ts";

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

                  setGameState(
                    pipe(
                      addMessengerExperience(messenger.id, result.experience),
                      addMessengerEventCount(messenger.id, result),
                      addMessengerNotification(messenger.id, {
                        type: MessengerNotificationType.EventResult,
                        configId: result.configId,
                        experience: result.experience,
                        won: result.won,
                      }),
                      stepMessengerActivity(messenger.id, result)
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
