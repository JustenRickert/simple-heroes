import { GameStateReducer, HeroId } from "../../types.ts";
import { setById } from "../../util/set-by-id.ts";
import { MessengerEventResultFinish } from "../messenger-event.ts";

export function addMessengerEventCount(
  messengerId: HeroId,
  result: MessengerEventResultFinish
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.heroes[messengerId] };
    const event = messenger.battles[result.configId];
    messenger.battles = setById(
      {
        ...event,
        count: event.count + 1,
        wins: result.won ? event.wins + 1 : event.wins,
      },
      messenger.battles
    );
    return {
      ...state,
      heroes: setById(messenger, state.heroes),
    };
  };
}
