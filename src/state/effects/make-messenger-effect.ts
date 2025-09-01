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

import { GameState, Hero, HeroStateType } from "../../types.ts";

function timeFn<Arg, R>(name: string, fn: (arg: Arg) => R) {
  return (arg: Arg) => {
    const b = performance.now();
    const result = fn(arg);
    console.log("fn %s took %s", name, (performance.now() - b) / 1e3 + "ms");
    return result as R;
  };
}

function switchMessengerEffect(messenger: Hero) {
  switch (messenger.state.type) {
    case HeroStateType.Nothing:
    case HeroStateType.Dead:
      return EMPTY;

    case HeroStateType.Event: {
      const since = Date.now() - messenger.state.startTime;
      return timer(messenger.state.duration - since).pipe(tap(() => {}));
    }
  }
  throw new Error("not impl");
}

export function makeMessengerEffect(state$: Observable<GameState>) {
  return state$.pipe(
    mergeMap((state) => from(Object.values(state.heroes))),
    groupBy((messenger) => messenger.id),
    mergeMap((messenger$) =>
      messenger$.pipe(distinctUntilChanged(), switchMap(switchMessengerEffect))
    )
  );
}
