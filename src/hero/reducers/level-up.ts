import { GameStateReducer, HeroId } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { setById } from "../../util/set-by-id.ts";
import { experienceForLevelUp } from "../experience-for-level-up.ts";

export function levelUp(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = { ...state.heroes[heroId] };
    const experience = experienceForLevelUp(hero);

    hero.experience -= experience;
    hero.level++;

    invariant(hero.experience >= 0);

    return {
      ...state,
      heroes: setById(hero, state.heroes),
    };
  };
}
