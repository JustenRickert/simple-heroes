import { GameStateReducer, MessengerId } from "../../types.ts";
import { setById } from "../../util/set-by-id.ts";

export function addMessengerExperience(
  messengerId: MessengerId,
  experience: number
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    messenger.experience += experience;
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
