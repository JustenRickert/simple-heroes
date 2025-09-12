import { GameStateReducer, HeroId, HeroTransientType } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { MessengerEventResultFinish } from "../messenger-event.ts";

/**
 * @deprecated
 */
export function stepMessengerStateEvent(
  messengerId: HeroId,
  result: MessengerEventResultFinish
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.heroes[messengerId] };
    invariant(messenger.transient.type === HeroTransientType.Battling);
    // if (messenger.state.queuedIds.length) {
    //   const [configId, ...queuedIds] = messenger.state.queuedIds;
    //   messenger.state = makeMessengerStateEvent(messengerId, configId, state, {
    //     queuedIds,
    //     startTime: Date.now() - result.remainingInterval,
    //   });
    // } else {
    //   messenger.state = makeMessengerStateWork(messengerId, state, {
    //     startTime: Date.now() - result.remainingInterval,
    //   });
    // }
    return {
      ...state,
      heroes: setById(messenger, state.heroes),
    };
  };
}
