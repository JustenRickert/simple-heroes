import {
  GameStateReducer,
  MessengerId,
  MessengerStateType,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { MessengerEventResultFinish } from "../messenger-event.ts";

/**
 * @deprecated
 */
export function stepMessengerStateEvent(
  messengerId: MessengerId,
  result: MessengerEventResultFinish
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    invariant(messenger.state.type === MessengerStateType.Event);
    // if (messenger.state.queuedIds.length) {
    //   const [configId, ...queuedIds] = messenger.state.queuedIds;
    //   messenger.state = makeMessengerStateEvent(messengerId, configId, state, {
    //     queuedIds,
    //     startTime: Date.now() - result.remainingInterval,
    //   });
    // } else {
    //   messenger.state = makeMessengerStateWork(messengerId, state, {
    //     startTime: Date.now() - result.remainingInterval,
    //   });
    // }
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
