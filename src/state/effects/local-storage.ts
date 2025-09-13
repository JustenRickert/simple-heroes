import {
  EMPTY,
  interval,
  Observable,
  switchMap,
  tap,
  withLatestFrom,
} from "rxjs";

import type { GameState, GameStateReducer } from "../../types.ts";

export function makeLocalStorageEffect(
  state$: Observable<GameState>
): Observable<GameStateReducer> {
  const TIMEOUT = 3e3;
  return interval(TIMEOUT).pipe(
    withLatestFrom(state$),
    tap(([, state]) => {
      console.log("saving...");
      localStorage.setItem("state", JSON.stringify(state));
    }),
    switchMap(() => EMPTY)
  );
}
