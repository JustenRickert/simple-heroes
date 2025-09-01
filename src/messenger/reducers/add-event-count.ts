import { GameStateReducer, MessengerId } from "../../types.ts";
import { setById } from "../../util/set-by-id.ts";
import { MessengerEventResultFinish } from "../messenger-event.ts";

export function addMessengerEventCount(
  messengerId: MessengerId,
  result: MessengerEventResultFinish
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    const event = messenger.events[result.configId];
    messenger.events = setById(
      {
        ...event,
        count: event.count + 1,
        wins: result.won ? event.wins + 1 : event.wins,
      },
      messenger.events
    );
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
