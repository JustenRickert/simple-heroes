import {
  GameStateReducer,
  Hero,
  HeroId,
  HeroTransientType,
} from "../../types.ts";
import { chance } from "../../util/chance.ts";
import { copy } from "../../util/copy.ts";
import { deviationInt } from "../../util/deviation-int.ts";
import { invariant } from "../../util/invariant.ts";
import { pipe } from "../../util/pipe.ts";
import { setById } from "../../util/set-by-id.ts";
import { thru } from "../../util/thru.ts";
import { battleSuccessProbability } from "../battle.ts";
import { CONFIG_BATTLES, ConfigBattle } from "../config-battles.ts";
import {
  setHeroTransientHealing,
  setHeroTransientNothing,
} from "./set-hero-state.ts";

export function addGold(gold: number): GameStateReducer {
  return (state) => {
    return {
      ...state,
      gold: state.gold + gold,
    };
  };
}

export function addHeroExperience(
  heroId: HeroId,
  experience: number
): GameStateReducer {
  return (state) => {
    const hero = copy(state.heroes[heroId]);
    hero.experience += experience;
    return {
      ...state,
      heroes: setById(hero, state.heroes),
    };
  };
}

function completeBattleSuccess(
  hero: Hero,
  config: ConfigBattle
): GameStateReducer {
  // TODO(?) should get less experience for being too high of a level
  const experience = deviationInt(config.experience, 0.125);
  const gold = deviationInt(config.gold, 0.125);

  return pipe(
    setHeroTransientNothing(hero.id),
    addGold(gold),
    addHeroExperience(hero.id, experience)
  );
}

function completeBattleFailed(
  hero: Hero,
  config: ConfigBattle
): GameStateReducer {
  console.log("FAILED :(");
  return setHeroTransientHealing(hero.id);
}

export function completeBattle(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = state.heroes[heroId];
    invariant(hero.transient.type === HeroTransientType.Battling);
    const config = CONFIG_BATTLES[hero.transient.configId];

    if (chance(battleSuccessProbability(hero, config))) {
      return thru(state, completeBattleSuccess(hero, config));
    }

    return thru(state, completeBattleFailed(hero, config));
  };
}
