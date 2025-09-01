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

import {
  makeMessengerActivityEventResult as makeMessengerEventResult,
  MessengerEventResultType,
} from "../../messenger/messenger-event.ts";
import { addMessengerEventCount } from "../../messenger/reducers/add-event-count.ts";
import { addMessengerExperience } from "../../messenger/reducers/add-messenger-experience.ts";
import { addMessengerNotification } from "../../messenger/reducers/add-messenger-notification.ts";
import { completeWork } from "../../messenger/reducers/index.ts";
import {
  setMessengerStateDead,
  setMessengerStateNothing,
} from "../../messenger/reducers/set-messenger-state.ts";
import {
  GameState,
  Messenger,
  MessengerNotificationType,
  MessengerStateType,
} from "../../types.ts";
import { pipe } from "../../util/pipe.ts";
import { getGameState, setGameState } from "../index.ts";

function timeFn<Arg, R>(name: string, fn: (arg: Arg) => R) {
  return (arg: Arg) => {
    const b = performance.now();
    const result = fn(arg);
    console.log("fn %s took %s", name, (performance.now() - b) / 1e3 + "ms");
    return result as R;
  };
}

function switchMessengerEffect(messenger: Messenger) {
  switch (messenger.state.type) {
    case MessengerStateType.Nothing:
    case MessengerStateType.Dead:
      return EMPTY;

    case MessengerStateType.Work: {
      const since = Date.now() - messenger.state.startTime;
      return timer(messenger.state.duration - since).pipe(
        tap(() => {
          setGameState(completeWork(messenger.id));
        })
      );
    }

    case MessengerStateType.Event: {
      const since = Date.now() - messenger.state.startTime;
      return timer(messenger.state.duration - since).pipe(
        tap(() => {
          const result = makeMessengerEventResult(messenger.id, getGameState());

          setGameState(
            result.type === MessengerEventResultType.Finish
              ? pipe(
                  addMessengerExperience(messenger.id, result.experience),
                  addMessengerEventCount(messenger.id, result),
                  addMessengerNotification(messenger.id, {
                    type: MessengerNotificationType.EventResult,
                    configId: result.configId,
                    experience: result.experience,
                    won: result.won,
                  }),
                  setMessengerStateNothing(messenger.id)
                )
              : pipe(setMessengerStateDead(messenger.id))
          );
        })
      );
    }
  }
  throw new Error("not impl");
}

export function makeMessengerEffect(state$: Observable<GameState>) {
  return state$.pipe(
    mergeMap((state) => from(Object.values(state.messengers))),
    groupBy((messenger) => messenger.id),
    mergeMap((messenger$) =>
      messenger$.pipe(distinctUntilChanged(), switchMap(switchMessengerEffect))
    )
  );
}
