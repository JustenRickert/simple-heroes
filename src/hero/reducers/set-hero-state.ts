import { GameStateReducer, HeroId, HeroStateType } from "../../types.ts";
import { deviationFloat } from "../../util/deviation-float.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigQuest } from "../config-quests.ts";

export function setHeroStateDead(heroId: HeroId): GameStateReducer {
  return (state) => {
    const messenger = { ...state.heroes[heroId] };
    invariant(messenger.state.type === HeroStateType.Questing);
    messenger.state = {
      type: HeroStateType.Dead,
      configId: messenger.state.configId,
      startTime: Date.now(),
    };
    messenger.automationQuestId = "";
    return {
      ...state,
      heroes: setById(messenger, state.heroes),
    };
  };
}

export function setHeroStateNothing(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    hero.state = {
      type: HeroStateType.Nothing,
      startTime: Date.now(),
    };
    return {
      ...state,
      heroes: setById(hero, state.heroes),
    };
  };
}

export function setHeroStateQuesting(
  heroId: HeroId,
  config: ConfigQuest
): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    hero.state = {
      type: HeroStateType.Questing,
      configId: config.id,
      startTime: Date.now(),
      duration: deviationFloat(config.duration, 0.25),
    };
    return {
      ...state,
      heroes: setById(hero, state.heroes),
    };
  };
}
