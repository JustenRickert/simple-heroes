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

import { GameState, Hero, HeroTransientType } from "../../types.ts";

function timeFn<Arg, R>(name: string, fn: (arg: Arg) => R) {
  return (arg: Arg) => {
    const b = performance.now();
    const result = fn(arg);
    console.log("fn %s took %s", name, (performance.now() - b) / 1e3 + "ms");
    return result as R;
  };
}

function switchMessengerEffect(messenger: Hero) {
  switch (messenger.transient.type) {
    case HeroTransientType.Nothing:
    case HeroTransientType.Dead:
      return EMPTY;

    case HeroTransientType.Battling: {
      const since = Date.now() - messenger.transient.startTime;
      return timer(messenger.transient.duration - since).pipe(tap(() => {}));
    }
  }
  throw new Error("not impl");
}

export function makeMessengerEffect(state$: Observable<GameState>) {
  return state$.pipe(
    mergeMap((state) => from(Object.values(state.heroes))),
    groupBy((hero) => hero.id),
    mergeMap((hero$) =>
      hero$.pipe(distinctUntilChanged(), switchMap(switchMessengerEffect))
    )
  );
}
