import {
  MessengerId,
  GameStateReducer,
  Messenger,
  GameState,
} from "../../types.ts";
import { entries } from "../../util/entries.ts";
import { invariant } from "../../util/invariant.ts";
import { sample } from "../../util/sample.ts";
import { setById } from "../../util/set-by-id.ts";
import { CONFIG_MESSENGER_MUTATIONS } from "../config.ts";
import { experienceToNextLevel } from "../experience-to-next-level.ts";

function rollRandomMutation(messenger: Messenger) {
  const possible = entries(messenger.mutations).filter(
    ([key, mutation]) =>
      !mutation &&
      messenger.level >= CONFIG_MESSENGER_MUTATIONS[key].levelRequired
  );
  return sample(possible)[0];
}

export function levelUpMessenger(messengerId: MessengerId): GameStateReducer {
  return (state) => {
    const messenger = { ...state.messengers[messengerId] };
    const experience = experienceToNextLevel(messenger);
    messenger.level += 1;
    messenger.experience -= experience;
    if (messenger.level % 3 === 0) {
      const mutation = rollRandomMutation(messenger);
      messenger.mutations = {
        ...messenger.mutations,
        [mutation]: true,
      };
    }
    invariant(messenger.experience >= 0);
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
