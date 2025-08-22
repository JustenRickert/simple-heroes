import { GameStateReducer, Messenger, MessengerId } from "../types.ts";
import { invariant } from "../util/invariant.ts";
import { sample } from "../util/sample.ts";
import { setById } from "../util/set-by-id.ts";
import {
  CONFIG_MESSENGER_MUTATION_LIST,
  CONFIG_MESSENGER_MUTATIONS,
} from "./config.ts";
import { experienceToNextLevel } from "./experience-to-next-level.ts";

function rollRandomMutation(messenger: Messenger) {
  console.log({
    CONFIG_MESSENGER_MUTATIONS,
  });
  const possible = CONFIG_MESSENGER_MUTATION_LIST.filter(
    (config) =>
      !messenger.mutations[config.id] && messenger.level >= config.levelRequired
  );
  return sample(possible);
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
        [mutation.id]: true,
      };
    }
    invariant(messenger.experience >= 0);
    return {
      ...state,
      messengers: setById(messenger, state.messengers),
    };
  };
}
