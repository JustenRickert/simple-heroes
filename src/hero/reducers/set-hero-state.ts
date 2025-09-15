import {
  GameStateReducer,
  HeroAutomationType,
  HeroId,
  HeroTransientType,
  QuestId,
} from "../../types.ts";
import { copy } from "../../util/copy.ts";
import { invariant } from "../../util/invariant.ts";
import { mapRecord } from "../../util/map-record.ts";
import { setById } from "../../util/set-by-id.ts";
import { thru } from "../../util/thru.ts";
import { ConfigBattle } from "../config-battles.ts";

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
    const hero = copy(state.heroes[heroId]);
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

export function setHeroTransientHealing(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = copy(state.heroes[heroId]);
    hero.transient = {
      type: HeroTransientType.Healing,
      startTime: Date.now(),
    };
    // TODO Do we want this? Maybe just in some circumstances?
    // hero.automation = {
    //   type: HeroAutomationType.None,
    // };
    return {
      ...state,
      heroes: setById(hero, state.heroes),
    };
  };
}

export function stepHeroTransientQuesting(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = copy(state.heroes[heroId]);
    invariant(hero.transient.type === HeroTransientType.Questing);
    hero.transient = {
      ...hero.transient,
      battleStartTime: Date.now(),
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
    const quest = copy(state.quests[questId]);
    invariant(!quest.inProgressHeroId);
    quest.inProgressHeroId = heroId;

    const hero = copy(state.heroes[heroId]);
    hero.automation = {
      type: HeroAutomationType.None,
    };
    const now = Date.now();
    hero.transient = {
      type: HeroTransientType.Questing,
      startTime: now,
      battleStartTime: now,
      questId,
    };

    const heroes = thru(
      state.heroes,
      // any heroes with this quest queued should have it removed from their
      // queue
      (heroes) =>
        mapRecord(
          (hero) =>
            hero.automation.type === HeroAutomationType.Quest &&
            hero.automation.questId === questId
              ? {
                  ...hero,
                  automation: { type: HeroAutomationType.None } as const,
                }
              : hero,
          heroes
        ),
      (heroes) => setById(hero, heroes)
    );

    return {
      ...state,
      heroes,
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
