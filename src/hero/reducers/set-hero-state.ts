import {
  GameStateReducer,
  HeroAutomationType,
  HeroId,
  HeroTransientType,
  QuestId,
} from "../../types.ts";
import { copy } from "../../util/copy.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { ConfigBattle } from "../config-quests.ts";

export const DURATION_DEVIATION_PERCENT = 0.2;

export function setHeroTransientDead(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    invariant(hero.transient.type === HeroTransientType.Battling);
    hero.transient = {
      type: HeroTransientType.Dead,
      configId: hero.transient.configId,
      startTime: Date.now(),
    };
    hero.automation = { type: HeroAutomationType.None };
    return {
      ...state,
      heroes: setById(hero, state.heroes),
    };
  };
}

export function setHeroTransientNothing(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    hero.transient = {
      type: HeroTransientType.Nothing,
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
    const quest = copy(state.quests[questId]);
    invariant(
      !quest.inProgressHeroId,
      "TODO(?) Need to reset any hero automations that might also have this quest queued up"
    );
    hero.automation = {
      type: HeroAutomationType.None,
    };
    hero.transient = {
      type: HeroTransientType.Questing,
      startTime: Date.now(),
      questId,
    };
    quest.inProgressHeroId = heroId;
    return {
      ...state,
      heroes: setById(hero, state.heroes),
      quests: setById(quest, state.quests),
    };
  };
}

export function setHeroTransientBattling(
  heroId: HeroId,
  config: ConfigBattle
): GameStateReducer {
  return (state) => {
    const hero = copy(state.heroes[heroId]);
    hero.transient = {
      type: HeroTransientType.Battling,
      configId: config.id,
      startTime: Date.now(),
    };
    return {
      ...state,
      heroes: setById(hero, state.heroes),
    };
  };
}
