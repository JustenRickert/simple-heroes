import { updateUi } from "../../state/reducers/update-ui.ts";
import { GameStateReducer, HeroId, Route } from "../../types.ts";
import { keys } from "../../util/keys.ts";
import { thru } from "../../util/thru.ts";

function addSpirit(spirit: number): GameStateReducer {
  return (state) => {
    return {
      ...state,
      spirit: state.spirit + spirit,
    };
  };
}

export function buryDead(heroId: HeroId): GameStateReducer {
  return (state) => {
    const hero = state.heroes[heroId];
    const spirit = Math.ceil(1.5 ** (hero.level - 1));

    const heroes = { ...state.heroes };
    delete heroes[heroId];

    const heroIds = keys(heroes);

    return thru(
      state,
      addSpirit(spirit),
      (state) => ({ ...state, heroes }),
      updateUi(
        heroIds.length
          ? { selectedHeroId: heroIds[0] }
          : { route: Route.Player, selectedHeroId: "" }
      )
    );
  };
}
