import {
  MessengerId,
  GameStateReducer,
  MessengerActivityType,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigMessengerEvent } from "../config-events.ts";
import { makeMessengerActivityEvent } from "../make-messenger-activity-event.ts";
import { messengerActivityQueueCountMax } from "../messenger-activity-event.ts";

export function startOrQueueMessengerActivityEvent(
  messengerId: MessengerId,
  config: ConfigMessengerEvent
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    if (messenger.activity.type === MessengerActivityType.Event) {
      messenger.activity.queuedIds.push(config.id);
      invariant(
        messengerActivityQueueCountMax(messengerId, state) >=
          messenger.activity.queuedIds.length,
        {
          max: messengerActivityQueueCountMax(messengerId, state),
          queuedIds: messenger.activity.queuedIds.length,
        }
      );
    } else {
      messenger.activity = makeMessengerActivityEvent(
        messengerId,
        config.id,
        state
      );
    }
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
