import { CONFIG_PLACE_LIST } from "../../places/config.ts";
import { levelUpExperienceCost } from "../../state/messenger/level-up-experience-cost.ts";
import { GameState, GameStateReducer, MessengerId } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { sample } from "../../util/sample.ts";
import { setById } from "../../util/set-by-id.ts";

function rollTerrainAdaptation(state: GameState) {
  return {
    type: sample(
      CONFIG_PLACE_LIST.filter(
        (config) => state.places[config.id].unlocked
      ).map((config) => config.terrainType)
    ),
  };
}

export function levelUpMessenger(messengerId: MessengerId): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    const experience = levelUpExperienceCost(messenger);
    invariant(messenger.experience >= experience);
    messenger.level += 1;
    messenger.experience -= experience;
    if (messenger.level === 3) {
      messenger.terrainAdaptation = rollTerrainAdaptation(state);
    }
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
