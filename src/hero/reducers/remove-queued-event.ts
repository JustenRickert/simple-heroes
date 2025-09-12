import { GameStateReducer, HeroTransientType, HeroId } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";

export function removeQueuedEvent(
  messengerId: HeroId,
  index: number
): GameStateReducer {
  return (state) => {
    const messenger = state.heroes[messengerId];
    invariant(messenger.transient.type === HeroTransientType.Battling);
    const { queuedIds } = messenger.transient;
    return {
      ...state,
      heroes: setById(
        {
          ...messenger,
          state: {
            ...messenger.transient,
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
