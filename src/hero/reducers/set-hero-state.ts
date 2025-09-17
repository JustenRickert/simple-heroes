import {
  GameStateReducer,
  HeroId,
  HeroTransientType,
  QuestId,
} from "../../types.ts";
import { copy } from "../../util/copy.ts";
import { invariant } from "../../util/invariant.ts";
import { sample } from "../../util/sample.ts";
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
    hero.automation = {
      battleId: "",
      questIdQueue: [],
    };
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

    // let questId: QuestId | undefined;
    // hero.automation.questIdQueue = [...hero.automation.questIdQueue];

    // if (!questId) {
    //   hero.transient = {
    //     type: HeroTransientType.Nothing,
    //     startTime: Date.now(),
    //   };
    //   return {
    //     ...state,
    //     heroes: setById(hero, state.heroes),
    //   };
    // }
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
    invariant(
      !quest.inProgressHeroId,
      "Quest should not be in progress by someone else."
    );
    quest.inProgressHeroId = heroId;

    const hero = copy(state.heroes[heroId]);
    const now = Date.now();
    hero.transient = {
      type: HeroTransientType.Questing,
      startTime: now,
      battleStartTime: now,
      questId,
    };

    return {
      ...state,
      heroes: thru(state.heroes, (heroes) => setById(hero, heroes)),
      quests: setById(quest, state.quests),
    };
  };
}

export function findQuestIdInQueueAndSetHeroTransientQuesting(
  heroId: HeroId
): GameStateReducer {
  return (state) => {
    const hero = copy(state.heroes[heroId]);
    invariant(hero.transient.type === HeroTransientType.Nothing);

    const availableIds = hero.automation.questIdQueue.filter(
      (id) => !state.quests[id].inProgressHeroId
    );

    const questId = availableIds.length ? sample(availableIds) : undefined;

    if (!questId) {
      hero.transient = {
        type: HeroTransientType.Nothing,
        startTime: Date.now(),
      };
      return {
        ...state,
        heroes: setById(hero, state.heroes),
      };
    }

    const quest = copy(state.quests[questId]);
    invariant(
      !quest.inProgressHeroId,
      "Quest should not be in progress by someone else."
    );

    return thru(
      state,
      (state) => ({
        ...state,
        heroes: setById(hero, state.heroes),
      }),
      setHeroTransientQuesting(heroId, questId)
    );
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
