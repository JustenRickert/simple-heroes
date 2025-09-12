import {
  GameStateReducer,
  Hero,
  HeroId,
  HeroTransientType,
  Quest,
} from "../../types.ts";
import { chance } from "../../util/chance.ts";
import { copy } from "../../util/copy.ts";
import { fail } from "../../util/fail.ts";
import { invariant } from "../../util/invariant.ts";
import { pipe } from "../../util/pipe.ts";
import { removeId } from "../../util/remove-id.ts";
import { setById } from "../../util/set-by-id.ts";
import { thru } from "../../util/thru.ts";
import { CONFIG_BATTLES } from "../config-quests.ts";
import { questSuccessProbability } from "../quest.ts";
import { addGold, addHeroExperience } from "./complete-battle.ts";
import { setHeroTransientNothing } from "./set-hero-state.ts";

function completeQuestSuccess(hero: Hero, quest: Quest): GameStateReducer {
  const { gold, experience } = quest.battles.reduce(
    (acc, b) => {
      const config = CONFIG_BATTLES[b.configId];
      acc.experience += config.experience;
      acc.gold += config.gold;
      return acc;
    },
    {
      experience: 0,
      gold: 0,
    }
  );
  return pipe(
    addHeroExperience(hero.id, experience),
    addGold(gold),
    setHeroTransientNothing(hero.id),
    (state) => ({
      ...state,
      quests: removeId(quest.id, state.quests),
    })
  );
}

function completeQuestFailed(hero: Hero, quest: Quest): GameStateReducer {
  quest = copy(quest);
  quest.inProgressHeroId = "";
  return pipe(
    (state) => ({
      ...state,
      quests: setById(quest, state.quests),
    }),
    // TODO setHeroTransientHealing
    setHeroTransientNothing(hero.id)
  );
}

export function completeQuest(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = state.heroes[heroId];
    const { transient } = hero;
    invariant(transient.type === HeroTransientType.Questing);
    const quest = state.quests[transient.questId] ?? fail();
    if (chance(questSuccessProbability(hero, quest)))
      return thru(state, completeQuestSuccess(hero, quest));
    return thru(state, completeQuestFailed(hero, quest));
  };
}
