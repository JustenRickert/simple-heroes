import { interval, Observable, tap, withLatestFrom } from "rxjs";

import type { GameState } from "../../types.ts";

export function makeLocalStorageEffect(state$: Observable<GameState>) {
  const TIMEOUT = 3e3;
  return interval(TIMEOUT).pipe(
    withLatestFrom(state$),
    tap(([, state]) => {
      console.log("saving...");
      localStorage.setItem("state", JSON.stringify(state));
    })
  );
}
