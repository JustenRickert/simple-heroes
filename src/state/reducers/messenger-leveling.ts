import type {
  GameState,
  Messenger,
  MessengerId,
  MessengerUpgrades,
} from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { sample } from "../../util/sample.ts";
import { setId } from "../../util/set-id.ts";
import { levelUpExperienceCost } from "../messenger.ts";

export function levelUpMessenger(id: MessengerId) {
  return (state: GameState): GameState => {
    const messenger = state.messengers.find((m) => m.id === id);
    invariant(messenger);
    const cost = levelUpExperienceCost(messenger);
    invariant(messenger.experience >= cost);
    const upgradeKey = sample<keyof MessengerUpgrades>([
      "points",
      "sprinting",
      "punching",
      "descending",
      "climbing",
    ]);
    return {
      ...state,
      messengers: setId<Messenger>(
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
