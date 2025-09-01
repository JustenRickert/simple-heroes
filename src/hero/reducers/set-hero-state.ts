import { GameStateReducer, HeroId, HeroStateType } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigQuest } from "../config-quests.ts";

export function setMessengerStateDead(messengerId: HeroId): GameStateReducer {
  return (state) => {
    const messenger = { ...state.heroes[messengerId] };
    invariant(messenger.state.type === HeroStateType.Event);
    messenger.state = {
      type: HeroStateType.Dead,
      configId: messenger.state.configId,
    };
    return {
      ...state,
      heroes: setById(messenger, state.heroes),
    };
  };
}

export function setMessengerStateNothing(
  messengerId: HeroId
): GameStateReducer {
  return (state) => {
    const messenger = { ...state.heroes[messengerId] };
    messenger.state = {
      type: HeroStateType.Nothing,
      startTime: Date.now(),
    };
    return {
      ...state,
      heroes: setById(messenger, state.heroes),
    };
  };
}

export function setMessengerStateWorking(
  heroId: HeroId,
  config: ConfigQuest
): GameStateReducer {
  return (state) => {
    return {
      ...state,
      heroes: state.heroes,
    };
  };
}
