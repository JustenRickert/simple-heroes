import {
  GameStateReducer,
  MessengerActivityType,
  MessengerId,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { makeMessengerActivityEvent } from "../make-messenger-activity-event.ts";
import { makeMessengerActivityWork } from "../make-messenger-activity-work.ts";
import { MessengerActivityEventResult } from "../messenger-activity-event.ts";

export function stepMessengerActivity(
  messengerId: MessengerId,
  result: MessengerActivityEventResult
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    invariant(messenger.activity.type === MessengerActivityType.Event);
    if (messenger.activity.queuedIds.length) {
      const [configId, ...queuedIds] = messenger.activity.queuedIds;
      messenger.activity = makeMessengerActivityEvent(
        messengerId,
        configId,
        state,
        { queuedIds, startTime: Date.now() - result.remainingInterval }
      );
    } else {
      messenger.activity = makeMessengerActivityWork(messengerId, state, {
        startTime: Date.now() - result.remainingInterval,
      });
    }
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
