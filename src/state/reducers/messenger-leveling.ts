import {
  GameStateReducer,
  MessengerId,
  MessengerUpgradeType,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { sample } from "../../util/sample.ts";
import { setId } from "../../util/set-id.ts";
import { levelUpExperienceCost } from "../messenger.ts";

export function levelUpMessenger(id: MessengerId): GameStateReducer {
  return (state) => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger);
    const cost = levelUpExperienceCost(messenger);
    invariant(messenger.experience >= cost);
    const upgradeKey = sample(Object.values(MessengerUpgradeType));
    return {
      ...state,
      messengers: setId(
        {
          ...messenger,
          upgrades: {
            ...messenger.upgrades,
            [upgradeKey]: {
              ...messenger.upgrades[upgradeKey],
              level: messenger.upgrades[upgradeKey].level + 1,
            },
          },
          experience: messenger.experience - cost,
          level: messenger.level + 1,
        },
        state.messengers
      ),
    };
  };
}
