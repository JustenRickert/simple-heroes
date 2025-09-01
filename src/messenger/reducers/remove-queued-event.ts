import {
  GameStateReducer,
  MessengerStateType,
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
    invariant(messenger.state.type === MessengerStateType.Event);
    const { queuedIds } = messenger.state;
    return {
      ...state,
      messengers: setById(
        {
          ...messenger,
          state: {
            ...messenger.state,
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
