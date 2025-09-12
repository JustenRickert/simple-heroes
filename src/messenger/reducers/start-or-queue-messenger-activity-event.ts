import { HeroId, GameStateReducer, HeroTransientType } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigHeroQuest } from "../config-events.ts";
import { makeMessengerStateEvent } from "../make-messenger-state-event.ts";
import { messengerActivityQueueCountMax } from "../messenger-event.ts";

export function startOrQueueMessengerActivityEvent(
  messengerId: HeroId,
  config: ConfigHeroQuest
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.heroes[messengerId] };
    if (messenger.transient.type === HeroTransientType.Battling) {
      messenger.transient.queuedIds.push(config.id);
      invariant(
        messengerActivityQueueCountMax(messengerId, state) >=
          messenger.transient.queuedIds.length,
        {
          max: messengerActivityQueueCountMax(messengerId, state),
          queuedIds: messenger.transient.queuedIds.length,
        }
      );
    } else {
      messenger.transient = makeMessengerStateEvent(
        messengerId,
        config.id,
        state
      );
    }
    return {
      ...state,
      heroes: setById(messenger, state.heroes),
    };
  };
}
