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
import { battleDuration } from "../../hero/battle.ts";
import { CONFIG_BATTLES } from "../../hero/config-quests.ts";
import { questDuration } from "../../hero/quest.ts";
import { completeBattle } from "../../hero/reducers/complete-battle.ts";
import { completeQuest } from "../../hero/reducers/complete-quest.ts";
import {
  setHeroTransientBattling,
  setHeroTransientQuesting,
} from "../../hero/reducers/set-hero-state.ts";
import {
  GameState,
  Hero,
  HeroAutomationType,
  HeroTransientType,
} from "../../types.ts";
import { fail } from "../../util/fail.ts";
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
  const { transient, automation } = hero;
  console.log("hero switch", [hero.id, transient.type, automation.type]);
  switch (transient.type) {
    case HeroTransientType.Dead:
      return EMPTY;

    case HeroTransientType.Nothing: {
      if (!automation) return EMPTY;

      switch (automation.type) {
        case HeroAutomationType.None:
          // TODO should be able to do stuff occasionally automatically?
          return EMPTY;

        case HeroAutomationType.Battle: {
          const config = CONFIG_BATTLES[automation.battleId];
          return timer(250).pipe(
            tap(() => {
              setGameState(setHeroTransientBattling(hero.id, config));
            })
          );
        }

        case HeroAutomationType.Quest: {
          return timer(250).pipe(
            tap(() => {
              setGameState(
                setHeroTransientQuesting(hero.id, automation.questId)
              );
            })
          );
        }

        default:
          throw new Error("not impl");
      }
    }

    case HeroTransientType.Questing: {
      const { quests } = getGameState();
      const quest = quests[transient.questId] ?? fail();
      const duration = questDuration(hero, quest);
      const since = Date.now() - transient.startTime;
      return timer(duration - since).pipe(
        tap(() => {
          setGameState(completeQuest(hero.id));
        })
      );
    }

    case HeroTransientType.Battling: {
      const config = CONFIG_BATTLES[transient.configId];
      const duration = battleDuration(hero, config);
      const since = Date.now() - hero.transient.startTime;
      return timer(duration - since).pipe(
        tap(() => {
          setGameState(completeBattle(hero.id));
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
