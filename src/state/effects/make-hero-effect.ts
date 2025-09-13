import {
  distinctUntilChanged,
  EMPTY,
  from,
  groupBy,
  map,
  mergeMap,
  Observable,
  of,
  switchMap,
  tap,
  timer,
} from "rxjs";
import { battleDuration } from "../../hero/battle.ts";
import { CONFIG_BATTLES } from "../../hero/config-quests.ts";
import { completeBattle } from "../../hero/reducers/update-battle.ts";
import { completeQuest, stepQuest } from "../../hero/reducers/update-quest.ts";
import {
  setHeroTransientBattling,
  setHeroTransientNothing,
  setHeroTransientQuesting,
} from "../../hero/reducers/set-hero-state.ts";
import { healingDuration } from "../../hero/transient/healing.ts";
import { nothingDuration } from "../../hero/transient/nothing.ts";
import {
  GameState,
  GameStateReducer,
  Hero,
  HeroAutomationType,
  HeroTransientType,
} from "../../types.ts";
import { fail } from "../../util/fail.ts";
import { getGameState } from "../index.ts";

function timeFn<Arg, R>(name: string, fn: (arg: Arg) => R) {
  return (arg: Arg) => {
    const b = performance.now();
    const result = fn(arg);
    console.log("fn %s took %s", name, (performance.now() - b) / 1e3 + "ms");
    return result as R;
  };
}

function switchHeroEffect(hero: Hero): Observable<GameStateReducer> {
  const { transient, automation } = hero;
  const since = Date.now() - transient.startTime;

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
          return timer(nothingDuration() - since).pipe(
            map(() => setHeroTransientBattling(hero.id, config))
          );
        }

        case HeroAutomationType.Quest: {
          return timer(nothingDuration() - since).pipe(
            map(() => setHeroTransientQuesting(hero.id, automation.questId))
          );
        }

        default:
          throw new Error("not impl");
      }
    }

    case HeroTransientType.Healing: {
      return timer(healingDuration() - since).pipe(
        map(() => setHeroTransientNothing(hero.id))
      );
    }

    case HeroTransientType.Questing: {
      const since = Date.now() - transient.battleStartTime;
      const { quests } = getGameState();
      const quest = quests[transient.questId] ?? fail();
      const battle = quest.battles.find((b) => !b.completed);
      if (!battle)
        return of(completeQuest(hero.id)).pipe(
          tap(() => console.log("complete quest"))
        );
      const duration = battleDuration(hero, CONFIG_BATTLES[battle.configId]);
      return timer(duration - since).pipe(
        tap(() => console.log("stepping quest")),
        map(() => stepQuest(hero.id))
      );
    }

    case HeroTransientType.Battling: {
      const config = CONFIG_BATTLES[transient.configId];
      const duration = battleDuration(hero, config);
      return timer(duration - since).pipe(map(() => completeBattle(hero.id)));
    }
  }

  throw new Error("not impl");
}

export function makeHeroEffect(
  state$: Observable<GameState>
): Observable<GameStateReducer> {
  return state$.pipe(
    mergeMap((state) => from(Object.values(state.heroes))),
    groupBy((hero) => hero.id),
    mergeMap((hero$) =>
      hero$.pipe(distinctUntilChanged(), switchMap(switchHeroEffect))
    )
  );
}
