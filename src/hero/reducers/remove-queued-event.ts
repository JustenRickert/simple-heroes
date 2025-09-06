import { GameStateReducer, HeroStateType, HeroId } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";

export function removeQueuedEvent(
  messengerId: HeroId,
  index: number
): GameStateReducer {
  return (state) => {
    const messenger = state.heroes[messengerId];
    invariant(messenger.state.type === HeroStateType.Questing);
    const { queuedIds } = messenger.state;
    return {
      ...state,
      heroes: setById(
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
        state.heroes
      ),
    };
  };
}
