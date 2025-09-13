import { GameStateReducer } from "../../types.ts";
import { invariant } from "../../util/invariant.ts";
import { mapRecord } from "../../util/map-record.ts";
import { mergeRight } from "../../util/merge-right.ts";
import { setById } from "../../util/set-by-id.ts";
import { makeHero } from "../make-hero.ts";
import { heroNextCost } from "../next-cost.ts";

export function hireHero(): GameStateReducer {
  return (state) => {
    const cost = heroNextCost(state);
    const money = state.gold - cost;
    invariant(money >= 0);
    const messenger = makeHero();
    return {
      ...state,
      ui: mergeRight(state.ui, { selectedHeroId: messenger.id }),
      gold: money,
      heroes: setById(messenger, state.heroes),
    };
  };
}
