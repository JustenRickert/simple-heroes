import { HeroId, GameStateReducer, HeroStateType } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigQuest } from "../config-quests.ts";
import { makeMessengerStateEvent } from "../make-messenger-state-event.ts";
import { messengerActivityQueueCountMax } from "../messenger-event.ts";

export function startOrQueueMessengerActivityEvent(
  messengerId: HeroId,
  config: ConfigQuest
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.heroes[messengerId] };
    if (messenger.state.type === HeroStateType.Questing) {
      messenger.state.queuedIds.push(config.id);
      invariant(
        messengerActivityQueueCountMax(messengerId, state) >=
          messenger.state.queuedIds.length,
        {
          max: messengerActivityQueueCountMax(messengerId, state),
          queuedIds: messenger.state.queuedIds.length,
        }
      );
    } else {
      messenger.state = makeMessengerStateEvent(messengerId, config.id, state);
    }
    return {
      ...state,
      heroes: setById(messenger, state.heroes),
    };
  };
}
