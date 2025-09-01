import { GameStateReducer, HeroId } from "../../types.ts";
import { setById } from "../../util/set-by-id.ts";

export function addMessengerExperience(
  messengerId: HeroId,
  experience: number
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.heroes[messengerId] };
    messenger.experience += experience;
    return {
      ...state,
      heroes: setById(messenger, state.heroes),
    };
  };
}
