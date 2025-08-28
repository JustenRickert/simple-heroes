import {
  GameStateReducer,
  MessengerActivityType,
  MessengerId,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";

export function removeQueuedEvent(
  messengerId: MessengerId,
  index: number
): GameStateReducer {
  return (state) => {
    const messenger = state.messengers[messengerId];
    invariant(messenger.activity.type === MessengerActivityType.Event);
    const { queuedIds } = messenger.activity;
    return {
      ...state,
      messengers: setById(
        {
          ...messenger,
          activity: {
            ...messenger.activity,
            queuedIds: [
              ...queuedIds.slice(0, index),
              ...queuedIds.slice(index + 1),
            ],
          },
        },
        state.messengers
      ),
    };
  };
}
