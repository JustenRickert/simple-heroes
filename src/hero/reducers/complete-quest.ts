import { GameStateReducer, HeroId, HeroStateType } from "../../types.ts";
import { chance } from "../../util/chance.ts";
import { deviationInt } from "../../util/deviation-int.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { thru } from "../../util/thru.ts";
import { CONFIG_QUESTS } from "../config-quests.ts";
import { questSuccessProbability } from "../quest-probability.ts";
import { setHeroStateDead, setHeroStateNothing } from "./set-hero-state.ts";

function addGold(gold: number): GameStateReducer {
  return (state) => {
    return {
      ...state,
      gold: state.gold + gold,
    };
  };
}

function addHeroExperience(
  heroId: HeroId,
  experience: number
): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    hero.experience += experience;
    return {
      ...state,
      heroes: setById(hero, state.heroes),
    };
  };
}

export function completeQuest(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = state.heroes[heroId];
    invariant(hero.state.type === HeroStateType.Questing);
    const config = CONFIG_QUESTS[hero.state.configId];

    if (chance(questSuccessProbability(heroId, config, state))) {
      const experience = deviationInt(config.experience, 0.125);
      const gold = deviationInt(config.money, 0.125);
      return thru(
        state,
        setHeroStateNothing(heroId),
        addGold(gold),
        addHeroExperience(heroId, experience)
      );
    }

    return thru(state, setHeroStateDead(heroId));
  };
}
