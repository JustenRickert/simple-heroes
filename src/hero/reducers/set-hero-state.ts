import {
  GameStateReducer,
  HeroAutomationType,
  HeroId,
  HeroStateType,
  QuestId,
} from "../../types.ts";
import { copy } from "../../util/copy.ts";
import { deviationFloat } from "../../util/deviation-float.ts";
import { fail } from "../../util/fail.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigBattle } from "../config-quests.ts";

export function setHeroTransientDead(heroId: HeroId): GameStateReducer {
  return (state) => {
    const messenger = { ...state.heroes[heroId] };
    invariant(messenger.transient.type === HeroStateType.Battling);
    messenger.transient = {
      type: HeroStateType.Dead,
      configId: messenger.transient.configId,
      startTime: Date.now(),
    };
    messenger.automation = { type: HeroAutomationType.None };
    return {
      ...state,
      heroes: setById(messenger, state.heroes),
    };
  };
}

export function setHeroTransientNothing(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    hero.transient = {
      type: HeroStateType.Nothing,
      startTime: Date.now(),
    };
    return {
      ...state,
      heroes: setById(hero, state.heroes),
    };
  };
}

export function setHeroTransientQuesting(
  heroId: HeroId,
  questId: QuestId
): GameStateReducer {
  return (state) => {
    const hero = copy(state.heroes[heroId]);
    hero.automation = {
      type: HeroAutomationType.Quest,
      questId,
    };
    const quest = copy(
      state.questBoard.find((q) => q.id === questId) ??
        fail(`quest (${questId} should be available`)
    );
    quest.inProgressHeroId = heroId;
    return {
      ...state,
      heroes: setById(hero, state.heroes),
      questBoard: setById(quest, state.questBoard),
    };
  };
}

export function setHeroTransientBattling(
  heroId: HeroId,
  config: ConfigBattle
): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    hero.transient = {
      type: HeroStateType.Battling,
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
