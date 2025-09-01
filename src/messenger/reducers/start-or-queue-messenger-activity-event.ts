import {
  MessengerId,
  GameStateReducer,
  MessengerStateType,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigMessengerEvent } from "../config-events.ts";
import { makeMessengerStateEvent } from "../make-messenger-state-event.ts";
import { messengerActivityQueueCountMax } from "../messenger-event.ts";

export function startOrQueueMessengerActivityEvent(
  messengerId: MessengerId,
  config: ConfigMessengerEvent
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    if (messenger.state.type === MessengerStateType.Event) {
      messenger.state.queuedIds.push(config.id);
      invariant(
        messengerActivityQueueCountMax(messengerId, state) >=
          messenger.state.queuedIds.length,
        {
          max: messengerActivityQueueCountMax(messengerId, state),
          queuedIds: messenger.state.queuedIds.length,
        }
      );
    } else {
      messenger.state = makeMessengerStateEvent(messengerId, config.id, state);
    }
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
