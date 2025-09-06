import {
  distinctUntilChanged,
  EMPTY,
  from,
  groupBy,
  mergeMap,
  Observable,
  switchMap,
  tap,
  timer,
} from "rxjs";

import { CONFIG_QUESTS } from "../../hero/config-quests.ts";
import { questSuccessProbability } from "../../hero/quest-probability.ts";
import { completeQuest } from "../../hero/reducers/complete-quest.ts";
import { setHeroStateQuesting } from "../../hero/reducers/set-hero-state.ts";
import { GameState, Hero, HeroStateType } from "../../types.ts";
import { getGameState, setGameState } from "../index.ts";

function timeFn<Arg, R>(name: string, fn: (arg: Arg) => R) {
  return (arg: Arg) => {
    const b = performance.now();
    const result = fn(arg);
    console.log("fn %s took %s", name, (performance.now() - b) / 1e3 + "ms");
    return result as R;
  };
}

function switchHeroEffect(hero: Hero) {
  switch (hero.state.type) {
    case HeroStateType.Nothing: {
      if (!hero.automationQuestId) return EMPTY;
      const config = CONFIG_QUESTS[hero.automationQuestId];
      const successChance = questSuccessProbability(
        hero.id,
        config,
        getGameState()
      );
      if (successChance < 1) {
        console.warn("TODO(?) Should we allow this?");
      }
      return timer(250).pipe(
        tap(() => {
          setGameState(setHeroStateQuesting(hero.id, config));
        })
      );
    }
    case HeroStateType.Dead:
      return EMPTY;

    case HeroStateType.Questing: {
      const since = Date.now() - hero.state.startTime;
      return timer(hero.state.duration - since).pipe(
        tap(() => {
          setGameState(completeQuest(hero.id));
        })
      );
    }
  }

  throw new Error("not impl");
}

export function makeHeroEffect(state$: Observable<GameState>) {
  return state$.pipe(
    mergeMap((state) => from(Object.values(state.heroes))),
    groupBy((hero) => hero.id),
    mergeMap((hero$) =>
      hero$.pipe(distinctUntilChanged(), switchMap(switchHeroEffect))
    )
  );
}
